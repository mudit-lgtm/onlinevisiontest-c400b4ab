import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Monitor, Settings, Eye, FileText, Download, Shield, CheckCircle
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const TestingProcessSection = () => {
  const processSteps = [
    {
      step: 1, icon: Monitor, title: "Device Setup & Calibration",
      description: "Calibrate your screen for accurate measurements across devices.",
      details: ["Screen calibration", "Brightness optimization", "Distance verification", "Browser compatibility"],
      duration: "1-2 min", color: "test-acuity"
    },
    {
      step: 2, icon: Settings, title: "Visual Acuity Assessment",
      description: "20/20 vision test using standardized Snellen charts.",
      details: ["Snellen chart presentation", "Progressive letter sizing", "Both eyes tested", "Real-time tracking"],
      duration: "3-5 min", color: "test-peripheral"
    },
    {
      step: 3, icon: Eye, title: "Specialized Vision Tests",
      description: "Color vision, peripheral vision, and prescription measurements.",
      details: ["Ishihara color plates", "Peripheral field mapping", "Near/far acuity", "Astigmatism check"],
      duration: "5-8 min", color: "test-prescription"
    },
    {
      step: 4, icon: FileText, title: "Results Analysis",
      description: "Comprehensive results with prescription estimates and recommendations.",
      details: ["Acuity measurements", "Color vision status", "Prescription recommendations", "Referral suggestions"],
      duration: "Instant", color: "test-dmv"
    },
    {
      step: 5, icon: Download, title: "Certification & Documentation",
      description: "Download results for DMV, employer, or personal records.",
      details: ["DMV-compliant docs", "Digital certification", "Printable PDF reports", "Secure storage"],
      duration: "Immediate", color: "test-color"
    }
  ];

  const colorMap: Record<string, { bg: string; text: string; gradient: string }> = {
    "test-acuity": { bg: "bg-test-acuity", text: "text-test-acuity", gradient: "from-test-acuity to-test-acuity/70" },
    "test-peripheral": { bg: "bg-test-peripheral", text: "text-test-peripheral", gradient: "from-test-peripheral to-test-peripheral/70" },
    "test-prescription": { bg: "bg-test-prescription", text: "text-test-prescription", gradient: "from-test-prescription to-test-prescription/70" },
    "test-dmv": { bg: "bg-test-dmv", text: "text-test-dmv", gradient: "from-test-dmv to-test-dmv/70" },
    "test-color": { bg: "bg-test-color", text: "text-test-color", gradient: "from-test-color to-test-color/70" },
  };

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 sm:py-20 bg-background">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-test-peripheral uppercase tracking-wider mb-2">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-medical-dark mb-4">
            How Our Online Vision Test Works
          </h2>
          <p className="text-muted-foreground">
            A scientifically validated 5-step process ensuring clinical-grade accuracy from home.
          </p>
        </div>

        {/* Process Steps - Timeline */}
        <div className="space-y-4 sm:space-y-6 mb-16">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            const colors = colorMap[step.color];
            return (
              <Card key={index} className="overflow-hidden border-0 shadow-card hover:shadow-hover transition-all">
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row">
                    {/* Step indicator */}
                    <div className={`bg-gradient-to-br ${colors.gradient} text-white p-4 sm:p-6 flex sm:flex-col items-center justify-center gap-3 sm:gap-2 sm:w-32 sm:min-h-[140px]`}>
                      <span className="text-2xl sm:text-3xl font-bold">{step.step}</span>
                      <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                      <Badge className="bg-white/20 text-white text-[10px]">{step.duration}</Badge>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 p-4 sm:p-6">
                      <h3 className="text-lg font-bold text-medical-dark mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {step.details.map((detail, idx) => (
                          <span key={idx} className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${colors.text} ${colors.bg}/10`}>
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Free Testing Banner */}
        <div className="mb-12 text-center bg-gradient-to-r from-test-peripheral/10 via-primary/10 to-test-prescription/10 rounded-2xl p-6 sm:p-10">
          <h3 className="text-2xl sm:text-3xl font-bold text-medical-dark mb-3">
            All Vision Tests Are Completely Free
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            We believe everyone deserves access to quality vision screening. All tests are 
            free and provide professional-grade results.
          </p>
        </div>

        {/* Security */}
        <Card className="bg-gradient-to-br from-trust-green/5 to-test-peripheral/5 p-6 sm:p-8 border-0">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-trust-green/10 flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-trust-green" />
            </div>
            <h3 className="text-xl font-bold text-medical-dark mb-2">Security & Privacy</h3>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Enterprise-grade security with full HIPAA compliance.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {["HIPAA Compliant", "SSL Encryption", "FDA Approved", "ISO 27001"].map((label, idx) => (
              <div key={idx} className="p-3 bg-white rounded-xl">
                <CheckCircle className="w-6 h-6 text-trust-green mx-auto mb-1.5" />
                <h4 className="font-semibold text-xs sm:text-sm text-medical-dark">{label}</h4>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TestingProcessSection;
