import PageHeader from "@/components/ui/PageHeader";
import QuoteForm from "@/components/sections/QuoteForm";

export const metadata = {
  title: "Enquiry | Kissan Perforators",
  description:
    "Submit an enquiry for perforated metal sheets, laser cutting, wire mesh, expanded metal, cable trays, and demister pads. Our team responds within 24 hours.",
};

export default function EnquiryPage() {
  return (
    <main>
      <PageHeader
        title="Enquiry"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Enquiry", href: "#" },
        ]}
      />
      <QuoteForm />
    </main>
  );
}
