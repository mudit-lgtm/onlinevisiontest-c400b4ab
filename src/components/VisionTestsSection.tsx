import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Palette, Target, Car, Glasses, Monitor, Users, Clock, MapPin, CheckCircle, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import VisionTestModal from "./VisionTestModal";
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
        'binocular-vision-test': '20/20 Vision Test Online',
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
      description: "Practice DMV eye test online free to prepare for your driver's license vision screening. Simulate the DMV eye test machine experience at home. Illinois DMV vision test online free (20/70), Florida DMV eye test (20/40), California, Texas, NY, NC, and SC DMV vision test practice. CDL vision test preparation included.",
      features: ["State Requirements", "CDL Prep", "Instant Results"],
      badge: "Most Popular",
      color: "test-dmv",
      keywords: ["dmv eye test online free", "illinois dmv vision test online free", "free dmv eye test online", "dmv vision test online", "online vision test for dmv", "dmv eye test practice", "cdl vision test"]
    },
    {
      id: "2020-vision-test",
      icon: Eye,
      title: "20/20 Vision Test Online",
      shortDescription: "Check if you have perfect 20/20 vision with a Snellen chart",
      description: "Free online Snellen chart visual acuity test to determine if you have perfect 20/20 vision. Our clinically-validated online vision test uses standardized testing protocols for accurate screening results. Test your eyesight online free with our calibrated digital display system.",
      features: ["Snellen Chart", "Distance Vision", "Visual Acuity"],
      badge: "Free Screening",
      color: "test-acuity",
      keywords: ["20/20 vision test online", "free vision test online", "visual acuity test online", "online eye test free", "test 20 20 vision online"]
    },
    {
      id: "peripheral-vision-test",
      icon: Target,
      title: "Peripheral Vision Test",
      shortDescription: "Screen for blind spots and glaucoma risk factors",
      description: "Free online visual field test for glaucoma screening and comprehensive peripheral vision assessment. Advanced visual field testing to detect blind spots and screen for potential glaucoma risk factors. Essential for early detection of vision field loss and neurological conditions.",
      features: ["Glaucoma Screening", "Blind Spot Detection", "Field Mapping"],
      badge: "Glaucoma Screening",
      color: "test-peripheral",
      keywords: ["peripheral vision test online", "visual field test online free", "free online visual field test for glaucoma", "glaucoma test online free", "field of vision test online"]
    },
    {
      id: "prescription-vision-test",
      icon: Glasses,
      title: "Prescription Vision Test",
      shortDescription: "Estimate your glasses prescription without a prior Rx",
      description: "Free online eye exam for glasses prescription estimation without previous prescription required. Get preliminary measurements for nearsightedness, farsightedness, and astigmatism. Online vision screening for glasses and contact lens assessment - results should be verified by an eye care professional.",
      features: ["No Prior Rx Needed", "Astigmatism Check", "Lens Estimate"],
      badge: "Professional",
      color: "test-prescription",
      keywords: ["free online eye exam for glasses", "online vision test prescription", "online eye exam without previous prescription", "prescription vision test online", "free online contact lens exam"]
    },
    {
      id: "near-vision-test",
      icon: Monitor,
      title: "Near Vision Test Online",
      shortDescription: "Test your reading vision and presbyopia",
      description: "Free reading glasses test online using Jaeger chart methodology for presbyopia screening. Estimate your reading glasses prescription strength with our near vision assessment. Perfect for adults 40+ experiencing difficulty reading or close-up vision problems.",
      features: ["Reading Vision", "Presbyopia Test", "Age 40+"],
      badge: "Age 40+",
      color: "test-near",
      keywords: ["near vision test online", "reading glasses test online", "reading glasses test online free", "online test for reading glasses"]
    },
    {
      id: "color-vision-test",
      icon: Palette,
      title: "Color Vision Test Online",
      shortDescription: "Detect color blindness with Ishihara plates",
      description: "Professional Ishihara plate color blindness screening and advanced color vision test online. Detect protanopia, deuteranopia, and tritanopia color deficiencies with clinical accuracy. Free color vision test for employment and medical screening requirements.",
      features: ["Ishihara Test", "Color Deficiency", "Clinical Grade"],
      badge: "Clinical Grade",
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

  // State-specific DMV information with accurate requirements
  const stateDMVInfo = [
    {
      state: "Illinois",
      requirement: "20/70 or better (both eyes)",
      field: "140° horizontal",
      description: "Practice for IL Secretary of State vision screening. Illinois requires 20/70 visual acuity in both eyes. Daylight driving restriction if 20/41-20/70.",
      hashId: "illinois-dmv-vision-test",
      officialLink: "https://www.ilsos.gov/departments/drivers/"
    },
    {
      state: "Florida",
      requirement: "20/40 or better",
      field: "130° horizontal",
      description: "Prepare for FLHSMV vision requirements. Florida requires 20/40 visual acuity. If one eye is 20/200 or worse, other must be 20/40+.",
      hashId: "florida-dmv-vision-test",
      officialLink: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/"
    },
    {
      state: "California",
      requirement: "20/40 or better (both eyes)",
      field: "No specific field requirement",
      description: "Prepare for California DMV vision test. Requires 20/40 visual acuity in both eyes together. With one eye, 20/40 in that eye required.",
      hashId: "california-dmv-vision-test",
      officialLink: "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/vision-requirements/"
    },
    {
      state: "Texas",
      requirement: "20/40 or better",
      field: "No specific field requirement",
      description: "Prepare for Texas DPS vision screening. Requires 20/40 visual acuity with both eyes. Corrective lenses restriction if needed.",
      hashId: "texas-dmv-vision-test",
      officialLink: "https://www.dps.texas.gov/section/driver-license"
    },
    {
      state: "New York",
      requirement: "20/70 or better",
      field: "140° horizontal",
      description: "Practice for NY DMV vision test. New York requires 20/70 visual acuity in either or both eyes. Cannot be less than 20/100 through carrier lens.",
      hashId: "ny-dmv-vision-test",
      officialLink: "https://dmv.ny.gov/driver-license/vision-requirements"
    },
    {
      state: "North Carolina",
      requirement: "20/40 or better",
      field: "60° temporal in each eye",
      description: "Prepare for NC DMV vision screening. Requires 20/40 in each eye or both together. Restricted license possible with 20/70.",
      hashId: "nc-dmv-vision-test",
      officialLink: "https://www.ncdot.gov/dmv/license-id/"
    },
    {
      state: "South Carolina",
      requirement: "20/120 or better",
      field: "120° horizontal, 80° vertical",
      description: "Prepare for SCDMV vision screening. South Carolina has lenient 20/120 acuity requirement in better functioning eye.",
      hashId: "sc-dmv-vision-test",
      officialLink: "https://www.scdmvonline.com/"
    },
    {
      state: "Minnesota",
      requirement: "20/40 or better",
      field: "105° horizontal",
      description: "Practice for MN DVS vision test. Minnesota requires 20/40 in better eye. Restricted license possible with 20/70.",
      hashId: "mn-dmv-vision-test",
      officialLink: "https://dps.mn.gov/divisions/dvs/Pages/default.aspx"
    }
  ];

  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section id="vision-tests" className="py-20 bg-background">
      <div ref={sectionRef} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-4">
            Free Online Vision Tests - Clinically Validated Eye Screening
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional-grade vision screening from home — fast, free, and calibrated to clinical standards.
          </p>
          {/* SEO-only content */}
          <span className="sr-only">
            Our free online vision test suite includes 20/20 visual acuity testing, color blindness screening, 
            DMV vision test preparation (Illinois, Florida, California, Texas, NY, NC, SC, MN), prescription assessment, and peripheral vision evaluation. 
            Results are for screening purposes and should be verified by an eye care professional.
            Take a free eye test online from home using our calibrated digital assessment tools.
            Professional-grade online vision screening using standardized testing protocols.
          </span>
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
                  {/* SEO-only full description */}
                  <span className="sr-only">{test.description}</span>
                  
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
                    <a href={`#${test.id}`}>Start Test →</a>
                  </Button>

                  {/* Hidden keywords for SEO */}
                  <span className="sr-only">{test.keywords?.join(', ')}</span>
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
          <span className="sr-only">
            Practice your DMV eye test online free before your official screening. 
            Each state has different visual acuity requirements for driver's license vision tests.
          </span>
          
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
                {/* SEO-only description */}
                <span className="sr-only">{state.description}</span>
                <div className="flex items-center justify-between">
                  <a
                    href={`#${state.hashId}`}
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
          <span className="sr-only">
            Additional online vision screening tests for comprehensive eye health evaluation including 
            binocular vision test online, contrast sensitivity, and astigmatism detection.
          </span>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="#2020-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-acuity/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-acuity/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-test-acuity" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Binocular Vision</h4>
              <p className="text-xs text-muted-foreground mt-1">Eye coordination & depth</p>
            </a>
            
            <a href="#2020-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-peripheral/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-peripheral/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-test-peripheral" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Contrast Sensitivity</h4>
              <p className="text-xs text-muted-foreground mt-1">Low contrast vision test</p>
            </a>
            
            <a href="#prescription-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-prescription/40 hover:shadow-card transition-all group">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-test-prescription/10 flex items-center justify-center">
                <Eye className="w-6 h-6 text-test-prescription" />
              </div>
              <h4 className="font-semibold text-sm text-medical-dark">Astigmatism Test</h4>
              <p className="text-xs text-muted-foreground mt-1">Screen for astigmatism</p>
            </a>
            
            <a href="#2020-vision-test" className="text-center p-5 bg-background rounded-xl border border-border hover:border-test-near/40 hover:shadow-card transition-all group">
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
          <VisionTestModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            testType={selectedTest}
          />
        )}
      </div>
    </section>
  );
};

export default VisionTestsSection;
