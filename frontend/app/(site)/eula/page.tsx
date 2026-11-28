import type { Metadata } from "next";
import LegalDocument from "@/components/sections/LegalDocument";
import { readContentFragment } from "@/lib/content-fragment";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";

const title = "End-User License Agreement (EULA) | Techsara Solutions";
const description =
  "End-User License Agreement for the Techsara QuickBooks-Salesforce Invoice Integration App: license grant, permitted use, restrictions, data ownership, warranty and liability terms.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/eula" },
  openGraph: pageOpenGraph({ title, description, path: "/eula" }),
};

export default function EulaPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "EULA", path: "/eula" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(breadcrumbs)) }}
      />
      <LegalDocument
        breadcrumbs={breadcrumbs}
        title="End-User License Agreement (EULA)"
        scope="Legal · QuickBooks-Salesforce Invoice Integration"
        updated="Last updated: May 21, 2026"
        lead={
          <>
            <p>
              This End-User License Agreement (&ldquo;Agreement&rdquo;) is between Techsara Solutions
              (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) and you
              (&ldquo;User,&rdquo; &ldquo;you,&rdquo; or &ldquo;your&rdquo;), governing your use of the
              QuickBooks-Salesforce Invoice Integration (&ldquo;App&rdquo;).
            </p>
            <p>
              By installing, accessing, or using the App, you agree to be bound by the terms of this Agreement. If you
              do not agree, do not use the App.
            </p>
          </>
        }
        bodyHtml={readContentFragment("legal/eula.html")}
      />
    </>
  );
}
