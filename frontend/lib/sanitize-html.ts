/**
 * Defence in depth for HTML that staff author elsewhere (job descriptions from Salesforce,
 * articles and blog posts from the admin editor) and that the site renders as markup.
 *
 * It removes the constructs that can execute code: script-like elements, inline event
 * handlers and javascript: URLs. Embedded frames are dropped unless they are YouTube
 * players, which the editor can insert. The authors are trusted staff, so this is a
 * safety net, not a general-purpose sanitizer. If content from untrusted authors is ever
 * rendered, replace this with a maintained library such as DOMPurify.
 */

const BLOCKED_ELEMENTS = /<\s*(script|style|object|embed|link|meta|base|form)\b[\s\S]*?<\s*\/\s*\1\s*>/gi;
const BLOCKED_VOID_ELEMENTS = /<\s*(script|style|object|embed|link|meta|base|form)\b[^>]*>/gi;
const IFRAMES = /<\s*iframe\b[^>]*>(?:[\s\S]*?<\s*\/\s*iframe\s*>)?/gi;
const ALLOWED_FRAME_SRC = /\bsrc\s*=\s*["']https:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/[\w-]+[^"']*["']/i;
const EVENT_HANDLERS = /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const SCRIPT_URLS =
  /\b(href|src|xlink:href|action|formaction)\s*=\s*(["']?)\s*(?:javascript|vbscript|data:text\/html)[^"'>\s]*\2/gi;

export function sanitizeAuthoredHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(BLOCKED_ELEMENTS, "")
    .replace(BLOCKED_VOID_ELEMENTS, "")
    .replace(IFRAMES, (frame) => (ALLOWED_FRAME_SRC.test(frame) ? frame : ""))
    .replace(EVENT_HANDLERS, "")
    .replace(SCRIPT_URLS, '$1="#"');
}

/** Removes every image, for contexts where authored images should not appear. */
export function stripImages(html: string): string {
  return html ? html.replace(/<img\b[^>]*\/?>/gi, "") : "";
}

/** Removes images served from Salesforce file storage, which are not publicly readable. */
export function stripPrivateImages(html: string): string {
  return html ? html.replace(/<img[^>]*src="[^"]*file\.force\.com[^"]*"[^>]*\/?>/gi, "") : "";
}

/** Plain text of an HTML fragment, for excerpts, word counts and meta descriptions. */
export function htmlToText(html: string): string {
  return html
    ? html
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim()
    : "";
}
