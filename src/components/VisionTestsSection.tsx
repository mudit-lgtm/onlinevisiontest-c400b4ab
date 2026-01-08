import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Palette, Target, Car, Glasses, Monitor, Users, Clock, MapPin, CheckCircle } from "lucide-react";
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
        'ny-dmv-vision-test': 'DMV Vision Test Online',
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
      id: "2020-vision-test",
      icon: Eye,
      title: "20/20 Vision Test Online",
      description: "Free online Snellen chart visual acuity test to determine if you have perfect 20/20 vision. Our FDA-approved online vision test uses standardized testing protocols for accurate results. Test your eyesight online free with our calibrated digital display system.",
      features: ["Snellen Chart Testing", "Distance Vision Check", "Visual Acuity Measurement", "DMV Approved Results"],
      badge: "Most Popular",
      badgeColor: "bg-primary",
      keywords: ["20/20 vision test online", "free vision test online", "visual acuity test online", "online eye test free", "test 20 20 vision online"]
    },
    {
      id: "color-vision-test",
      icon: Palette,
      title: "Color Vision Test Online",
      description: "Professional Ishihara plate color blindness screening and advanced color vision test online. Detect protanopia, deuteranopia, and tritanopia color deficiencies with clinical accuracy. Free color vision test for employment and medical screening requirements.",
      features: ["Ishihara Test", "Farnsworth D-15 Test", "Color Deficiency Detection", "Professional Certification"],
      badge: "FDA Approved",
      badgeColor: "bg-secondary",
      keywords: ["color vision test online", "color blindness test", "ishihara test online", "color deficiency screening"]
    },
    {
      id: "peripheral-vision-test",
      icon: Target,
      title: "Peripheral Vision Test",
      description: "Advanced visual field testing online to assess peripheral vision and detect potential glaucoma. Free online visual field test for glaucoma screening and comprehensive blind spot detection. Essential for early detection of vision field loss and neurological conditions.",
      features: ["Visual Field Analysis", "Glaucoma Screening", "Blind Spot Detection", "Comprehensive Mapping"],
      badge: "Medical Grade",
      badgeColor: "bg-secondary",
      keywords: ["peripheral vision test online", "visual field test online free", "glaucoma test online free", "field of vision test online"]
    },
    {
      id: "dmv-vision-test",
      icon: Car,
      title: "DMV Vision Test Online",
      description: "Official DMV-compliant vision testing for driver's license renewal. Illinois DMV vision test online free, Florida DMV eye test, NY and SC DMV vision tests. Free DMV eye test online accepted in 40+ states with instant printable certificate for license renewal.",
      features: ["State DMV Compliance", "Official Documentation", "Instant Results", "Printable Certificate"],
      badge: "State Approved",
      badgeColor: "bg-secondary",
      keywords: ["dmv vision test online", "illinois dmv vision test online free", "dmv eye test online free", "florida dmv vision test", "online vision test for dmv"]
    },
    {
      id: "prescription-vision-test",
      icon: Glasses,
      title: "Prescription Vision Test",
      description: "Free online eye exam for glasses prescription with our advanced refraction test. Get accurate measurements for nearsightedness, farsightedness, and astigmatism. Online vision test prescription for glasses and contacts without previous prescription required.",
      features: ["Refraction Testing", "Prescription Calculation", "Contact Lens Fitting", "Progressive Lens Support"],
      badge: "Professional",
      badgeColor: "bg-secondary",
      keywords: ["online vision test prescription", "free online eye exam for glasses", "online eye exam without previous prescription", "prescription vision test online"]
    },
    {
      id: "near-vision-test",
      icon: Monitor,
      title: "Near Vision Test Online",
      description: "Free reading glasses test online using Jaeger chart methodology for presbyopia screening. Determine your reading glasses prescription strength with our near vision assessment. Perfect for adults 40+ experiencing difficulty reading or close-up vision problems.",
      features: ["Reading Vision Check", "Presbyopia Screening", "Close-up Acuity", "Reading Glasses Rx"],
      badge: "Age 40+",
      badgeColor: "bg-secondary",
      keywords: ["near vision test online", "reading glasses test online", "reading glasses test online free", "online test for reading glasses"]
    }
  ];

  // State-specific DMV information for SEO
  const stateDMVInfo = [
    {
      state: "Illinois",
      description: "Illinois DMV vision test online free with instant results. Meet IL Secretary of State vision requirements for driver's license renewal.",
      hashId: "illinois-dmv-vision-test"
    },
    {
      state: "Florida",
      description: "Florida DMV eye test online including Line 5 vision requirements. FLHSMV approved vision screening for license renewal.",
      hashId: "florida-dmv-vision-test"
    },
    {
      state: "New York",
      description: "NY DMV online vision test accepted for license renewal. Meet New York State DMV visual acuity requirements.",
      hashId: "ny-dmv-vision-test"
    },
    {
      state: "South Carolina",
      description: "Online vision test for DMV SC requirements. South Carolina SCDMV approved vision screening with official documentation.",
      hashId: "sc-dmv-vision-test"
    }
  ];

  return (
    <section id="vision-tests" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header with SEO-optimized content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            Free Online Vision Tests - FDA Approved Eye Exam
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            Professional-grade <strong>online vision testing</strong> with FDA approval and state DMV compliance. 
            Take a <strong>free eye test online</strong> from home using our calibrated digital assessment tools.
          </p>
          <p className="text-muted-foreground">
            Our <strong>free online vision test</strong> suite includes 20/20 visual acuity testing, color blindness screening, 
            DMV vision tests (Illinois, Florida, NY, SC), prescription assessment, and peripheral vision evaluation. 
            Trusted by millions for accurate <strong>online eye exams</strong>.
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

        {/* State DMV Section for targeted SEO */}
        <div className="bg-gradient-card rounded-lg p-8 mb-16 border border-border">
          <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
            State-Specific DMV Vision Tests Online
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Our <strong>DMV eye test online free</strong> is accepted in over 40 states for driver's license renewal. 
            Select your state for specific requirements and start your <strong>free dmv eye test online</strong>.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stateDMVInfo.map((state, idx) => (
              <a 
                key={idx}
                href={`#${state.hashId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleTestClick('DMV Vision Test Online');
                }}
                className="bg-background p-6 rounded-lg border border-border hover:border-primary hover:shadow-card transition-all duration-300 cursor-pointer block"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h4 className="font-semibold text-medical-dark">{state.state} DMV Vision Test</h4>
                </div>
                <p className="text-sm text-muted-foreground">{state.description}</p>
                <div className="flex items-center space-x-1 mt-3 text-primary text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  <span>Start Free Test</span>
                </div>
              </a>
            ))}
          </div>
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
              <p className="text-sm text-muted-foreground">Detect and measure astigmatism with online screening</p>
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
          <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
            Our online vision tests follow standards established by the <strong>American Academy of Ophthalmology</strong>, 
            <strong> National Eye Institute</strong>, and <strong>American Optometric Association</strong>. 
            Testing methodologies include Snellen Chart visual acuity, Ishihara color plates, and Jaeger near vision charts 
            as recommended by the <strong>World Health Organization</strong> vision screening guidelines.
          </p>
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
