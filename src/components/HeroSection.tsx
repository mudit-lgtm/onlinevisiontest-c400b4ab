import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eye, Shield, Clock, Award, CheckCircle, ArrowRight } from "lucide-react";
import { useState, useEffect, useCallback, lazy, Suspense } from "react";
const VisionTestModal = lazy(() => import("./VisionTestModal"));

const heroSlides = [
  {
    gradient: "from-test-dmv via-test-dmv/80 to-warning-amber/60",
    tagline: "Pass Your DMV Vision Test",
    subtitle: "Practice state-specific DMV eye tests from home",
    cta: "Start DMV Practice",
    href: "/dmv-vision-test",
  },
  {
    gradient: "from-primary via-test-acuity to-test-near",
    tagline: "Check Your 20/20 Vision",
    subtitle: "Free Snellen chart screening",
    cta: "Test Your Vision",
    href: "/2020-vision-test",
  },
  {
    gradient: "from-test-peripheral via-test-peripheral/80 to-trust-green/60",
    tagline: "Check Your Side Vision",
    subtitle: "Detect blind spots with peripheral vision testing",
    cta: "Start Screening",
    href: "/peripheral-vision-test",
  },
  {
    gradient: "from-test-prescription via-test-prescription/80 to-test-color/60",
    tagline: "Get Your Prescription Estimate",
    subtitle: "Estimate glasses prescription without a prior Rx",
    cta: "Estimate Prescription",
    href: "/prescription-vision-test",
  },
];

const HeroSection = () => {
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleCloseModal = () => {
    setSelectedTest(null);
    setIsModalOpen(false);
  };

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="home" className="relative min-h-[80vh] sm:min-h-[90vh] flex items-center overflow-hidden">
      {/* Sliding gradient backgrounds */}
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-opacity duration-1000 ${
            idx === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 text-white">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
                <span className="w-2 h-2 bg-trust-green rounded-full animate-pulse" />
                Free • No Registration Required
              </div>

              {/* Slide tagline */}
              <div className="min-h-[4rem] sm:min-h-[5rem]">
                {heroSlides.map((slide, idx) => (
                  <h2
                    key={idx}
                    className={`text-xl sm:text-2xl md:text-3xl font-bold text-white/90 transition-all duration-700 absolute ${
                      idx === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                  >
                    {slide.tagline}
                  </h2>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Free Online Vision Test & DMV Eye Exam Practice
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-xl">
                Free vision screening with instant results.
                Free eye test online for glasses prescription assessment and 20/20 visual acuity screening.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-3 text-sm">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Shield className="w-4 h-4 text-trust-green" />
                <span>Free Screening Tool</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock className="w-4 h-4 text-warning-amber" />
                <span>5 Min Test</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Award className="w-4 h-4 text-test-dmv" />
                <span>No Signup</span>
              </div>
            </div>

            {/* CTA Buttons - dynamic per slide */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-white text-medical-dark hover:bg-white/90 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                asChild
              >
                <a href={heroSlides[currentSlide].href}>
                  {heroSlides[currentSlide].cta}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/50 text-black hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 font-semibold"
                onClick={() => document.getElementById('vision-tests')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore All Tests
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {[
                { val: "0", label: "Signup Needed" },
                { val: "100%", label: "Free" },
                { val: "5 Min", label: "Quick Results" },
              ].map((s, i) => (
                <div key={i} className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4">
                  <div className="text-xl sm:text-2xl font-bold">{s.val}</div>
                  <div className="text-xs sm:text-sm text-white/70">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="flex gap-1 justify-center sm:justify-start -ml-1.5">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className="p-1.5"
                  aria-label={`Go to slide ${idx + 1}`}
                >
                  <span
                    className={`block w-3 h-3 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? "bg-white scale-125" : "bg-white/40 hover:bg-white/60"
                    }`}
                  />
                </button>
              ))}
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
                  <a href="/2020-vision-test">Begin Your Free Test Now</a>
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

export default HeroSection;
