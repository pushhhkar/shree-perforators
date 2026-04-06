import PageHeader from "@/components/ui/PageHeader";
import ProductGrid from "@/components/sections/ProductGrid";

export const metadata = {
  title: "Our Products | Kissan Perforators",
  description:
    "Explore our full range — perforated metal sheets, laser cutting, wire mesh, expanded metal, cable trays, and demister pads.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHeader title="Our Products" />
      <ProductGrid />
    </main>
  );
}
