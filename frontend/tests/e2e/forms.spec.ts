import { expect, test, type Page } from "@playwright/test";

/**
 * Contact, booking and job application forms.
 *
 * The three endpoints behind these forms are live: they send email, create calendar
 * events and write to Salesforce. Every test therefore intercepts the request in the
 * browser and answers it itself, so nothing is ever submitted for real.
 */

async function fillContactDetails(page: Page, scope = page.locator("main")) {
  await scope.locator('input[name="firstName"]').fill("Test");
  await scope.locator('input[name="lastName"]').fill("Visitor");
  await scope.locator('input[name="email"]').fill("test.visitor@example.com");
  await scope.locator('input[name="company"]').fill("Example Co");
  await scope.locator('input[name="phone"]').fill("+1 555 010 0199");
}

test.describe("contact form", () => {
  test("shows an error for each missing field and sends nothing", async ({ page }) => {
    let submitted = false;
    await page.route("**/api/contact-message", (route) => {
      submitted = true;
      return route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });

    await page.goto("/contact");
    await page.getByRole("button", { name: "Send Message" }).click();

    const errors = page.locator("main .contact-field-error");
    await expect(errors.first()).toBeVisible();
    expect(await errors.count()).toBeGreaterThanOrEqual(5);
    // Each invalid input is flagged for assistive technology as well as visually.
    await expect(page.locator('main input[name="firstName"]')).toHaveAttribute("aria-invalid", "true");
    expect(submitted).toBe(false);
  });

  test("rejects a name that contains digits", async ({ page }) => {
    await page.goto("/contact");
    await page.locator('main input[name="firstName"]').fill("12345");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByText("Names cannot contain numbers.")).toBeVisible();
  });

  test("submits valid details and confirms", async ({ page }) => {
    let payload: Record<string, unknown> | null = null;
    await page.route("**/api/contact-message", async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
    });

    await page.goto("/contact");
    await fillContactDetails(page);
    await page.locator("main .custom-select__trigger").click();
    await page.getByRole("option", { name: "IT Consulting and IT Solutions" }).click();
    await page.locator('main textarea[name="message"]').fill("A question about dedicated teams.");
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(page.locator("main .contact-success")).toBeVisible();
    expect(payload).not.toBeNull();
    expect(payload!.email).toBe("test.visitor@example.com");
    expect(payload!.discussionTopic).toBe("IT Consulting and IT Solutions");
    // The honeypot travels with the request, empty, for the API route to check.
    expect(payload!.confirm_ref).toBe("");
  });

  test("the on-demand contact dialog opens, traps focus and closes", async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) < 1100, "the trigger used here sits in the desktop service hero");
    await page.goto("/services/generative-ai");
    const trigger = page.getByRole("button", { name: "Ask a question" });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: "Start a conversation" });
    await expect(dialog).toBeVisible();
    // Focus starts in the first field, and Shift+Tab from there wraps to the last control.
    await expect(dialog.locator('input[name="firstName"]')).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    const focusInside = await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]')));
    expect(focusInside).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test.describe("booking", () => {
  test("a visitor can pick a time, is asked for missing details, and gets a confirmation", async ({ page }) => {
    let payload: Record<string, unknown> | null = null;
    await page.route("**/api/book-consultation", async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
    });

    await page.goto("/book");
    const continueButton = page.locator("#btn-next-1");
    await expect(continueButton).toBeDisabled();

    // Find the first bookable day, moving forward a month if this one has none left.
    const bookableDay = page.locator("#cal-grid .cal-day:not([disabled])").first();
    if ((await bookableDay.count()) === 0) await page.locator("#cal-next").click();
    await expect(bookableDay).toBeVisible();
    await expect(bookableDay).toHaveAttribute("aria-label", /.+/);
    await bookableDay.click();
    await expect(page.locator("#cal-grid .cal-day.selected")).toHaveAttribute("aria-pressed", "true");

    const slot = page.locator("#slots-body .slot").first();
    await expect(slot).toBeVisible();
    await slot.click();
    await expect(continueButton).toBeEnabled();
    await continueButton.click();

    // Step 2: submitting empty shows inline errors and does not call the API.
    const form = page.locator("#book-form");
    await expect(form).toBeVisible();
    await form.getByRole("button", { name: "Confirm Booking" }).click();
    await expect(form.locator(".contact-field-error").first()).toBeVisible();
    await expect(page.locator("#firstName")).toHaveAttribute("aria-invalid", "true");
    expect(payload).toBeNull();

    await page.locator("#firstName").fill("Test");
    await page.locator("#lastName").fill("Visitor");
    await page.locator("#email").fill("test.visitor@example.com");
    await page.locator("#company").fill("Example Co");
    await page.locator("#phone").fill("+1 555 010 0199");
    await form.locator(".custom-select__trigger").click();
    // The option list is moved to <body> while open, so it is located at page level.
    await page
      .locator(".custom-select__panel.is-open .custom-select__option", { hasText: "IT Consulting and IT Solutions" })
      .click();
    await form.getByRole("button", { name: "Confirm Booking" }).click();

    // Step 3: confirmation with the details played back.
    await expect(page.getByRole("heading", { name: "You're on the calendar." })).toBeVisible();
    await expect(page.locator("#c-name")).toHaveText("Test Visitor");
    await expect(page.locator("#c-email")).toHaveText("test.visitor@example.com");
    expect(payload).not.toBeNull();
    expect(payload!.email).toBe("test.visitor@example.com");
    expect(payload!.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(payload!.confirm_ref).toBe("");
  });

  test("a failed booking shows a plain message, not a raw server response", async ({ page }) => {
    await page.route("**/api/book-consultation", (route) =>
      route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "internal detail" }),
      }),
    );

    await page.goto("/book");
    const bookableDay = page.locator("#cal-grid .cal-day:not([disabled])").first();
    if ((await bookableDay.count()) === 0) await page.locator("#cal-next").click();
    await bookableDay.click();
    await page.locator("#slots-body .slot").first().click();
    await page.locator("#btn-next-1").click();

    await page.locator("#firstName").fill("Test");
    await page.locator("#lastName").fill("Visitor");
    await page.locator("#email").fill("test.visitor@example.com");
    await page.locator("#company").fill("Example Co");
    await page.locator("#phone").fill("+1 555 010 0199");
    const form = page.locator("#book-form");
    await form.locator(".custom-select__trigger").click();
    await page
      .locator(".custom-select__panel.is-open .custom-select__option", { hasText: "IT and Staffing" })
      .first()
      .click();
    await form.getByRole("button", { name: "Confirm Booking" }).click();

    const error = page.locator("#book-error");
    await expect(error).toBeVisible();
    await expect(error).toContainText("We could not complete the booking");
    await expect(error).not.toContainText("internal detail");
    await expect(error).not.toContainText("HTTP");
  });
});

test.describe("form endpoints", () => {
  // These requests carry a filled honeypot, so the route rejects them before anything is
  // forwarded to the real service.
  test("the contact endpoint rejects a submission that fills the honeypot", async ({ request }) => {
    const response = await request.post("/api/contact-message", {
      data: { firstName: "Bot", email: "bot@example.com", confirm_ref: "https://spam.example" },
    });
    expect(response.status()).toBe(400);
  });

  test("the booking endpoint rejects a submission that fills the honeypot", async ({ request }) => {
    const response = await request.post("/api/book-consultation", {
      data: { firstName: "Bot", email: "bot@example.com", confirm_ref: "https://spam.example" },
    });
    expect(response.status()).toBe(400);
  });
});

test.describe("job application", () => {
  test("the application form validates before anything is sent", async ({ page }) => {
    let submitted = false;
    await page.route("**/api/apply", (route) => {
      submitted = true;
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
    });

    await page.goto("/jobsearch");
    const firstRole = page.locator(".job-row-link").first();
    test.skip((await firstRole.count()) === 0, "no open roles in this environment");

    await firstRole.click();
    await expect(page).toHaveURL(/\/jobsearch\/.+/);
    const apply = page.getByRole("button", { name: "Apply for this role" }).first();
    test.skip((await apply.count()) === 0, "the first role is not accepting applications");
    await apply.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Submit application" }).click();
    await expect(dialog.locator(".apply-field-error").first()).toBeVisible();
    await expect(dialog.getByText("Please upload your resume")).toBeVisible();
    expect(submitted).toBe(false);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});
