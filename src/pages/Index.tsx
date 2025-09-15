import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import VisionTestsSection from "@/components/VisionTestsSection";
import AboutSection from "@/components/AboutSection";
import TestingProcessSection from "@/components/TestingProcessSection";
import ComparisonSection from "@/components/ComparisonSection";
import InternationalStandardsSection from "@/components/InternationalStandardsSection";
import FAQSection from "@/components/FAQSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
      <VisionTestsSection />
      <AboutSection />
      <TestingProcessSection />
      <ComparisonSection />
      <InternationalStandardsSection />
      <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
