import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/sections/GalleryGrid";

export const metadata = {
  title: "Gallery | Kissan Perforators",
  description:
    "Browse our gallery of perforated metal sheets, interior panels, finished sheets, expanded metal, wire mesh, and cable trays.",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        title="Gallery"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Gallery", href: "#" },
        ]}
      />

      <section className="py-20 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-400 text-center mb-10 max-w-xl mx-auto">
            A showcase of our precision-manufactured products across all
            categories. Click any image to view full size.
          </p>

          <GalleryGrid />
        </div>
      </section>
    </main>
  );
}
