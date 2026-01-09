import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eye, Shield, Clock, Award, CheckCircle } from "lucide-react";
import { useState } from "react";
import heroImage from "@/assets/hero-vision-test.jpg";
import VisionTestModal from "./VisionTestModal";

const HeroSection = () => {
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
  return (
    <section id="home" className="relative bg-gradient-hero text-primary-foreground py-20 overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Free Online Vision Test & DMV Eye Exam Practice
              </h1>
              <p className="text-xl md:text-2xl text-blue-100">
                Illinois DMV vision test online free, FL, NY & SC DMV eye test practice. 
                Clinically-validated vision screening with instant results. 
                Free eye test online for glasses prescription assessment and 20/20 visual acuity screening.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                <Shield className="w-4 h-4 text-trust-green" />
                <span>Clinically Validated</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                <Clock className="w-4 h-4 text-warning-amber" />
                <span>5 Min Test</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                <Award className="w-4 h-4 text-trust-green" />
                <span>HIPAA Compliant</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                variant="hero" 
                className="text-lg px-8 py-4"
                onClick={() => handleTestClick('20/20 Vision Test Online')}
              >
                Start Free Vision Test
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4"
                onClick={() => document.getElementById('vision-tests')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">2M+</div>
                <div className="text-sm text-blue-100">Tests Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold">Free</div>
                <div className="text-sm text-blue-100">No Cost Testing</div>
              </div>
              <div>
                <div className="text-2xl font-bold">5 Min</div>
                <div className="text-sm text-blue-100">Quick Results</div>
              </div>
            </div>
          </div>

          {/* Right Content - Quick Test Preview */}
          <div className="lg:pl-8">
            <Card className="bg-white/95 backdrop-blur-sm p-8 shadow-hover border-0">
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <Eye className="w-16 h-16 text-primary" />
                </div>
                
                <h3 className="text-2xl font-bold text-medical-dark">Quick Vision Assessment</h3>
                
                <div className="space-y-4 text-left">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-trust-green" />
                    <span className="text-medical-dark">20/20 Vision Test</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-trust-green" />
                    <span className="text-medical-dark">Color Vision Screening</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-trust-green" />
                    <span className="text-medical-dark">Peripheral Vision Check</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-trust-green" />
                    <span className="text-medical-dark">DMV Test Preparation</span>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  variant="hero"
                  onClick={() => handleTestClick('20/20 Vision Test Online')}
                >
                  Begin Your Free Test Now
                </Button>

                <p className="text-xs text-muted-foreground">
                  No registration required • Results in 5 minutes • For screening purposes
                </p>
              </div>
            </Card>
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

export default HeroSection;
