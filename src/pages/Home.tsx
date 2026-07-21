import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandStory from "@/components/BrandStory";
import StyleShowcase from "@/components/StyleShowcase";
import PricingSection from "@/components/PricingSection";
import ServiceFlow from "@/components/ServiceFlow";
import StudioInfo from "@/components/StudioInfo";
import AboutSection from "@/components/AboutSection";
import ActivitySection from "@/components/ActivitySection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink-950">
      <Navbar />
      <main>
        <HeroSection />
        <BrandStory />
        <StyleShowcase />
        <PricingSection />
        <ServiceFlow />
        <StudioInfo />
        <AboutSection />
        <ActivitySection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
