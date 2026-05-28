import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustedLogos from "@/components/sections/TrustedLogos";
import PainPoints from "@/components/sections/PainPoints";
import ProductPillars from "@/components/sections/ProductPillars";
import Integrations from "@/components/sections/Integrations";
import PricingCalculator from "@/components/sections/PricingCalculator";
import AdditionalServices from "@/components/sections/AdditionalServices";
import FAQ from "@/components/sections/FAQ";
import BlogPreview from "@/components/sections/BlogPreview";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Trusted Logos */}
        <TrustedLogos />

        {/* 3. Pain Points */}
        <PainPoints />

        {/* 4. Product Pillars: Events / Content / Conversations */}
        <ProductPillars />

        {/* 5. Integrations */}
        <Integrations />

        {/* 6. 💰 Pricing Calculator — New Feature */}
        <PricingCalculator />

        {/* 7. Additional Services */}
        <AdditionalServices />

        {/* 8. FAQ */}
        <FAQ />

        {/* 9. Blog Preview */}
        <BlogPreview />

        {/* 10. Final CTA Banner */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
