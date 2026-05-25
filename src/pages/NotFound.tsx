import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Eye, Home, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const popular = [
  { name: "DMV Vision Test", path: "/dmv-vision-test", color: "test-dmv" },
  { name: "20/20 Vision Test", path: "/2020-vision-test", color: "test-acuity" },
  { name: "Color Vision Test", path: "/color-vision-test", color: "test-color" },
  { name: "Peripheral Vision Test", path: "/peripheral-vision-test", color: "test-peripheral" },
  { name: "Prescription Test", path: "/prescription-vision-test", color: "test-prescription" },
  { name: "Near Vision Test", path: "/near-vision-test", color: "test-near" },
];

const states = [
  { name: "Illinois DMV", path: "/illinois-dmv-vision-test" },
  { name: "Florida DMV", path: "/florida-dmv-vision-test" },
  { name: "California DMV", path: "/california-dmv-vision-test" },
  { name: "Texas DMV", path: "/texas-dmv-vision-test" },
  { name: "New York DMV", path: "/ny-dmv-vision-test" },
  { name: "North Carolina DMV", path: "/nc-dmv-vision-test" },
];

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>Page Not Found (404) — VisionTest Online</title>
        <meta name="robots" content="noindex,follow" />
        <meta name="description" content="The page you’re looking for can’t be found. Browse our free online vision tests and DMV practice screenings." />
      </Helmet>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/90 to-test-prescription text-white py-16 sm:py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur mb-5">
              <Eye className="w-9 h-9" />
            </div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/70 mb-2">Error 404</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">We can’t find that page</h1>
            <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-6">
              The link <code className="px-2 py-0.5 rounded bg-white/15 text-sm">{pathname}</code> doesn’t exist or has moved. Try one of our most-used vision tests below.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-white text-medical-dark hover:bg-white/90 font-semibold">
                <Link to="/"><Home className="w-4 h-4 mr-2" /> Back to Home</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-white/40 text-white hover:bg-white/10">
                <Link to="/dmv-vision-test"><Search className="w-4 h-4 mr-2" /> Start a Free Test</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-medical-dark mb-6 text-center">Popular Vision Tests</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popular.map((t) => (
              <Link key={t.path} to={t.path} className="group">
                <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-0.5 border-border">
                  <CardContent className={`p-5 flex items-center justify-between gap-3 border-l-4 border-${t.color}`}>
                    <div>
                      <h3 className="font-semibold text-medical-dark group-hover:text-primary transition-colors">{t.name}</h3>
                      <p className="text-xs text-muted-foreground">Free, clinically-validated screening</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-medical-dark mt-12 mb-6 text-center">State DMV Vision Tests</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {states.map((s) => (
              <Link
                key={s.path}
                to={s.path}
                className="text-sm font-medium text-center px-3 py-3 rounded-lg bg-muted hover:bg-test-dmv/10 hover:text-test-dmv transition-colors text-medical-dark"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
