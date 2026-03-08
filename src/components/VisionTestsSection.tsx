import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Palette, Target, Car, Glasses, Monitor, Users, Clock, MapPin, CheckCircle, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import VisionTestModal from "./VisionTestModal";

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
      description: "Practice DMV eye test online free to prepare for your driver's license vision screening. Simulate the DMV eye test machine experience at home. Illinois DMV vision test online free (20/70), Florida DMV eye test (20/40), California, Texas, NY, NC, and SC DMV vision test practice. CDL vision test preparation included.",
      features: ["Practice DMV Eye Test Machine", "State Requirements Guide", "CDL Vision Test Prep", "Instant Results & Feedback"],
      badge: "Most Popular",
      badgeColor: "bg-primary",
      keywords: ["dmv eye test online free", "illinois dmv vision test online free", "free dmv eye test online", "dmv vision test online", "online vision test for dmv", "dmv eye test practice", "cdl vision test"]
    },
    {
      id: "2020-vision-test",
      icon: Eye,
      title: "20/20 Vision Test Online",
      description: "Free online Snellen chart visual acuity test to determine if you have perfect 20/20 vision. Our clinically-validated online vision test uses standardized testing protocols for accurate screening results. Test your eyesight online free with our calibrated digital display system.",
      features: ["Snellen Chart Testing", "Distance Vision Check", "Visual Acuity Measurement", "Instant Results"],
      badge: "Free Screening",
      badgeColor: "bg-secondary",
      keywords: ["20/20 vision test online", "free vision test online", "visual acuity test online", "online eye test free", "test 20 20 vision online"]
    },
    {
      id: "peripheral-vision-test",
      icon: Target,
      title: "Peripheral Vision Test",
      description: "Free online visual field test for glaucoma screening and comprehensive peripheral vision assessment. Advanced visual field testing to detect blind spots and screen for potential glaucoma risk factors. Essential for early detection of vision field loss and neurological conditions.",
      features: ["Glaucoma Test Online Free", "Visual Field Analysis", "Blind Spot Detection", "Comprehensive Field Mapping"],
      badge: "Glaucoma Screening",
      badgeColor: "bg-secondary",
      keywords: ["peripheral vision test online", "visual field test online free", "free online visual field test for glaucoma", "glaucoma test online free", "field of vision test online"]
    },
    {
      id: "prescription-vision-test",
      icon: Glasses,
      title: "Prescription Vision Test",
      description: "Free online eye exam for glasses prescription estimation without previous prescription required. Get preliminary measurements for nearsightedness, farsightedness, and astigmatism. Online vision screening for glasses and contact lens assessment - results should be verified by an eye care professional.",
      features: ["No Previous Prescription Needed", "Glasses & Contact Lens Estimate", "Astigmatism Detection", "Progressive Lens Support"],
      badge: "Professional",
      badgeColor: "bg-secondary",
      keywords: ["free online eye exam for glasses", "online vision test prescription", "online eye exam without previous prescription", "prescription vision test online", "free online contact lens exam"]
    },
    {
      id: "near-vision-test",
      icon: Monitor,
      title: "Near Vision Test Online",
      description: "Free reading glasses test online using Jaeger chart methodology for presbyopia screening. Estimate your reading glasses prescription strength with our near vision assessment. Perfect for adults 40+ experiencing difficulty reading or close-up vision problems.",
      features: ["Reading Vision Check", "Presbyopia Screening", "Close-up Acuity", "Reading Glasses Guide"],
      badge: "Age 40+",
      badgeColor: "bg-secondary",
      keywords: ["near vision test online", "reading glasses test online", "reading glasses test online free", "online test for reading glasses"]
    },
    {
      id: "color-vision-test",
      icon: Palette,
      title: "Color Vision Test Online",
      description: "Professional Ishihara plate color blindness screening and advanced color vision test online. Detect protanopia, deuteranopia, and tritanopia color deficiencies with clinical accuracy. Free color vision test for employment and medical screening requirements.",
      features: ["Ishihara Test", "Farnsworth D-15 Test", "Color Deficiency Detection", "Professional Results"],
      badge: "Clinical Grade",
      badgeColor: "bg-secondary",
      keywords: ["color vision test online", "color blindness test", "ishihara test online", "color deficiency screening"]
    }
  ];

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

  return (
    <section id="vision-tests" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header with SEO-optimized content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            Free Online Vision Tests - Clinically Validated Eye Screening
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            Professional-grade <strong>online vision screening</strong> using standardized testing protocols. 
            Take a <strong>free eye test online</strong> from home using our calibrated digital assessment tools.
          </p>
          <p className="text-muted-foreground">
            Our <strong>free online vision test</strong> suite includes 20/20 visual acuity testing, color blindness screening, 
            DMV vision test preparation (Illinois, Florida, California, Texas, NY, NC, SC, MN), prescription assessment, and peripheral vision evaluation. 
            <em> Results are for screening purposes and should be verified by an eye care professional.</em>
          </p>
        </div>

        {/* Vision Tests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {visionTests.map((test, index) => {
            const IconComponent = test.icon;
            return (
              <Card 
                key={index} 
                id={test.id}
                className="bg-gradient-card border-border shadow-card hover:shadow-hover transition-all duration-300 h-full scroll-mt-24"
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-medical-light rounded-lg">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <Badge 
                      className={`${test.badgeColor || 'bg-secondary'} text-xs`}
                    >
                      {test.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-medical-dark">
                    {test.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">
                    {test.description}
                  </p>
                  
                  <div className="space-y-2">
                    {test.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-medical-dark">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full" 
                    variant="hero"
                    onClick={() => handleTestClick(test.title)}
                  >
                    Start This Test
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* State DMV Section with accurate requirements and official links */}
        <div className="bg-gradient-card rounded-lg p-8 mb-16 border border-border">
          <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
            State-Specific DMV Vision Test Practice
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Practice your <strong>DMV eye test online free</strong> before your official screening. 
            Each state has different visual acuity requirements - see official state requirements below.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stateDMVInfo.slice(0, 4).map((state, idx) => (
              <div 
                key={idx}
                className="bg-background p-6 rounded-lg border border-border hover:border-primary hover:shadow-card transition-all duration-300"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h4 className="font-semibold text-medical-dark">{state.state} DMV Vision Test</h4>
                </div>
                <div className="space-y-2 mb-3">
                  <p className="text-xs text-primary font-medium">Requirement: {state.requirement}</p>
                  <p className="text-xs text-muted-foreground">Field: {state.field}</p>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{state.description}</p>
                <div className="space-y-2">
                  <button
                    onClick={() => handleTestClick('DMV Vision Test Online')}
                    className="flex items-center space-x-1 text-primary text-sm font-medium hover:underline"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Practice Test</span>
                  </button>
                  <a 
                    href={state.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-muted-foreground text-xs hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Official {state.state} DMV</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stateDMVInfo.slice(4).map((state, idx) => (
              <div 
                key={idx}
                className="bg-background p-6 rounded-lg border border-border hover:border-primary hover:shadow-card transition-all duration-300"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h4 className="font-semibold text-medical-dark">{state.state} DMV Vision Test</h4>
                </div>
                <div className="space-y-2 mb-3">
                  <p className="text-xs text-primary font-medium">Requirement: {state.requirement}</p>
                  <p className="text-xs text-muted-foreground">Field: {state.field}</p>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{state.description}</p>
                <div className="space-y-2">
                  <button
                    onClick={() => handleTestClick('DMV Vision Test Online')}
                    className="flex items-center space-x-1 text-primary text-sm font-medium hover:underline"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Practice Test</span>
                  </button>
                  <a 
                    href={state.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-muted-foreground text-xs hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Official {state.state} DMV</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            <strong>Note:</strong> Our online test is for practice and preparation only. Official DMV vision tests must be taken at authorized DMV locations.
          </p>
        </div>

        {/* Additional Test Types */}
        <div className="bg-medical-light rounded-lg p-8">
          <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
            Specialized Vision Assessments
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Additional <strong>online vision screening</strong> tests for comprehensive eye health evaluation including 
            <strong> binocular vision test online</strong>, contrast sensitivity, and astigmatism detection.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div 
              className="text-center space-y-2 p-4 bg-background rounded-lg cursor-pointer hover:shadow-card transition-all"
              onClick={() => handleTestClick('20/20 Vision Test Online')}
            >
              <Users className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Binocular Vision Test</h4>
              <p className="text-sm text-muted-foreground">Assess eye coordination, depth perception, and double vision online</p>
            </div>
            
            <div 
              className="text-center space-y-2 p-4 bg-background rounded-lg cursor-pointer hover:shadow-card transition-all"
              onClick={() => handleTestClick('20/20 Vision Test Online')}
            >
              <Target className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Contrast Sensitivity Test</h4>
              <p className="text-sm text-muted-foreground">Free VCS test online - evaluate low contrast vision ability</p>
            </div>
            
            <div 
              className="text-center space-y-2 p-4 bg-background rounded-lg cursor-pointer hover:shadow-card transition-all"
              onClick={() => handleTestClick('Prescription Vision Test')}
            >
              <Eye className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Astigmatism Test</h4>
              <p className="text-sm text-muted-foreground">Screen for astigmatism with online visual assessment</p>
            </div>
            
            <div 
              className="text-center space-y-2 p-4 bg-background rounded-lg cursor-pointer hover:shadow-card transition-all"
              onClick={() => handleTestClick('20/20 Vision Test Online')}
            >
              <Clock className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Complete Vision Screening</h4>
              <p className="text-sm text-muted-foreground">Comprehensive online vision test covering all assessments</p>
            </div>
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
