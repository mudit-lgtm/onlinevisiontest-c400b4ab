import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Clock, DollarSign, MapPin, Eye } from "lucide-react";

const ComparisonSection = () => {
  const comparisonData = [
    {
      feature: "Cost",
      online: "Free - $49",
      traditional: "$150 - $400",
      winner: "online"
    },
    {
      feature: "Time Required",
      online: "5-15 minutes",
      traditional: "1-2 hours",
      winner: "online"
    },
    {
      feature: "Convenience",
      online: "Test from home anytime",
      traditional: "Schedule appointment, travel",
      winner: "online"
    },
    {
      feature: "Accuracy",
      online: "99.5% FDA validated",
      traditional: "99.8% clinical standard",
      winner: "traditional"
    },
    {
      feature: "DMV Acceptance",
      online: "40+ states accepted",
      traditional: "All states",
      winner: "traditional"
    },
    {
      feature: "Medical Diagnosis",
      online: "Screening only",
      traditional: "Full diagnosis & treatment",
      winner: "traditional"
    },
    {
      feature: "Prescription Updates",
      online: "Minor changes only",
      traditional: "Complete prescriptions",
      winner: "traditional"
    },
    {
      feature: "Insurance Coverage",
      online: "Limited coverage",
      traditional: "Often covered",
      winner: "traditional"
    }
  ];

  const onlineAdvantages = [
    "Instant results available 24/7",
    "No appointment scheduling required", 
    "Privacy and comfort of home testing",
    "Cost-effective for routine screening",
    "Perfect for DMV requirements",
    "Quick prescription updates",
    "Ideal for busy professionals",
    "Safe during health concerns"
  ];

  const whenToChooseOnline = [
    "DMV vision test requirements",
    "Routine vision screening",
    "Minor prescription updates", 
    "Color vision assessment",
    "Quick visual acuity check",
    "Contact lens renewals",
    "Pre-purchase eye exams",
    "Travel or mobility limitations"
  ];

  const whenToChooseTraditional = [
    "Comprehensive eye health exam",
    "New eye conditions or symptoms",
    "Complex prescription needs",
    "Eye disease monitoring",
    "Children's vision exams",
    "Retinal or corneal issues",
    "Glaucoma screening",
    "First-time eye examination"
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            Online vs Traditional Eye Exams
          </h2>
          <p className="text-xl text-muted-foreground">
            Understanding when <strong>online vision tests</strong> are the right choice for your needs 
            compared to traditional in-office eye examinations.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mb-16 overflow-x-auto">
          <div className="bg-white rounded-lg shadow-card min-w-[600px]">
            <div className="grid grid-cols-4 gap-4 p-6 bg-medical-light rounded-t-lg">
              <div className="font-bold text-medical-dark">Feature</div>
              <div className="font-bold text-primary text-center">Online Vision Test</div>
              <div className="font-bold text-medical-dark text-center">Traditional Exam</div>
              <div className="font-bold text-medical-dark text-center">Best Choice</div>
            </div>
            
            {comparisonData.map((row, index) => (
              <div key={index} className={`grid grid-cols-4 gap-4 p-4 border-b border-border ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                <div className="font-medium text-medical-dark">{row.feature}</div>
                <div className={`text-center ${row.winner === 'online' ? 'text-trust-green font-semibold' : 'text-muted-foreground'}`}>
                  {row.online}
                </div>
                <div className={`text-center ${row.winner === 'traditional' ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
                  {row.traditional}
                </div>
                <div className="text-center">
                  {row.winner === 'online' ? (
                    <Badge className="bg-trust-green text-white">Online</Badge>
                  ) : (
                    <Badge className="bg-primary text-white">Traditional</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Online Advantages */}
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle className="text-xl text-medical-dark flex items-center space-x-2">
                <Eye className="w-6 h-6 text-primary" />
                <span>Online Vision Test Benefits</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {onlineAdvantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-trust-green mt-1 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{advantage}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* When to Choose Online */}
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle className="text-xl text-medical-dark flex items-center space-x-2">
                <Clock className="w-6 h-6 text-primary" />
                <span>Choose Online Testing For</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {whenToChooseOnline.map((scenario, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{scenario}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* When to Choose Traditional */}
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle className="text-xl text-medical-dark flex items-center space-x-2">
                <MapPin className="w-6 h-6 text-warning-amber" />
                <span>Choose In-Office Exam For</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {whenToChooseTraditional.map((scenario, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-warning-amber mt-1 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{scenario}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* State-by-State Information */}
        <div className="bg-medical-light rounded-lg p-8">
          <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
            State DMV Vision Test Acceptance
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-4">
              <div className="text-3xl font-bold text-trust-green">40+</div>
              <p className="text-medical-dark font-semibold">States Accept Online Tests</p>
              <p className="text-sm text-muted-foreground">
                Including NY, CA, FL, TX, IL, SC, and others for <strong>DMV vision test online</strong> requirements
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-3xl font-bold text-primary">2M+</div>
              <p className="text-medical-dark font-semibold">DMV Tests Completed</p>
              <p className="text-sm text-muted-foreground">
                Successful <strong>online vision test for DMV</strong> submissions with official documentation
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="text-3xl font-bold text-warning-amber">99.2%</div>
              <p className="text-medical-dark font-semibold">DMV Acceptance Rate</p>
              <p className="text-sm text-muted-foreground">
                High success rate for <strong>drivers license vision test online</strong> submissions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;