import PageHeader from "@/components/ui/PageHeader";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";

export const metadata = {
  title: "Company Profile | Kissan Perforators",
  description:
    "Learn about Kissan Perforators — over 50 years of precision perforated metal manufacturing with plant in Rewari, Haryana.",
};

export default function ProfilePage() {
  return (
    <main>
      <PageHeader
        title="Company Profile"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Profile", href: "#" },
        ]}
      />
      <Stats />
      <About />
    </main>
  );
}
