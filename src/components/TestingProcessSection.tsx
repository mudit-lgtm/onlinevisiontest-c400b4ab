import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Monitor, 
  Settings, 
  Eye, 
  FileText, 
  Download, 
  Shield,
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const TestingProcessSection = () => {
  const processSteps = [
    {
      step: 1,
      icon: Monitor,
      title: "Device Setup & Calibration",
      description: "Begin your online vision test by calibrating your screen for accurate measurements. Our system adjusts for different devices and screen sizes.",
      details: [
        "Screen size calibration using standard objects",
        "Display brightness and contrast optimization", 
        "Distance measurement verification (typically 20 feet equivalent)",
        "Browser compatibility check for optimal performance"
      ],
      duration: "1-2 minutes"
    },
    {
      step: 2,
      icon: Settings,
      title: "Visual Acuity Assessment",
      description: "Take the core 20/20 vision test using standardized Snellen charts with letters of decreasing size to measure visual sharpness.",
      details: [
        "Standardized Snellen chart presentation",
        "Progressive letter size reduction testing",
        "Both eyes tested individually and together", 
        "Real-time accuracy tracking and validation"
      ],
      duration: "3-5 minutes"
    },
    {
      step: 3,
      icon: Eye,
      title: "Specialized Vision Tests",
      description: "Complete additional assessments including color vision, peripheral vision, and prescription measurements based on your needs.",
      details: [
        "Ishihara color vision plates for color blindness screening",
        "Peripheral vision field mapping and blind spot detection",
        "Near and far vision acuity measurements",
        "Astigmatism and refractive error assessment"
      ],
      duration: "5-8 minutes"
    },
    {
      step: 4,
      icon: FileText,
      title: "Results Analysis",
      description: "Receive comprehensive results with detailed analysis, prescription estimates, and professional recommendations.",
      details: [
        "Visual acuity measurements (20/20, 20/40, etc.)",
        "Color vision status and deficiency type identification",
        "Prescription recommendations for glasses or contacts",
        "Professional referral suggestions when indicated"
      ],
      duration: "Instant"
    },
    {
      step: 5,
      icon: Download,
      title: "Certification & Documentation",
      description: "Download official test results suitable for DMV submission, employer requirements, or personal records.",
      details: [
        "State-compliant DMV vision test documentation",
        "Professional certification with digital signatures",
        "Printable PDF reports for official submissions",
        "Secure digital storage for future access"
      ],
      duration: "Immediate"
    }
  ];

  const testTypes = [
    {
      name: "Basic Vision Screening",
      description: "Free online vision test with visual acuity measurement",
      features: ["20/20 vision assessment", "Basic prescription estimate", "DMV compliance check"],
      price: "Free",
      duration: "5 minutes",
      badge: "Most Popular"
    },
    {
      name: "Comprehensive Vision Test", 
      description: "Complete online eye exam with all vision assessments",
      features: ["Full visual acuity testing", "Color vision screening", "Peripheral vision test", "Detailed prescription"],
      price: "$29",
      duration: "15 minutes",
      badge: "Recommended"
    },
    {
      name: "Professional Vision Assessment",
      description: "Advanced testing with specialist review and consultation",
      features: ["All comprehensive features", "Optometrist review", "Detailed health screening", "Follow-up consultation"],
      price: "$49", 
      duration: "20 minutes",
      badge: "Professional"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            How Our Online Vision Test Works
          </h2>
          <p className="text-xl text-muted-foreground">
            Our <strong>online vision test</strong> follows a scientifically validated 5-step process 
            ensuring clinical-grade accuracy from the comfort of your home.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-12 mb-20">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <Card key={index} className="bg-gradient-card shadow-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Step Number & Icon */}
                    <div className="bg-primary text-primary-foreground p-8 flex flex-col items-center justify-center text-center lg:text-left">
                      <div className="text-4xl font-bold mb-4">Step {step.step}</div>
                      <IconComponent className="w-16 h-16 mb-4" />
                      <Badge className="bg-white/20 text-white">
                        {step.duration}
                      </Badge>
                    </div>
                    
                    {/* Content */}
                    <div className="lg:col-span-2 p-8">
                      <h3 className="text-2xl font-bold text-medical-dark mb-4">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {step.description}
                      </p>
                      
                      <div className="space-y-3">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-trust-green mt-1 flex-shrink-0" />
                            <span className="text-sm text-medical-dark">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Test Type Options */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-medical-dark text-center mb-12">
            Choose Your Vision Test Level
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testTypes.map((test, index) => (
              <Card key={index} className="relative bg-white shadow-card hover:shadow-hover transition-all duration-300">
                <CardContent className="p-8 text-center">
                  {test.badge && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white">
                      {test.badge}
                    </Badge>
                  )}
                  
                  <div className="mb-6">
                    <h4 className="text-xl font-bold text-medical-dark mb-2">{test.name}</h4>
                    <p className="text-muted-foreground text-sm">{test.description}</p>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-primary">{test.price}</div>
                    <div className="text-sm text-muted-foreground">Duration: {test.duration}</div>
                  </div>
                  
                  <div className="space-y-3 mb-8">
                    {test.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-trust-green flex-shrink-0" />
                        <span className="text-medical-dark">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full" variant="hero">
                    Start This Test
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Security & Compliance */}
        <Card className="bg-medical-light p-8">
          <div className="text-center mb-8">
            <Shield className="w-16 h-16 text-trust-green mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-medical-dark mb-4">
              Security & Privacy Protection
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your vision test results and personal information are protected by enterprise-grade 
              security measures and full HIPAA compliance standards.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <Shield className="w-8 h-8 text-trust-green mx-auto mb-2" />
              <h4 className="font-semibold text-medical-dark">HIPAA Compliant</h4>
              <p className="text-sm text-muted-foreground">Healthcare privacy protection</p>
            </div>
            <div>
              <Shield className="w-8 h-8 text-trust-green mx-auto mb-2" />
              <h4 className="font-semibold text-medical-dark">SSL Encryption</h4>
              <p className="text-sm text-muted-foreground">256-bit data encryption</p>
            </div>
            <div>
              <Shield className="w-8 h-8 text-trust-green mx-auto mb-2" />
              <h4 className="font-semibold text-medical-dark">FDA Approved</h4>
              <p className="text-sm text-muted-foreground">Medical device compliance</p>
            </div>
            <div>
              <Shield className="w-8 h-8 text-trust-green mx-auto mb-2" />
              <h4 className="font-semibold text-medical-dark">ISO 27001</h4>
              <p className="text-sm text-muted-foreground">Information security standard</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TestingProcessSection;