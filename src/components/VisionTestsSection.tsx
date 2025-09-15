import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Palette, Target, Car, Glasses, Monitor, Users, Clock } from "lucide-react";
import { useState } from "react";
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
  const visionTests = [
    {
      icon: Eye,
      title: "20/20 Vision Test Online",
      description: "Comprehensive visual acuity test to determine if you have perfect 20/20 vision. Our FDA-approved online vision test uses standardized Snellen charts for accurate results.",
      features: ["Snellen Chart Testing", "Distance Vision Check", "Visual Acuity Measurement", "DMV Approved Results"],
      badge: "Most Popular",
      badgeColor: "bg-primary"
    },
    {
      icon: Palette,
      title: "Color Vision Test Online",
      description: "Professional color blindness screening using Ishihara plates and advanced color vision tests. Detect protanopia, deuteranopia, and tritanopia with clinical accuracy.",
      features: ["Ishihara Test", "Farnsworth D-15 Test", "Color Deficiency Detection", "Professional Certification"],
      badge: "FDA Approved"
    },
    {
      icon: Target,
      title: "Peripheral Vision Test",
      description: "Advanced visual field testing to assess peripheral vision and detect potential eye conditions. Essential for comprehensive eye health screening.",
      features: ["Visual Field Analysis", "Glaucoma Screening", "Blind Spot Detection", "Comprehensive Mapping"],
      badge: "Medical Grade"
    },
    {
      icon: Car,
      title: "DMV Vision Test Online",
      description: "Official DMV-compliant vision testing for driver's license renewal. Accepted in over 40 states including New York, Illinois, Florida, and South Carolina.",
      features: ["State DMV Compliance", "Official Documentation", "Instant Results", "Printable Certificate"],
      badge: "State Approved"
    },
    {
      icon: Glasses,
      title: "Prescription Vision Test",
      description: "Determine your glasses prescription with our advanced online refraction test. Get accurate measurements for nearsightedness, farsightedness, and astigmatism.",
      features: ["Refraction Testing", "Prescription Calculation", "Contact Lens Fitting", "Progressive Lens Support"],
      badge: "Professional"
    },
    {
      icon: Monitor,
      title: "Near Vision Test Online",
      description: "Specialized testing for reading vision and near vision acuity. Perfect for assessing presbyopia and determining reading glasses prescription needs.",
      features: ["Reading Vision Check", "Presbyopia Screening", "Close-up Acuity", "Reading Glasses Rx"],
      badge: "Age 40+"
    }
  ];

  return (
    <section id="vision-tests" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            Comprehensive Online Vision Tests
          </h2>
          <p className="text-xl text-muted-foreground">
            Professional-grade vision testing with FDA approval and state compliance. 
            Choose from our comprehensive suite of online vision tests, each designed 
            for specific vision assessment needs.
          </p>
        </div>

        {/* Vision Tests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {visionTests.map((test, index) => {
            const IconComponent = test.icon;
            return (
              <Card key={index} className="bg-gradient-card border-border shadow-card hover:shadow-hover transition-all duration-300 h-full">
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

        {/* Additional Test Types */}
        <div className="bg-medical-light rounded-lg p-8">
          <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
            Specialized Vision Assessments
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <Users className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Binocular Vision Test</h4>
              <p className="text-sm text-muted-foreground">Assess eye coordination and depth perception</p>
            </div>
            
            <div className="text-center space-y-2">
              <Target className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Contrast Sensitivity</h4>
              <p className="text-sm text-muted-foreground">Evaluate ability to see in low contrast conditions</p>
            </div>
            
            <div className="text-center space-y-2">
              <Eye className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Astigmatism Test</h4>
              <p className="text-sm text-muted-foreground">Detect and measure astigmatism accurately</p>
            </div>
            
            <div className="text-center space-y-2">
              <Clock className="w-8 h-8 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Vision Screening</h4>
              <p className="text-sm text-muted-foreground">Comprehensive eye health assessment</p>
            </div>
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