import type { Metadata } from "next";
import LegalDocument from "@/components/sections/LegalDocument";
import { readContentFragment } from "@/lib/content-fragment";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";

const title = "Privacy Policy | Techsara Solutions";
const description =
  "Privacy Policy for the Techsara QuickBooks-Salesforce Invoice Integration App: what information the app accesses, how it is used, stored and protected, and the choices available to you.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: pageOpenGraph({ title, description, path: "/privacy-policy" }),
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(breadcrumbs)) }}
      />
      <LegalDocument
        breadcrumbs={breadcrumbs}
        title="Privacy Policy"
        scope="Legal · QuickBooks-Salesforce Invoice Integration"
        updated="Last updated: May 21, 2026"
        lead={
          <>
            <p>
              Techsara Solutions (&ldquo;Techsara,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
              respects your privacy and is committed to protecting the information processed through our
              QuickBooks-Salesforce Invoice Integration application (the &ldquo;App&rdquo;).
            </p>
            <p>
              This Privacy Policy explains what information the App may access, how that information is used, how it is
              protected, and the choices available to users.
            </p>
          </>
        }
        bodyHtml={readContentFragment("legal/privacy-policy.html")}
      />
    </>
  );
}
