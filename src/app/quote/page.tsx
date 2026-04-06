import type { Metadata } from "next";
import QuoteForm from "@/components/sections/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote | Kissan Perforators",
  description:
    "Get a custom quote for perforated metal sheets, laser cutting, wire mesh, expanded metal, cable trays, and demister pads. Our engineering team responds within 24 hours.",
};

export default function QuotePage() {
  return (
    <main>
      <QuoteForm />
    </main>
  );
}
