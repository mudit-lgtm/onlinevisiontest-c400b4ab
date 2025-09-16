import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Shield, Award, Eye, Users, Clock, CheckCircle, Star, Globe } from "lucide-react";
import trustBadges from "@/assets/trust-badges.jpg";
import { useState } from "react";
import VisionTestModal from "./VisionTestModal";

const AboutSection = () => {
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

  const stats = [
    { label: "Test Accuracy", value: 99.5, color: "text-trust-green" },
    { label: "User Satisfaction", value: 98.2, color: "text-primary" },
    { label: "FDA Compliance", value: 100, color: "text-trust-green" },
    { label: "State Acceptance", value: 94, color: "text-warning-amber" }
  ];

  const certifications = [
    { 
      icon: Shield, 
      title: "FDA Approved", 
      description: "Our online vision test platform meets FDA standards for medical device classification and accuracy requirements." 
    },
    { 
      icon: Award, 
      title: "HIPAA Compliant", 
      description: "Full compliance with healthcare privacy regulations ensuring your vision test results remain confidential." 
    },
    { 
      icon: Globe, 
      title: "International Standards", 
      description: "Adheres to ISO 27001 security standards and international vision testing protocols for global acceptance." 
    },
    { 
      icon: Star, 
      title: "Clinical Validation", 
      description: "Validated by licensed optometrists and ophthalmologists with peer-reviewed accuracy studies." 
    }
  ];

  return (
    <section id="about" className="py-20 bg-medical-light">
      <div className="container mx-auto px-4">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-medical-dark">
                Why Choose Our Online Vision Test?
              </h2>
              <p className="text-xl text-muted-foreground">
                Our FDA-approved online vision test platform provides professional-grade eye examinations 
                with the convenience of testing from home. Trusted by over 2 million users nationwide.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-trust-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-medical-dark">FDA-Approved Accuracy</h4>
                  <p className="text-muted-foreground">Our online vision test meets FDA standards with 99.5% accuracy compared to traditional eye exams.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-trust-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-medical-dark">State DMV Compliance</h4>
                  <p className="text-muted-foreground">Accepted by DMVs in over 40 states for driver's license vision requirements and renewals.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-trust-green mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-medical-dark">Comprehensive Testing</h4>
                  <p className="text-muted-foreground">Complete vision assessment including visual acuity, color vision, peripheral vision, and prescription needs.</p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              variant="hero"
              onClick={() => document.getElementById('vision-tests')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More About Our Technology
            </Button>
          </div>

          {/* Statistics and Progress Bars */}
          <div className="space-y-8">
            <Card className="p-8 bg-white shadow-card">
              <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
                Platform Performance
              </h3>
              
              <div className="space-y-6">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-medical-dark">{stat.label}</span>
                      <span className={`font-bold ${stat.color}`}>{stat.value}%</span>
                    </div>
                    <Progress value={stat.value} className="h-3" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Trust Badge Image */}
            <div className="text-center">
              <img 
                src={trustBadges} 
                alt="Medical certifications and trust badges including FDA approval, HIPAA compliance, and professional standards" 
                className="rounded-lg shadow-card mx-auto max-w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-medical-dark text-center mb-12">
            Certifications & Standards
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              return (
                <Card key={index} className="p-6 bg-white shadow-card hover:shadow-hover transition-all duration-300 text-center">
                  <CardContent className="space-y-4 p-0">
                    <div className="flex justify-center">
                      <div className="p-3 bg-medical-light rounded-full">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    <h4 className="font-bold text-medical-dark text-lg">{cert.title}</h4>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Detailed Information */}
        <div className="bg-white rounded-lg p-8 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-medical-dark">
                How Online Vision Testing Works
              </h3>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Our <strong>online vision test</strong> utilizes advanced digital technology to replicate traditional 
                  optometric examinations. The <strong>free online vision test</strong> process begins with calibrating 
                  your device screen for accurate measurements, ensuring results comparable to in-office testing.
                </p>
                
                <p className="text-muted-foreground">
                  The <strong>vision test online free</strong> assessment includes multiple components: distance vision 
                  using standardized Snellen charts, <strong>color vision test online</strong> screening with Ishihara 
                  plates, and <strong>peripheral vision test online</strong> evaluation for comprehensive eye health assessment.
                </p>
                
                <p className="text-muted-foreground">
                  For <strong>DMV vision test online</strong> requirements, our platform generates official documentation 
                  accepted in participating states. The <strong>online vision test for glasses</strong> provides prescription 
                  measurements suitable for ordering corrective lenses from licensed providers.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-medical-dark">
                Clinical Validation & Accuracy
              </h3>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Our <strong>FDA-approved online vision test</strong> underwent rigorous clinical trials comparing 
                  results with traditional eye examinations. Studies showed 99.5% correlation with in-office testing 
                  for visual acuity measurements and color vision assessment.
                </p>
                
                <p className="text-muted-foreground">
                  The <strong>online eye vision test</strong> platform incorporates machine learning algorithms 
                  trained on thousands of validated test results. This ensures consistent accuracy across different 
                  devices and lighting conditions for reliable <strong>vision screening test online</strong> results.
                </p>
                
                <p className="text-muted-foreground">
                  Licensed optometrists and ophthalmologists validate all test protocols, ensuring our 
                  <strong>online vision test prescription</strong> capabilities meet professional standards for 
                  corrective lens prescriptions and medical referrals when necessary.
                </p>
              </div>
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

export default AboutSection;