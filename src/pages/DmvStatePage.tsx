import { useLocation, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Car, CheckCircle, ExternalLink, MapPin } from "lucide-react";
import { useState, lazy, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
const VisionTestModal = lazy(() => import("@/components/VisionTestModal"));
import RelatedTests from "@/components/RelatedTests";
import { dmvStates } from "@/data/dmvStates";

const DmvStatePage = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, "");
  const [isOpen, setIsOpen] = useState(false);

  const state = dmvStates.find((s) => s.slug === slug);
  if (!state) return <Navigate to="/" replace />;

  // Cross-link to two other state pages (rotating through the list so every
  // state both links out to, and receives links from, other states).
  const stateIndex = dmvStates.findIndex((s) => s.slug === state.slug);
  const otherState1 = dmvStates[(stateIndex + 1) % dmvStates.length];
  const otherState2 = dmvStates[(stateIndex + 2) % dmvStates.length];

  const url = `https://onlinevisiontest.vercel.app/${state.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: state.title,
      description: state.metaDescription,
      url,
      lastReviewed: "2026-01-15",
      medicalAudience: {
        "@type": "MedicalAudience",
        audienceType: "Patient",
        geographicArea: { "@type": "State", name: state.state },
      },
      about: { "@type": "MedicalTest", name: `${state.state} DMV Vision Test` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://onlinevisiontest.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "DMV Vision Test", item: "https://onlinevisiontest.vercel.app/dmv-vision-test" },
        { "@type": "ListItem", position: 3, name: `${state.state} DMV Vision Test`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What vision is required for a ${state.state} driver's license?`,
          acceptedAnswer: { "@type": "Answer", text: `${state.state} requires ${state.acuityRequirement}. ${state.passingNote}` },
        },
        {
          "@type": "Question",
          name: `Can I take the ${state.state} DMV vision test online?`,
          acceptedAnswer: { "@type": "Answer", text: `No — the official ${state.state} DMV vision test must be completed in person or by a licensed eye care professional. This site lets you practice and self-screen at home.` },
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO title={state.title} description={state.metaDescription} path={`/${state.slug}`} jsonLd={jsonLd} />
      <Header />
      <main>
        <section className="bg-gradient-to-br from-test-dmv via-test-dmv/80 to-warning-amber/60 text-white py-12 sm:py-16">
          <div className="container mx-auto px-4">
            <Link to="/dmv-vision-test" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-4">
              <ArrowLeft className="w-4 h-4" /> All DMV vision tests
            </Link>
            <div className="flex items-center gap-2 mb-3 text-white/90">
              <MapPin className="w-5 h-5" /> <span className="font-medium">{state.state} ({state.abbr})</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 max-w-3xl">{state.h1}</h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl">{state.intro}</p>
            <Button size="lg" className="mt-6 bg-white text-medical-dark hover:bg-white/90 font-bold" onClick={() => setIsOpen(true)}>
              <Car className="w-5 h-5 mr-2" /> Start {state.abbr} Practice Test
            </Button>
          </div>
        </section>

        <section className="py-12 container mx-auto px-4 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-medical-dark">{state.state} vision requirements</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-test-dmv/10 p-4 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Visual acuity</p>
                    <p className="font-bold text-test-dmv">{state.acuityRequirement}</p>
                  </div>
                  <div className="bg-test-dmv/10 p-4 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Visual field</p>
                    <p className="font-bold text-test-dmv">{state.fieldRequirement}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{state.details}</p>
                <p className="text-sm font-medium text-medical-dark">{state.passingNote}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-medical-dark">How to prepare</h2>
                <ol className="space-y-2 text-muted-foreground">
                  <li>1. Take our free practice test to confirm you can read the {state.acuityRequirement.split(" ")[0]} line.</li>
                  <li>2. If you wear glasses or contacts, bring them to your DMV appointment.</li>
                  <li>3. Get a good night's sleep; tired eyes test worse.</li>
                  <li>4. If your screening result is borderline, see an optometrist before your DMV visit.</li>
                </ol>
                <a
                  href={state.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-test-dmv hover:underline text-sm font-medium"
                >
                  Official {state.officialName} site <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-medical-dark">Renewal cycle & senior rules</h2>
                <div>
                  <h3 className="font-semibold text-medical-dark mb-1">Renewal cycle</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{state.renewalCycle}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-medical-dark mb-1">Senior driver rules</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{state.seniorRules}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-medical-dark">{state.state} license vision restrictions</h2>
                <p className="text-sm text-muted-foreground">If your vision is borderline, {state.state} may issue your license with one or more of these restriction codes:</p>
                <ul className="space-y-2">
                  {state.restrictions.map((r, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-test-dmv flex-shrink-0 mt-0.5" /> {r}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-medical-dark">Booking & appointment tips</h2>
                <ul className="space-y-2">
                  {state.bookingTips.map((t, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-test-dmv flex-shrink-0 mt-0.5" /> {t}
                    </li>
                  ))}
                </ul>
                <a
                  href={state.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-test-dmv hover:underline text-sm font-medium pt-2"
                >
                  Official {state.officialName} site <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-5">
                <h2 className="text-2xl font-bold text-medical-dark">{state.state} DMV vision test FAQs</h2>
                {state.faqs.map((f, i) => (
                  <div key={i}>
                    <h3 className="font-semibold text-medical-dark mb-1">{f.q}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-medical-dark">Authoritative resources</h2>
                <ul className="space-y-2">
                  {state.outboundLinks.map((l, i) => (
                    <li key={i}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-test-dmv hover:underline font-medium">
                        {l.label} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <aside>
            <Card className="border-2 border-test-dmv/20">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-medical-dark">Take the {state.abbr} practice test</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-test-dmv flex-shrink-0 mt-0.5" /> Mirrors the {state.state} DMV eye test</li>
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-test-dmv flex-shrink-0 mt-0.5" /> Free, no signup</li>
                  <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-test-dmv flex-shrink-0 mt-0.5" /> 5 minutes</li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-test-dmv to-test-dmv/70 text-white font-semibold" onClick={() => setIsOpen(true)}>
                  Start practice test
                </Button>
                <p className="text-xs text-muted-foreground">
                  Disclaimer: this is a practice test for self-screening, not an official DMV exam.
                </p>
              </CardContent>
            </Card>
          </aside>
        </section>

        <RelatedTests
          related={[
            { slug: otherState1.slug, title: `${otherState1.state} DMV Vision Test`, blurb: `${otherState1.state} requires ${otherState1.acuityRequirement}.` },
            { slug: otherState2.slug, title: `${otherState2.state} DMV Vision Test`, blurb: `${otherState2.state} requires ${otherState2.acuityRequirement}.` },
            { slug: "peripheral-vision-test", title: "Peripheral Vision Test", blurb: "Many states also set a minimum field of vision — check yours." },
          ]}
          nextStep={{ slug: "2020-vision-test", title: "Confirm your distance vision", blurb: `Pair your ${state.abbr} DMV practice with a Snellen acuity check.` }}
        />

        {isOpen && (
          <Suspense fallback={null}><VisionTestModal isOpen={isOpen} onClose={() => setIsOpen(false)} testType="DMV Vision Test Online" /></Suspense>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default DmvStatePage;
