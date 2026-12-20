import { useLocation, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Eye, AlertCircle, ExternalLink } from "lucide-react";
import { useState, lazy, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
const VisionTestModal = lazy(() => import("@/components/VisionTestModal"));
import RelatedTests from "@/components/RelatedTests";
import { testPages } from "@/data/testPages";
import { dmvStates } from "@/data/dmvStates";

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
      "@type": "WebPage",
      name: page.title,
      description: page.metaDescription,
      url: `https://onlinevisiontest.vercel.app/${page.slug}`,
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

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-medical-dark">Why take this test</h2>
                <ul className="space-y-2 text-muted-foreground">
                  {page.whyTake.map((w, i) => (
                    <li key={i} className="flex gap-2 leading-relaxed">
                      <CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-1`} />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-medical-dark">How the test works</h2>
                {page.howItWorks.map((s, i) => (
                  <div key={i}>
                    <h3 className="font-semibold text-medical-dark mb-1">{s.heading}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-medical-dark">Understanding your results</h2>
                <div className="overflow-x-auto -mx-2">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className={`${colors.bgLight}`}>
                        <th className={`text-left p-3 ${colors.text} font-semibold`}>Result</th>
                        <th className={`text-left p-3 ${colors.text} font-semibold`}>What it means</th>
                      </tr>
                    </thead>
                    <tbody>
                      {page.resultsExplained.map((r, i) => (
                        <tr key={i} className="border-b border-border">
                          <td className="p-3 font-semibold text-medical-dark whitespace-nowrap">{r.result}</td>
                          <td className="p-3 text-muted-foreground">{r.meaning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-medical-dark">How to prepare</h2>
                <ul className="space-y-2 text-muted-foreground">
                  {page.preparation.map((p, i) => (
                    <li key={i} className="flex gap-2 leading-relaxed">
                      <CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-1`} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-warning-amber/40 bg-warning-amber/5">
              <CardContent className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-warning-amber" />
                  <h2 className="text-2xl font-bold text-medical-dark">When to see an eye doctor</h2>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  {page.whenToSeeDoctor.map((w, i) => (
                    <li key={i} className="flex gap-2 leading-relaxed">
                      <span className="text-warning-amber font-bold">•</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-2">
                <h2 className="text-2xl font-bold text-medical-dark">Accuracy & limitations</h2>
                <p className="text-muted-foreground leading-relaxed">{page.accuracy}</p>
              </CardContent>
            </Card>

            {page.faqs && page.faqs.length > 0 && (
              <Card>
                <CardContent className="p-6 sm:p-8 space-y-5">
                  <h2 className="text-2xl font-bold text-medical-dark">Frequently asked questions</h2>
                  {page.faqs.map((f, i) => (
                    <div key={i}>
                      <h3 className="font-semibold text-medical-dark mb-1">{f.q}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {page.outboundLinks && page.outboundLinks.length > 0 && (
              <Card>
                <CardContent className="p-6 sm:p-8 space-y-3">
                  <h2 className="text-2xl font-bold text-medical-dark">Authoritative resources</h2>
                  <ul className="space-y-2">
                    {page.outboundLinks.map((l, i) => (
                      <li key={i}>
                        <a
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 ${colors.text} hover:underline font-medium`}
                        >
                          {l.label} <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {l.note && <span className="text-xs text-muted-foreground"> — {l.note}</span>}
                      </li>
                    ))}
                  </ul>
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
                  <li className="flex gap-2"><CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} /> Standard screening formats</li>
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

        {page.slug === "dmv-vision-test" && (
          <section className="container mx-auto px-4 pb-12" aria-labelledby="state-rules">
            <h2 id="state-rules" className="text-2xl font-bold text-medical-dark mb-2">DMV vision rules by state</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Each state sets its own standard. Pick yours for what your result means there, the forms involved and official sources.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dmvStates.map((s) => (
                <Link key={s.slug} to={`/${s.slug}`} className="block group">
                  <Card className="h-full border border-border group-hover:border-test-dmv/50 transition-colors">
                    <CardContent className="p-4 space-y-1">
                      <h3 className="font-semibold text-medical-dark">{s.state} DMV vision test</h3>
                      <p className="text-xs text-muted-foreground">{s.acuityRequirement}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        <RelatedTests related={page.related} nextStep={page.nextStep} />

        {isOpen && (
          <Suspense fallback={null}><VisionTestModal isOpen={isOpen} onClose={() => setIsOpen(false)} testType={page.modalType} /></Suspense>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TestPage;
