import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eye, Shield, Clock, Award, CheckCircle, ArrowRight } from "lucide-react";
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
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-test-acuity to-test-prescription" />
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat mix-blend-overlay"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-test-dmv/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-test-color/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 text-primary-foreground">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
                <span className="w-2 h-2 bg-trust-green rounded-full animate-pulse" />
                Free • No Registration Required
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Free Online Vision Test & DMV Eye Exam Practice
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-xl">
                Clinically-validated vision screening with instant results. 
                Free eye test online for glasses prescription assessment and 20/20 visual acuity screening.
              </p>
              <span className="sr-only">
                Illinois DMV vision test online free, FL, NY & SC DMV eye test practice.
              </span>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-3 text-sm">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Shield className="w-4 h-4 text-trust-green" />
                <span>Clinically Validated</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="w-4 h-4 text-warning-amber" />
                <span>5 Min Test</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Award className="w-4 h-4 text-test-dmv" />
                <span>HIPAA Compliant</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                asChild
              >
                <a href="#2020-vision-test">
                  Start Free Vision Test
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/50 text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6"
                onClick={() => document.getElementById('vision-tests')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore All Tests
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4">
                <div className="text-xl sm:text-2xl font-bold">2M+</div>
                <div className="text-xs sm:text-sm text-blue-100">Tests Done</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4">
                <div className="text-xl sm:text-2xl font-bold">100%</div>
                <div className="text-xs sm:text-sm text-blue-100">Free</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4">
                <div className="text-xl sm:text-2xl font-bold">5 Min</div>
                <div className="text-xs sm:text-sm text-blue-100">Quick Results</div>
              </div>
            </div>
          </div>

          {/* Right Content - Quick Test Preview */}
          <div className="lg:pl-4">
            <Card className="bg-white/95 backdrop-blur-md p-6 sm:p-8 border-0 shadow-2xl rounded-2xl">
              <div className="text-center space-y-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary to-test-prescription flex items-center justify-center">
                  <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold text-medical-dark">Quick Vision Assessment</h3>
                
                <div className="space-y-3 text-left">
                  {[
                    { label: "20/20 Vision Test", color: "text-test-acuity bg-test-acuity/10" },
                    { label: "Color Vision Screening", color: "text-test-color bg-test-color/10" },
                    { label: "Peripheral Vision Check", color: "text-test-peripheral bg-test-peripheral/10" },
                    { label: "DMV Test Preparation", color: "text-test-dmv bg-test-dmv/10" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center`}>
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <span className="text-medical-dark font-medium text-sm sm:text-base">{item.label}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-primary to-test-prescription text-white py-5 text-base font-bold hover:opacity-90"
                  asChild
                >
                  <a href="#2020-vision-test">Begin Your Free Test Now</a>
                </Button>

                <p className="text-xs text-muted-foreground">
                  No registration required • Results in 5 minutes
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
