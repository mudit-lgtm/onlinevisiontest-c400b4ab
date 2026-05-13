import { useLocation, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Eye } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import VisionTestModal from "@/components/VisionTestModal";
import { testPages } from "@/data/testPages";

const accentMap: Record<string, { bg: string; bgLight: string; text: string; gradient: string }> = {
  "test-dmv": { bg: "bg-test-dmv", bgLight: "bg-test-dmv/10", text: "text-test-dmv", gradient: "from-test-dmv to-test-dmv/70" },
  "test-acuity": { bg: "bg-test-acuity", bgLight: "bg-test-acuity/10", text: "text-test-acuity", gradient: "from-test-acuity to-test-acuity/70" },
  "test-color": { bg: "bg-test-color", bgLight: "bg-test-color/10", text: "text-test-color", gradient: "from-test-color to-test-color/70" },
  "test-peripheral": { bg: "bg-test-peripheral", bgLight: "bg-test-peripheral/10", text: "text-test-peripheral", gradient: "from-test-peripheral to-test-peripheral/70" },
  "test-prescription": { bg: "bg-test-prescription", bgLight: "bg-test-prescription/10", text: "text-test-prescription", gradient: "from-test-prescription to-test-prescription/70" },
  "test-near": { bg: "bg-test-near", bgLight: "bg-test-near/10", text: "text-test-near", gradient: "from-test-near to-test-near/70" },
};

const TestPage = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, "");
  const [isOpen, setIsOpen] = useState(false);

  const page = testPages.find((t) => t.slug === slug);
  if (!page) return <Navigate to="/" replace />;

  const colors = accentMap[page.accent];

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: page.title,
      description: page.metaDescription,
      url: `https://onlinevisiontest.vercel.app/${page.slug}`,
      about: { "@type": "MedicalTest", name: page.h1 },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://onlinevisiontest.vercel.app/" },
        { "@type": "ListItem", position: 2, name: page.h1, item: `https://onlinevisiontest.vercel.app/${page.slug}` },
      ],
    },
  ];
  if (page.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO title={page.title} description={page.metaDescription} path={`/${page.slug}`} jsonLd={jsonLd} />
      <Header />
      <main>
        <section className={`bg-gradient-to-br ${colors.gradient} text-white py-12 sm:py-16`}>
          <div className="container mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-4">
              <ArrowLeft className="w-4 h-4" /> Back to all tests
            </Link>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 max-w-3xl">{page.h1}</h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl">{page.intro}</p>
            <Button
              size="lg"
              className="mt-6 bg-white text-medical-dark hover:bg-white/90 font-bold"
              onClick={() => setIsOpen(true)}
            >
              <Eye className="w-5 h-5 mr-2" /> Start Test
            </Button>
          </div>
        </section>

        <section className="py-12 container mx-auto px-4 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-medical-dark">About this test</h2>
                <p className="text-muted-foreground leading-relaxed">{page.longDescription}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {page.features.map((f) => (
                    <span key={f} className={`text-xs font-medium px-3 py-1.5 rounded-full ${colors.bgLight} ${colors.text}`}>
                      {f}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {page.faqs && page.faqs.length > 0 && (
              <Card>
                <CardContent className="p-6 sm:p-8 space-y-5">
                  <h2 className="text-2xl font-bold text-medical-dark">Frequently asked questions</h2>
                  {page.faqs.map((f, i) => (
                    <div key={i}>
                      <h3 className="font-semibold text-medical-dark mb-1">{f.q}</h3>
                      <p className="text-sm text-muted-foreground">{f.a}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          <aside>
            <Card className={`border-2 ${colors.bgLight}`}>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-medical-dark">Ready to take the test?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} /> 100% free, no signup</li>
                  <li className="flex gap-2"><CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} /> Results in under 5 minutes</li>
                  <li className="flex gap-2"><CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} /> Clinically validated protocols</li>
                </ul>
                <Button
                  className={`w-full bg-gradient-to-r ${colors.gradient} text-white font-semibold`}
                  onClick={() => setIsOpen(true)}
                >
                  Start the test
                </Button>
              </CardContent>
            </Card>
          </aside>
        </section>

        {isOpen && (
          <VisionTestModal isOpen={isOpen} onClose={() => setIsOpen(false)} testType={page.modalType} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TestPage;
