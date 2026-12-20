import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Homepage explainer: what a Snellen score means and what online screening
// can and can't do. State rules live in src/data/dmvStates.ts.
const InternationalStandardsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const acuityScale: [string, string][] = [
    ["20/20 (6/6)", "Normal distance vision"],
    ["20/40 (6/12)", "The line many state DMV screenings check for"],
    ["20/200 or worse", "Legal blindness in the US (best-corrected, better eye)"],
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-medical-light to-background">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-test-near uppercase tracking-wider mb-2">Understanding results</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-medical-dark mb-4">
            Reading Your Vision Test Results
          </h2>
          <p className="text-muted-foreground">
            What a Snellen score means, and what an online screening can and can't tell you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-card border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Eye className="w-5 h-5 text-test-acuity" /> Reading a Snellen score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs sm:text-sm">
              {acuityScale.map(([val, label]) => (
                <div key={val} className="flex justify-between gap-4">
                  <span className="font-medium">{val}</span>
                  <span className="text-muted-foreground text-right">{label}</span>
                </div>
              ))}
              <p className="text-[11px] text-muted-foreground pt-1">
                20/40 means you need to be at 20 feet to read what a person with normal vision reads at 40 feet.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">What this site is — and isn't</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <p>Our tests are free practice and self-screening tools. They are not medical devices and no DMV accepts their results.</p>
              <p>For an official result, take the vision screening at your DMV or see a licensed optometrist or ophthalmologist.</p>
              <a href="https://www.nei.nih.gov/learn-about-eye-health" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                National Eye Institute — eye health <ExternalLink className="w-3 h-3" />
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default InternationalStandardsSection;
