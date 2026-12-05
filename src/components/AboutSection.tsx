import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Shield, Award, Eye, CheckCircle, Star, Globe } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const highlights = [
    "Free to use, no signup required",
    "Standard Snellen, Jaeger and Ishihara-style screening formats",
    "Practice pages for several state DMV vision tests",
    "Clear guidance on when to see an eye care professional",
  ];

  const certifications = [
    { icon: Shield, title: "Free to Use", description: "All tests are free, with no signup or payment required.", color: "test-peripheral" },
    { icon: Award, title: "Practice & Screening", description: "Designed for education and self-check. Not a medical device.", color: "test-prescription" },
    { icon: Globe, title: "Standard Methods", description: "Based on widely used Snellen, Jaeger and Ishihara-style formats.", color: "test-acuity" },
    { icon: Star, title: "See a Professional", description: "Always confirm results with a licensed eye care professional.", color: "test-dmv" },
  ];

  const colorMap: Record<string, { bg: string; text: string }> = {
    "test-peripheral": { bg: "bg-test-peripheral/10", text: "text-test-peripheral" },
    "test-prescription": { bg: "bg-test-prescription/10", text: "text-test-prescription" },
    "test-acuity": { bg: "bg-test-acuity/10", text: "text-test-acuity" },
    "test-dmv": { bg: "bg-test-dmv/10", text: "text-test-dmv" },
  };

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-16 sm:py-20 bg-gradient-to-b from-background to-medical-light">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="space-y-4">
              <span className="inline-block text-sm font-semibold text-test-prescription uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-medical-dark">
                Why Choose Our Online Vision Test?
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Free online vision screening tools you can use from home for practice and self-check. They are not a substitute for an eye exam.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { title: "Free Practice Tests", desc: "Practice common vision screening formats from home, with no signup.", color: "test-peripheral" },
                { title: "State DMV Practice", desc: "Practice pages for several states. The official DMV vision test must be taken in person.", color: "test-dmv" },
                { title: "Comprehensive Testing", desc: "Visual acuity, color vision, peripheral vision, and prescription needs.", color: "test-prescription" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-lg ${colorMap[item.color].bg} mt-0.5`}>
                    <CheckCircle className={`w-4 h-4 ${colorMap[item.color].text}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-medical-dark text-sm">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="bg-gradient-to-r from-test-prescription to-primary text-white hover:opacity-90"
              onClick={() => document.getElementById('vision-tests')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More About Our Technology
            </Button>
          </div>

          {/* Statistics Card */}
          <div className="space-y-6">
            <Card className="p-6 sm:p-8 shadow-card border-0 bg-white">
              <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">What This Tool Offers</h3>
              <div className="space-y-5">
                {highlights.map((text, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-trust-green mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-medical-dark">{text}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-medical-dark text-center mb-10">
            About This Tool
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              const colors = colorMap[cert.color];
              return (
                <Card key={index} className="p-5 sm:p-6 border-0 shadow-card hover:shadow-hover transition-all duration-300 text-center group">
                  <CardContent className="space-y-3 p-0">
                    <div className={`w-14 h-14 mx-auto rounded-2xl ${colors.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <h4 className="font-bold text-medical-dark text-sm sm:text-base">{cert.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{cert.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Detailed Information - SEO heavy, compact UI */}
        <div className="bg-white rounded-xl p-6 sm:p-8 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-medical-dark mb-4">How Online Vision Testing Works</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                You view standard screening charts on your own screen from a set distance and report what you can see. The result is an estimate for practice and self-check, and it depends on your screen and lighting.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-medical-dark mb-4">About Accuracy</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Results depend on your screen size, brightness, lighting and viewing distance. Online screening cannot replace an eye exam, so please confirm any concern with a licensed eye care professional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
