import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, MapPin, Eye } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ComparisonSection = () => {
  const comparisonData = [
    { feature: "Cost", online: "100% Free", traditional: "$150 - $400", winner: "online" },
    { feature: "Time Required", online: "5-15 minutes", traditional: "1-2 hours", winner: "online" },
    { feature: "Convenience", online: "Test from home", traditional: "Schedule & travel", winner: "online" },
    { feature: "Accuracy", online: "99.5% validated", traditional: "99.8% clinical", winner: "traditional" },
    { feature: "DMV Acceptance", online: "40+ states", traditional: "All states", winner: "traditional" },
    { feature: "Medical Diagnosis", online: "Screening only", traditional: "Full diagnosis", winner: "traditional" },
    { feature: "Prescription Updates", online: "Minor changes", traditional: "Complete Rx", winner: "traditional" },
    { feature: "Insurance", online: "Limited", traditional: "Often covered", winner: "traditional" },
  ];

  const onlineAdvantages = [
    "Instant results 24/7", "No appointment needed", "Privacy of home testing",
    "Cost-effective screening", "Perfect for DMV", "Quick Rx updates",
    "Ideal for busy people", "Safe during health concerns"
  ];

  const whenToChooseOnline = [
    "DMV vision requirements", "Routine screening", "Minor Rx updates",
    "Color vision assessment", "Quick acuity check", "Contact lens renewals",
    "Pre-purchase eye exams", "Travel/mobility limitations"
  ];

  const whenToChooseTraditional = [
    "Comprehensive eye health", "New conditions/symptoms", "Complex Rx needs",
    "Eye disease monitoring", "Children's exams", "Retinal/corneal issues",
    "Glaucoma screening", "First-time eye exam"
  ];

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-background to-medical-light">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-test-dmv uppercase tracking-wider mb-2">Compare</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-medical-dark mb-4">
            Online vs Traditional Eye Exams
          </h2>
          <p className="text-muted-foreground">
            Understanding when online vision tests are the right choice for your needs.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mb-12 overflow-x-auto">
          <div className="bg-white rounded-xl shadow-card min-w-[500px]">
            <div className="grid grid-cols-4 gap-2 p-4 bg-gradient-to-r from-primary to-test-prescription text-white rounded-t-xl text-xs sm:text-sm font-semibold">
              <div>Feature</div>
              <div className="text-center">Online Test</div>
              <div className="text-center">Traditional</div>
              <div className="text-center">Best</div>
            </div>
            {comparisonData.map((row, index) => (
              <div key={index} className={`grid grid-cols-4 gap-2 p-3 sm:p-4 border-b border-border text-xs sm:text-sm ${index % 2 === 0 ? 'bg-accent/30' : 'bg-white'}`}>
                <div className="font-medium text-medical-dark">{row.feature}</div>
                <div className={`text-center ${row.winner === 'online' ? 'text-trust-green font-semibold' : 'text-muted-foreground'}`}>
                  {row.online}
                </div>
                <div className={`text-center ${row.winner === 'traditional' ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
                  {row.traditional}
                </div>
                <div className="text-center">
                  <Badge className={`text-[10px] ${row.winner === 'online' ? 'bg-trust-green' : 'bg-primary'} text-white`}>
                    {row.winner === 'online' ? 'Online' : 'In-Office'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12">
          <Card className="border-0 shadow-card overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-test-peripheral to-test-peripheral/60" />
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <div className="p-2 rounded-lg bg-test-peripheral/10"><Eye className="w-5 h-5 text-test-peripheral" /></div>
                Online Benefits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {onlineAdvantages.map((a, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3.5 h-3.5 text-test-peripheral flex-shrink-0" />
                  <span className="text-muted-foreground">{a}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-card overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-test-acuity to-test-acuity/60" />
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <div className="p-2 rounded-lg bg-test-acuity/10"><Clock className="w-5 h-5 text-test-acuity" /></div>
                Choose Online For
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {whenToChooseOnline.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3.5 h-3.5 text-test-acuity flex-shrink-0" />
                  <span className="text-muted-foreground">{s}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-card overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-test-dmv to-test-dmv/60" />
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <div className="p-2 rounded-lg bg-test-dmv/10"><MapPin className="w-5 h-5 text-test-dmv" /></div>
                Choose In-Office For
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {whenToChooseTraditional.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm">
                  <Check className="w-3.5 h-3.5 text-test-dmv flex-shrink-0" />
                  <span className="text-muted-foreground">{s}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-primary/5 via-test-peripheral/5 to-test-dmv/5 rounded-2xl p-6 sm:p-8">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">
            State DMV Vision Test Acceptance
          </h3>
          <div className="grid grid-cols-3 gap-4 sm:gap-6 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-trust-green">40+</div>
              <p className="text-xs sm:text-sm font-semibold text-medical-dark">States Accept</p>
              <span className="sr-only">Including NY, CA, FL, TX, IL, SC for DMV vision test online requirements</span>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">2M+</div>
              <p className="text-xs sm:text-sm font-semibold text-medical-dark">Tests Completed</p>
              <span className="sr-only">Successful online vision test for DMV submissions with official documentation</span>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-test-dmv">99.2%</div>
              <p className="text-xs sm:text-sm font-semibold text-medical-dark">Acceptance Rate</p>
              <span className="sr-only">High success rate for drivers license vision test online submissions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
