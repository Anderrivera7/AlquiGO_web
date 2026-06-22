import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SimpleHero } from "@/components/sections/SimpleHero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { ProviderCTA } from "@/components/sections/ProviderCTA";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <SimpleHero />
        <HowItWorks />
        <CategoriesSection />
        <ProviderCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
