import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Award, Shield, CheckCircle, Eye, Palette, ExternalLink } from "lucide-react";

const InternationalStandardsSection = () => {
  const visionStandards = [
    {
      testType: "Visual Acuity",
      usStandard: "20/20",
      metricStandard: "6/6",
      description: "Normal vision - can read standard letter at 20 feet",
      dmvRequirement: "20/40 or better",
      internationalNorm: "LogMAR 0.0"
    },
    {
      testType: "Color Vision",
      usStandard: "Ishihara 38 Plates",
      metricStandard: "D-15 Farnsworth",
      description: "Ability to distinguish red-green color differences",
      dmvRequirement: "Pass/Fail basis",
      internationalNorm: "CIE 1931 Standard"
    },
    {
      testType: "Peripheral Vision",
      usStandard: "140° Horizontal",
      metricStandard: "Visual Field 30-2",
      description: "Side vision extent from central fixation",
      dmvRequirement: "110° minimum",
      internationalNorm: "Goldmann Perimetry"
    },
    {
      testType: "Near Vision",
      usStandard: "20/40 at 16 inches",
      metricStandard: "N8 at 40cm",
      description: "Reading vision at normal distance",
      dmvRequirement: "Not required",
      internationalNorm: "Jaeger J2"
    },
    {
      testType: "Contrast Sensitivity",
      usStandard: "Pelli-Robson 1.65",
      metricStandard: "MARS Letter 1.52",
      description: "Ability to see objects in low contrast",
      dmvRequirement: "Not standardized",
      internationalNorm: "Log CS 1.5"
    },
    {
      testType: "Binocular Vision",
      usStandard: "40 arc seconds",
      metricStandard: "Stereoacuity 60\"",
      description: "Depth perception and eye coordination",
      dmvRequirement: "Monocular allowed",
      internationalNorm: "TNO Test"
    }
  ];

  // Updated with accurate state DMV requirements from official sources
  const dmvRequirements = [
    {
      state: "Illinois",
      requirement: "20/70 or better (both eyes)",
      colorVision: "Not required",
      peripheralVision: "140° horizontal",
      notes: "Daylight only if 20/41-20/70",
      officialLink: "https://www.ilsos.gov/departments/drivers/"
    },
    {
      state: "Florida",
      requirement: "20/40 or better",
      colorVision: "Not required",
      peripheralVision: "130° horizontal",
      notes: "Min 20/70 if not correctable",
      officialLink: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/"
    },
    {
      state: "New York",
      requirement: "20/70 or better",
      colorVision: "Not required",
      peripheralVision: "140° horizontal",
      notes: "Max 20/100 through carrier lens",
      officialLink: "https://dmv.ny.gov/driver-license/vision-requirements"
    },
    {
      state: "South Carolina",
      requirement: "20/120 or better",
      colorVision: "Not required",
      peripheralVision: "120° horiz, 80° vert",
      notes: "In better functioning eye",
      officialLink: "https://www.scdmvonline.com/"
    },
    {
      state: "California",
      requirement: "20/40 or better",
      colorVision: "Required",
      peripheralVision: "140° horizontal",
      notes: "Each eye tested separately",
      officialLink: "https://www.dmv.ca.gov/portal/"
    },
    {
      state: "Texas",
      requirement: "20/50 or better",
      colorVision: "Not required",
      peripheralVision: "140° horizontal",
      notes: "20/70 with restrictions",
      officialLink: "https://www.dps.texas.gov/section/driver-license"
    }
  ];

  const internationalComparison = [
    {
      country: "United States",
      standard: "Snellen 20/20",
      drivingRequirement: "20/40",
      colorTest: "Ishihara 38 plates",
      agency: "ANSI Z80.1",
      peripheralReq: "140° horizontal"
    },
    {
      country: "United Kingdom", 
      standard: "Snellen 6/6",
      drivingRequirement: "6/12",
      colorTest: "Ishihara 24 plates",
      agency: "DVLA Standards",
      peripheralReq: "120° horizontal"
    },
    {
      country: "Canada",
      standard: "Snellen 20/20",
      drivingRequirement: "20/50",
      colorTest: "Ishihara/D-15",
      agency: "CAN/CSA-Z94.3",
      peripheralReq: "150° horizontal"
    },
    {
      country: "Australia",
      standard: "Snellen 6/6",
      drivingRequirement: "6/12",
      colorTest: "Ishihara/D-15",
      agency: "Austroads Guide",
      peripheralReq: "110° horizontal"
    },
    {
      country: "European Union",
      standard: "LogMAR 0.0",
      drivingRequirement: "0.5 decimal",
      colorTest: "Ishihara/Farnsworth",
      agency: "ISO 8596",
      peripheralReq: "120° horizontal"
    },
    {
      country: "Japan",
      standard: "Landolt C 1.0",
      drivingRequirement: "0.7 decimal",
      colorTest: "Ishihara (Japanese)",
      agency: "JIS T 7309",
      peripheralReq: "140° horizontal"
    }
  ];

  // Authority references for outbound links
  const authorityReferences = [
    {
      name: "World Health Organization - Vision",
      url: "https://www.who.int/health-topics/blindness-and-vision-loss",
      description: "Global vision health standards and guidelines"
    },
    {
      name: "American Academy of Ophthalmology",
      url: "https://www.aao.org/",
      description: "Clinical standards and eye health education"
    },
    {
      name: "National Eye Institute (NIH)",
      url: "https://www.nei.nih.gov/",
      description: "Eye disease research and vision information"
    },
    {
      name: "American Optometric Association",
      url: "https://www.aoa.org/",
      description: "Optometry standards and doctor locator"
    },
    {
      name: "Prevent Blindness",
      url: "https://preventblindness.org/",
      description: "Vision screening guidelines and resources"
    },
    {
      name: "EyeWiki (AAO)",
      url: "https://eyewiki.org/",
      description: "Medical reference for eye conditions"
    }
  ];

  return (
    <section className="py-20 bg-medical-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            International Vision Testing Standards
          </h2>
          <p className="text-xl text-muted-foreground">
            Our <strong>online vision tests</strong> follow international standards and 
            protocols established by leading vision care organizations worldwide.
          </p>
        </div>

        {/* Vision Test Standards Table */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-medical-dark mb-8 text-center">
            Vision Test Standards by Type
          </h3>
          
          <div className="overflow-x-auto">
            <div className="bg-white rounded-lg shadow-card min-w-[1000px]">
              <div className="grid grid-cols-7 gap-2 p-4 bg-primary text-primary-foreground rounded-t-lg text-sm font-semibold">
                <div>Test Type</div>
                <div>US Standard</div>
                <div>Metric Standard</div>
                <div>DMV Requirement</div>
                <div>International Norm</div>
                <div>Normal Range</div>
                <div>Description</div>
              </div>
              
              {visionStandards.map((standard, index) => (
                <div key={index} className={`grid grid-cols-7 gap-2 p-4 border-b border-border text-sm ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                  <div className="font-semibold text-medical-dark">{standard.testType}</div>
                  <div className="text-primary font-medium">{standard.usStandard}</div>
                  <div className="text-muted-foreground">{standard.metricStandard}</div>
                  <div className="text-trust-green">{standard.dmvRequirement}</div>
                  <div className="text-muted-foreground">{standard.internationalNorm}</div>
                  <div className="text-medical-dark font-medium">
                    {standard.testType === 'Visual Acuity' && '20/15 to 20/25'}
                    {standard.testType === 'Color Vision' && '12-14/14 plates'}
                    {standard.testType === 'Peripheral Vision' && '140-170°'}
                    {standard.testType === 'Near Vision' && 'J1-J2 (Jaeger)'}
                    {standard.testType === 'Contrast Sensitivity' && '1.5-2.0 Log CS'}
                    {standard.testType === 'Binocular Vision' && '40-60 arc sec'}
                  </div>
                  <div className="text-muted-foreground">{standard.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Test Parameters Table */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-medical-dark mb-8 text-center">
            Detailed Test Parameters & Scoring
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visual Acuity Details */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg text-medical-dark flex items-center space-x-2">
                  <Eye className="w-5 h-5 text-primary" />
                  <span>Visual Acuity Testing</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-medium">Snellen Result</span>
                    <span className="font-medium">Interpretation</span>
                  </div>
                  <div className="flex justify-between">
                    <span>20/15</span>
                    <span className="text-trust-green">Better than normal</span>
                  </div>
                  <div className="flex justify-between">
                    <span>20/20</span>
                    <span className="text-trust-green">Normal vision</span>
                  </div>
                  <div className="flex justify-between">
                    <span>20/25</span>
                    <span className="text-medical-dark">Slight blur</span>
                  </div>
                  <div className="flex justify-between">
                    <span>20/40</span>
                    <span className="text-yellow-600">DMV minimum (most states)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>20/200</span>
                    <span className="text-red-600">Legal blindness</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Color Vision Details */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg text-medical-dark flex items-center space-x-2">
                  <Palette className="w-5 h-5 text-primary" />
                  <span>Color Vision Assessment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-medium">Plates Correct</span>
                    <span className="font-medium">Color Vision Status</span>
                  </div>
                  <div className="flex justify-between">
                    <span>13-14/14</span>
                    <span className="text-trust-green">Normal</span>
                  </div>
                  <div className="flex justify-between">
                    <span>10-12/14</span>
                    <span className="text-medical-dark">Mild deficiency</span>
                  </div>
                  <div className="flex justify-between">
                    <span>6-9/14</span>
                    <span className="text-yellow-600">Moderate deficiency</span>
                  </div>
                  <div className="flex justify-between">
                    <span>&lt;6/14</span>
                    <span className="text-red-600">Severe deficiency</span>
                  </div>
                  <div className="text-xs text-muted-foreground pt-2">
                    *Red-green deficiency affects 8% of men, 0.5% of women
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* DMV Requirements by State with Official Links */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-medical-dark mb-8 text-center">
            DMV Vision Requirements by State
          </h3>
          <p className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
            Official visual acuity requirements for driver's licenses. Click state links for official DMV information.
          </p>
          
          <div className="overflow-x-auto">
            <div className="bg-white rounded-lg shadow-card min-w-[800px]">
              <div className="grid grid-cols-6 gap-2 p-4 bg-trust-green text-white rounded-t-lg text-sm font-semibold">
                <div>State</div>
                <div>Visual Acuity</div>
                <div>Color Vision</div>
                <div>Peripheral Vision</div>
                <div>Notes</div>
                <div>Official Link</div>
              </div>
              
              {dmvRequirements.map((req, index) => (
                <div key={index} className={`grid grid-cols-6 gap-2 p-4 border-b border-border text-sm ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                  <div className="font-semibold text-medical-dark">{req.state}</div>
                  <div className="text-primary">{req.requirement}</div>
                  <div className="text-muted-foreground">{req.colorVision}</div>
                  <div className="text-muted-foreground">{req.peripheralVision}</div>
                  <div className="text-xs text-muted-foreground">{req.notes}</div>
                  <div>
                    <a 
                      href={req.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-primary hover:underline text-xs"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Official</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* International Comparison */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-medical-dark mb-8 text-center">
            International Standards Comparison
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internationalComparison.map((country, index) => (
              <Card key={index} className="bg-gradient-card shadow-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-medical-dark flex items-center space-x-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <span>{country.country}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vision Standard:</span>
                      <span className="font-medium text-medical-dark">{country.standard}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Driving Req:</span>
                      <span className="font-medium text-trust-green">{country.drivingRequirement}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Color Test:</span>
                      <span className="font-medium text-medical-dark">{country.colorTest}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Peripheral:</span>
                      <span className="font-medium text-primary">{country.peripheralReq}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Authority:</span>
                      <span className="font-medium text-primary">{country.agency}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Authoritative References Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-medical-dark mb-8 text-center">
            Authoritative References & Standards
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our testing methodology is based on standards established by these leading vision care organizations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {authorityReferences.map((ref, index) => (
              <a 
                key={index}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-lg shadow-card hover:shadow-hover transition-all border border-border hover:border-primary"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <ExternalLink className="w-5 h-5 text-primary" />
                  <h4 className="font-semibold text-medical-dark">{ref.name}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{ref.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Standards Compliance - Updated to remove false FDA claims */}
        <div className="bg-white rounded-lg p-8 shadow-card">
          <h3 className="text-2xl font-bold text-medical-dark mb-6 text-center">
            Our Testing Standards & Methodology
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-3">
              <Shield className="w-12 h-12 text-trust-green mx-auto" />
              <h4 className="font-semibold text-medical-dark">ANSI Z80.1 Standard</h4>
              <p className="text-sm text-muted-foreground">American National Standards Institute ophthalmic standards</p>
            </div>
            
            <div className="space-y-3">
              <Award className="w-12 h-12 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">Snellen Chart Protocol</h4>
              <p className="text-sm text-muted-foreground">Standardized visual acuity testing methodology</p>
            </div>
            
            <div className="space-y-3">
              <CheckCircle className="w-12 h-12 text-trust-green mx-auto" />
              <h4 className="font-semibold text-medical-dark">Ishihara Color Plates</h4>
              <p className="text-sm text-muted-foreground">Internationally recognized color vision assessment</p>
            </div>
            
            <div className="space-y-3">
              <Globe className="w-12 h-12 text-primary mx-auto" />
              <h4 className="font-semibold text-medical-dark">WHO Guidelines</h4>
              <p className="text-sm text-muted-foreground">World Health Organization vision screening protocols</p>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Important:</strong> Our online vision tests are screening tools designed to provide preliminary vision assessment. 
              Results do not constitute a medical diagnosis and should be confirmed by a licensed optometrist or ophthalmologist 
              for official prescriptions, medical treatment, or legal documentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalStandardsSection;
