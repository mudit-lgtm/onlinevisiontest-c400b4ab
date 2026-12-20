import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dmvStates } from "@/data/dmvStates";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Palette, Target, Car, Glasses, Monitor, Users, Clock, MapPin, CheckCircle, ExternalLink } from "lucide-react";
import { useState, useEffect, lazy, Suspense } from "react";
const VisionTestModal = lazy(() => import("./VisionTestModal"));
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const VisionTestsSection = () => {
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTestClick = (testTitle: string) => {
    setSelectedTest(testTitle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedTest(null);
    setIsModalOpen(false);
  };

  // Hash-based navigation - auto-open test modal based on URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const testMap: Record<string, string> = {
        '2020-vision-test': '20/20 Vision Test Online',
        'color-vision-test': 'Color Vision Test Online',
        'peripheral-vision-test': 'Peripheral Vision Test',
        'dmv-vision-test': 'DMV Vision Test Online',
        'prescription-vision-test': 'Prescription Vision Test',
        'near-vision-test': 'Near Vision Test Online',
        'reading-glasses-test': 'Near Vision Test Online',
        'visual-acuity-test': '20/20 Vision Test Online',
        'binocular-vision-test': 'Binocular Vision Test',
        'eye-exam-online': '20/20 Vision Test Online',
        'illinois-dmv-vision-test': 'DMV Vision Test Online',
        'florida-dmv-vision-test': 'DMV Vision Test Online',
        'california-dmv-vision-test': 'DMV Vision Test Online',
        'texas-dmv-vision-test': 'DMV Vision Test Online',
        'ny-dmv-vision-test': 'DMV Vision Test Online',
        'nc-dmv-vision-test': 'DMV Vision Test Online',
        'mn-dmv-vision-test': 'DMV Vision Test Online',
        'sc-dmv-vision-test': 'DMV Vision Test Online'
      };
      
      if (testMap[hash]) {
        handleTestClick(testMap[hash]);
        // Scroll to vision tests section
        document.getElementById('vision-tests')?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    // Check hash on mount
    handleHashChange();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const visionTests = [
    {
      id: "dmv-vision-test",
      icon: Car,
      title: "DMV Vision Test Online",
      shortDescription: "Practice your state's DMV eye test before your appointment",
      description: "Practice reading down to the 20/40 line many state DMV screenings check, with letters sized for your screen and distance. Pages for Illinois, Florida, California, Texas, New York, North Carolina, South Carolina and Minnesota explain each state's rules.",
      features: ["20/40 Line", "State Rules", "Sized to Your Screen"],
      badge: "Most Popular",
      color: "test-dmv",
      keywords: ["dmv eye test online free", "illinois dmv vision test online free", "free dmv eye test online", "dmv vision test online", "online vision test for dmv", "dmv eye test practice", "cdl vision test"]
    },
    {
      id: "2020-vision-test",
      icon: Eye,
      title: "20/20 Vision Test Online",
      shortDescription: "Check each eye against the 20/20 line, sized to your screen",
      description: "Size your screen with a bank card, stand 1.5–3 m away, and read random letters with each eye down to 20/15. Results are shown in feet (20/20) and metres (6/6).",
      features: ["Snellen Chart", "Distance Vision", "Visual Acuity"],
      badge: "Free Screening",
      color: "test-acuity",
      keywords: ["20/20 vision test online", "free vision test online", "visual acuity test online", "online eye test free", "test 20 20 vision online"]
    },
    {
      id: "peripheral-vision-test",
      icon: Target,
      title: "Peripheral Vision Test",
      shortDescription: "Check your side vision and possible blind spots",
      description: "One eye at a time, keep your eye on a centre dot and respond to brief flashes around it. Shows any missed areas and how much of your field your screen covered. It cannot diagnose glaucoma or other conditions.",
      features: ["Visual Field Screening", "Blind Spot Check", "Field Mapping"],
      badge: "Visual Field Screening",
      color: "test-peripheral",
      keywords: ["peripheral vision test online", "visual field test online free", "free online visual field test for glaucoma", "glaucoma test online free", "field of vision test online"]
    },
    {
      id: "prescription-vision-test",
      icon: Glasses,
      title: "Prescription Vision Test",
      shortDescription: "Red-green and astigmatism checks — do you need glasses?",
      description: "Two checks used in eye exams, one eye at a time: the red-green duochrome test and an astigmatism dial. Shows signs of nearsightedness, farsightedness or astigmatism. It can't give a prescription — only an eye exam can.",
      features: ["Red-Green Test", "Astigmatism Dial", "Each Eye"],
      badge: "Focus Check",
      color: "test-prescription",
      keywords: ["free online eye exam for glasses", "online vision test prescription", "online eye exam without previous prescription", "prescription vision test online", "free online contact lens exam"]
    },
    {
      id: "near-vision-test",
      icon: Monitor,
      title: "Near Vision Test Online",
      shortDescription: "Test your reading vision and presbyopia",
      description: "Hold your phone 40 cm away and read letters sized for reading distance. Shows whether small print is getting harder — the classic early sign of presbyopia in your 40s.",
      features: ["Reading Vision", "Presbyopia Test", "Age 40+"],
      badge: "Age 40+",
      color: "test-near",
      keywords: ["near vision test online", "reading glasses test online", "reading glasses test online free", "online test for reading glasses"]
    },
    {
      id: "color-vision-test",
      icon: Palette,
      title: "Color Vision Test Online",
      shortDescription: "Screen for red-green color blindness",
      description: "Ishihara-style dot plates drawn fresh each time, so answers can't be memorized. Screens for red-green color deficiency. A screening tool only; it cannot confirm a diagnosis.",
      features: ["Ishihara-Style", "Red-Green", "New Plates Each Time"],
      badge: "Free Screening",
      color: "test-color",
      keywords: ["color vision test online", "color blindness test", "ishihara test online", "color deficiency screening"]
    }
  ];

  // Color mapping for dynamic classes
  const colorMap: Record<string, { bg: string; bgLight: string; text: string; border: string; gradient: string }> = {
    "test-dmv": {
      bg: "bg-test-dmv",
      bgLight: "bg-test-dmv/10",
      text: "text-test-dmv",
      border: "border-test-dmv/30",
      gradient: "from-test-dmv to-test-dmv/70",
    },
    "test-acuity": {
      bg: "bg-test-acuity",
      bgLight: "bg-test-acuity/10",
      text: "text-test-acuity",
      border: "border-test-acuity/30",
      gradient: "from-test-acuity to-test-acuity/70",
    },
    "test-peripheral": {
      bg: "bg-test-peripheral",
      bgLight: "bg-test-peripheral/10",
      text: "text-test-peripheral",
      border: "border-test-peripheral/30",
      gradient: "from-test-peripheral to-test-peripheral/70",
    },
    "test-prescription": {
      bg: "bg-test-prescription",
      bgLight: "bg-test-prescription/10",
      text: "text-test-prescription",
      border: "border-test-prescription/30",
      gradient: "from-test-prescription to-test-prescription/70",
    },
    "test-near": {
      bg: "bg-test-near",
      bgLight: "bg-test-near/10",
      text: "text-test-near",
      border: "border-test-near/30",
      gradient: "from-test-near to-test-near/70",
    },
    "test-color": {
      bg: "bg-test-color",
      bgLight: "bg-test-color/10",
      text: "text-test-color",
      border: "border-test-color/30",
      gradient: "from-test-color to-test-color/70",
    },
  };

  // State cards come from the verified state data used by the state pages.
  const stateDMVInfo = dmvStates.map((s) => ({
    state: s.state,
    requirement: s.acuityRequirement,
    field: s.fieldRequirement,
    hashId: s.slug,
    officialLink: s.officialUrl,
  }));

  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section id="vision-tests" className="py-20 bg-background">
      <div ref={sectionRef} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-4">
            Free Online Vision Tests - Eye Screening for Practice and Self-Check
          </h2>
          <p className="text-lg text-muted-foreground">
            Vision screening from home — fast and free. For practice and self-check, not a substitute for an eye exam.
          </p>
        </div>

        {/* Vision Tests Grid - Colorful Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {visionTests.map((test, index) => {
            const IconComponent = test.icon;
            const colors = colorMap[test.color];
            return (
              <Card 
                key={index} 
                id={test.id}
                className={`overflow-hidden border ${colors.border} hover:shadow-hover transition-all duration-300 h-full scroll-mt-24 group`}
              >
                {/* Colored top strip */}
                <div className={`h-1.5 bg-gradient-to-r ${colors.gradient}`} />
                
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${colors.bgLight}`}>
                      <IconComponent className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <CardTitle className="text-lg text-medical-dark">
                          {test.title}
                        </CardTitle>
                      </div>
                      <Badge className={`${colors.bg} text-primary-foreground text-[10px] px-2 py-0`}>
                        {test.badge}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {test.shortDescription}
                  </p>
                  
                  {/* Feature chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {test.features.map((feature, idx) => (
                      <span 
                        key={idx} 
                        className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${colors.bgLight} ${colors.text}`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full bg-gradient-to-r ${colors.gradient} text-white font-semibold hover:opacity-90 transition-opacity`}
                    asChild
                  >
                    <a href={`/${test.id}`}>Start Test →</a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* State DMV Section - Compact */}
        <div className="bg-gradient-card rounded-xl p-8 mb-16 border border-border">
          <h3 className="text-2xl font-bold text-medical-dark mb-2 text-center">
            State-Specific DMV Vision Test Practice
          </h3>
          <p className="text-center text-muted-foreground mb-8 text-sm">
            Practice your DMV eye test before your official screening — see requirements by state.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stateDMVInfo.map((state, idx) => (
              <div 
                key={idx}
                className="bg-background p-4 rounded-lg border border-border hover:border-test-dmv/40 hover:shadow-card transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-test-dmv" />
                  <h4 className="font-semibold text-sm text-medical-dark">{state.state}</h4>
                </div>
                <p className="text-xs font-medium text-test-dmv mb-1">{state.requirement}</p>
                <p className="text-[11px] text-muted-foreground mb-3">Field: {state.field}</p>
                <div className="flex items-center justify-between">
                  <a
                    href={`/${state.hashId}`}
                    className="text-xs font-medium text-test-dmv hover:underline flex items-center gap-1"
                  >
                    <CheckCircle className="w-3 h-3" />
                    Practice
                  </a>
                  <a 
                    href={state.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-muted-foreground hover:text-test-dmv transition-colors flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Official
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            <strong>Note:</strong> Our online test is for practice only. Official DMV vision tests must be taken at authorized locations.
          </p>
        </div>

        {/* Specialized Vision Assessments - Compact with color tints */}
        <div className="bg-medical-light rounded-xl p-8">
          <h3 className="text-2xl font-bold text-medical-dark mb-2 text-center">
            Specialized Vision Assessments
          </h3>
          <p className="text-center text-muted-foreground mb-8 text-sm">
            Additional screening tests for comprehensive eye health evaluation.
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="/binocular-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-acuity/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-acuity/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-test-acuity" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Binocular Vision</h4>
              <p className="text-xs text-muted-foreground mt-1">Eye coordination & depth</p>
            </a>

            <a href="/2020-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-peripheral/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-peripheral/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-test-peripheral" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Visual Acuity Screening</h4>
              <p className="text-xs text-muted-foreground mt-1">Full Snellen distance test</p>
            </a>
            
            <a href="/prescription-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-prescription/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-prescription/10 flex items-center justify-center">
                <Eye className="w-6 h-6 text-test-prescription" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Astigmatism Test</h4>
              <p className="text-xs text-muted-foreground mt-1">Screen for astigmatism</p>
            </a>
            
            <a href="/2020-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-near/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-near/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-test-near" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Complete Screening</h4>
              <p className="text-xs text-muted-foreground mt-1">All assessments in one</p>
            </a>
          </div>
        </div>

        {/* Authority References Section */}
        <div className="mt-16 text-center">
          <h4 className="text-lg font-semibold text-medical-dark mb-4">Trusted Standards & References</h4>
          <p className="text-sm text-muted-foreground max-w-3xl mx-auto mb-6">
            Our online vision tests follow standards established by leading vision care organizations. 
            Testing methodologies include Snellen Chart visual acuity, Ishihara color plates, and Jaeger near vision charts.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a 
              href="https://www.aao.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-primary hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              <span>American Academy of Ophthalmology</span>
            </a>
            <a 
              href="https://www.nei.nih.gov/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-primary hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              <span>National Eye Institute (NIH)</span>
            </a>
            <a 
              href="https://www.aoa.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-primary hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              <span>American Optometric Association</span>
            </a>
            <a 
              href="https://www.who.int/health-topics/blindness-and-vision-loss" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-primary hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              <span>World Health Organization</span>
            </a>
            <a 
              href="https://preventblindness.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-primary hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Prevent Blindness</span>
            </a>
          </div>
        </div>

        {/* Test Modal */}
        {selectedTest && (
          <Suspense fallback={null}><VisionTestModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            testType={selectedTest}
          /></Suspense>
        )}
      </div>
    </section>
  );
};

export default VisionTestsSection;
