import PageHeader from "@/components/ui/PageHeader";
import Applications from "@/components/sections/Applications";

export const metadata = {
  title: "Industries We Serve | Kissan Perforators",
  description:
    "Automotive, pharma, construction, food processing and more — see how our perforated metal solutions serve every major industry.",
};

export default function ApplicationsPage() {
  return (
    <main>
      <PageHeader title="Industries We Serve" />
      <Applications />
    </main>
  );
}
