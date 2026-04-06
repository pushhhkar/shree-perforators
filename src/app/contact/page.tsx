import PageHeader from "@/components/ui/PageHeader";
import ContactContent from "@/components/sections/ContactContent";

export const metadata = {
  title: "Contact Us | Kissan Perforators",
  description:
    "Get in touch with Kissan Perforators and our group companies. Office in Rewari, Haryana. Call, email, or visit us.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        title="Contact Us"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "#" },
        ]}
      />
      <ContactContent />
    </main>
  );
}
