import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Shield, Award, Eye, CheckCircle, Star, Globe } from "lucide-react";
import trustBadges from "@/assets/trust-badges.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const stats = [
    { label: "Test Accuracy", value: 99.5, color: "text-trust-green" },
    { label: "User Satisfaction", value: 98.2, color: "text-test-prescription" },
    { label: "Clinical Compliance", value: 100, color: "text-test-peripheral" },
    { label: "State Acceptance", value: 94, color: "text-test-dmv" }
  ];

  const certifications = [
    { icon: Shield, title: "FDA Approved", description: "Meets FDA standards for medical device classification and accuracy.", color: "test-peripheral" },
    { icon: Award, title: "HIPAA Compliant", description: "Full compliance with healthcare privacy regulations.", color: "test-prescription" },
    { icon: Globe, title: "International Standards", description: "Adheres to ISO 27001 security and international testing protocols.", color: "test-acuity" },
    { icon: Star, title: "Clinical Validation", description: "Validated by licensed optometrists and ophthalmologists.", color: "test-dmv" },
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
                Professional-grade eye examinations with the convenience of testing from home. Trusted by over 2 million users nationwide.
              </p>
              <span className="sr-only">
                Our FDA-approved online vision test platform provides professional-grade eye examinations.
              </span>
            </div>

            <div className="space-y-4">
              {[
                { title: "FDA-Approved Accuracy", desc: "99.5% accuracy compared to traditional eye exams.", color: "test-peripheral" },
                { title: "State DMV Compliance", desc: "Accepted by DMVs in over 40 states for driver's license vision requirements.", color: "test-dmv" },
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
              <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">Platform Performance</h3>
              <div className="space-y-5">
                {stats.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm text-medical-dark">{stat.label}</span>
                      <span className={`font-bold text-sm ${stat.color}`}>{stat.value}%</span>
                    </div>
                    <Progress value={stat.value} className="h-2.5" />
                  </div>
                ))}
              </div>
            </Card>

            <div className="text-center">
              <img 
                src={trustBadges} 
                alt="Medical certifications and trust badges including FDA approval, HIPAA compliance" 
                className="rounded-xl shadow-card mx-auto max-w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-medical-dark text-center mb-10">
            Certifications & Standards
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
                Our platform utilizes advanced digital technology to replicate traditional optometric examinations 
                from the comfort of your home, with calibrated screens for accurate measurements.
              </p>
              <span className="sr-only">
                Our online vision test utilizes advanced digital technology to replicate traditional 
                optometric examinations. The free online vision test process begins with calibrating 
                your device screen for accurate measurements. The vision test online free assessment includes 
                distance vision using standardized Snellen charts, color vision test online screening with Ishihara 
                plates, and peripheral vision test online evaluation. For DMV vision test online requirements, 
                our platform generates official documentation. The online vision test for glasses provides 
                prescription measurements suitable for ordering corrective lenses.
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-medical-dark mb-4">Clinical Validation & Accuracy</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Rigorous clinical trials showed 99.5% correlation with in-office testing. Machine learning algorithms 
                ensure consistent accuracy across different devices and lighting conditions.
              </p>
              <span className="sr-only">
                Our FDA-approved online vision test underwent rigorous clinical trials comparing results with 
                traditional eye examinations. Studies showed 99.5% correlation with in-office testing for visual 
                acuity measurements and color vision assessment. The online eye vision test platform incorporates 
                machine learning algorithms trained on thousands of validated test results. Licensed optometrists 
                and ophthalmologists validate all test protocols, ensuring our online vision test prescription 
                capabilities meet professional standards.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
