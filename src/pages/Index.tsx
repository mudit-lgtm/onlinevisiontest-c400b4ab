import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import VisionTestsSection from "@/components/VisionTestsSection";
import AboutSection from "@/components/AboutSection";
import TestingProcessSection from "@/components/TestingProcessSection";
import ComparisonSection from "@/components/ComparisonSection";
import InternationalStandardsSection from "@/components/InternationalStandardsSection";
import FAQSection, { homeFaqCategories } from "@/components/FAQSection";
import SEO from "@/components/SEO";

const Index = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    // Wait for sections to mount, then scroll.
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Free Online Vision Test & DMV Eye Test Practice — VisionTest Online"
        description="Free online vision test and DMV eye test practice. Snellen 20/20 chart, Ishihara-style color test, peripheral vision screening. No signup. Not a medical diagnosis."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqCategories.flatMap((c) =>
            c.questions.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          ),
        }}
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
