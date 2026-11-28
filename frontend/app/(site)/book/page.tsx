import type { Metadata } from "next";
import BookingScript from "@/components/booking/BookingScript";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { NumberedGrid } from "@/components/ui/blocks";
import { readContentFragment } from "@/lib/content-fragment";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import "./book.css";

const title = "Book a Consultation | Techsara";
const description =
  "Book a 30-minute consultation with a senior Techsara engineer or solutions lead to discuss AI delivery, cloud architecture or technology staffing. Pick a time that suits you.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/book" },
  openGraph: pageOpenGraph({ title, description, path: "/book" }),
};

const EXPECT = [
  {
    title: "Who you will meet",
    desc: "A senior Techsara engineer or solutions lead who can answer architecture, delivery and staffing questions on the call.",
  },
  {
    title: "What we will cover",
    desc: "Your goals and constraints, the current state of your systems and team, the options available, and a realistic view of time, risk and cost.",
  },
  {
    title: "What you leave with",
    desc: "Clear next steps and, within one business day, a written follow-up with a recommended engagement model and scope.",
  },
];

export default function BookPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Book a consultation", path: "/book" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Book a consultation", path: "/book" },
        ]}
        eyebrow="Book a consultation"
        title="Pick a time to talk."
        lead="A 30-minute call with a senior engineer or solutions lead. Choose a slot, tell us a little about what you need, and we will send a calendar invitation with the meeting link."
      />

      {/* The widget is plain markup driven by /legacy/book.js. React never reconciles it,
          so the script can rebuild the calendar and step state freely. */}
      <section className="surface-paper book-section" aria-label="Choose a time and enter your details">
        <div
          className="container"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: readContentFragment("booking-widget.html") }}
        />
      </section>

      <section className="surface-paper-deep section" aria-labelledby="expect-title">
        <div className="container">
          <SectionHeading
            id="expect-title"
            eyebrow="Before we meet"
            title="What to expect from the call."
            lead="Bring whatever you have: a brief, a rough idea, or just a problem to talk through. An NDA is available on request, and you can reschedule from the confirmation email."
          />
          <NumberedGrid items={EXPECT} columns={3} as="ul" />
        </div>
      </section>

      <BookingScript />
    </>
  );
}
