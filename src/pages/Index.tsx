import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import VisionTestsSection from "@/components/VisionTestsSection";
import AboutSection from "@/components/AboutSection";
import TestingProcessSection from "@/components/TestingProcessSection";
import ComparisonSection from "@/components/ComparisonSection";
import InternationalStandardsSection from "@/components/InternationalStandardsSection";
import FAQSection from "@/components/FAQSection";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Free Online Vision Test & DMV Eye Test Practice — VisionTest Online"
        description="Free online vision test and DMV eye test practice. Snellen 20/20 chart, Ishihara color blindness test, peripheral vision (glaucoma), prescription estimate. No signup."
        path="/"
      />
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
