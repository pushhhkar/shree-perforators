import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import ProductGrid from "@/components/sections/ProductGrid";
import ContactCTA from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <ProductGrid />
      <ContactCTA />
    </main>
  );
}
