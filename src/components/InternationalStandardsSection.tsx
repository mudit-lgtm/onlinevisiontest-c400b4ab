import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Award, Shield, CheckCircle, Eye, Palette, ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const InternationalStandardsSection = () => {
  const visionStandards = [
    { testType: "Visual Acuity", usStandard: "20/20", metricStandard: "6/6", description: "Normal vision at 20 feet", dmvRequirement: "20/40 or better", internationalNorm: "LogMAR 0.0", range: "20/15 to 20/25" },
    { testType: "Color Vision", usStandard: "Ishihara 38 Plates", metricStandard: "D-15 Farnsworth", description: "Red-green color distinction", dmvRequirement: "Pass/Fail basis", internationalNorm: "CIE 1931", range: "12-14/14 plates" },
    { testType: "Peripheral Vision", usStandard: "140° Horizontal", metricStandard: "Visual Field 30-2", description: "Side vision from central fixation", dmvRequirement: "110° minimum", internationalNorm: "Goldmann", range: "140-170°" },
    { testType: "Near Vision", usStandard: "20/40 at 16\"", metricStandard: "N8 at 40cm", description: "Reading vision", dmvRequirement: "Not required", internationalNorm: "Jaeger J2", range: "J1-J2" },
    { testType: "Contrast", usStandard: "Pelli-Robson 1.65", metricStandard: "MARS 1.52", description: "Low contrast objects", dmvRequirement: "Not standardized", internationalNorm: "Log CS 1.5", range: "1.5-2.0 Log CS" },
    { testType: "Binocular", usStandard: "40 arc sec", metricStandard: "Stereoacuity 60\"", description: "Depth perception", dmvRequirement: "Monocular allowed", internationalNorm: "TNO Test", range: "40-60 arc sec" },
  ];

  const dmvRequirements = [
    { state: "Illinois", requirement: "20/70", colorVision: "No", peripheral: "140°", notes: "Daylight if 20/41-20/70", officialLink: "https://www.ilsos.gov/departments/drivers/" },
    { state: "Florida", requirement: "20/40", colorVision: "No", peripheral: "130°", notes: "Min 20/70 if not correctable", officialLink: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/" },
    { state: "New York", requirement: "20/70", colorVision: "No", peripheral: "140°", notes: "Max 20/100 carrier lens", officialLink: "https://dmv.ny.gov/driver-license/vision-requirements" },
    { state: "South Carolina", requirement: "20/120", colorVision: "No", peripheral: "120°H, 80°V", notes: "Better functioning eye", officialLink: "https://www.scdmvonline.com/" },
    { state: "California", requirement: "20/40", colorVision: "Yes", peripheral: "140°", notes: "Each eye separately", officialLink: "https://www.dmv.ca.gov/portal/" },
    { state: "Texas", requirement: "20/50", colorVision: "No", peripheral: "140°", notes: "20/70 with restrictions", officialLink: "https://www.dps.texas.gov/section/driver-license" },
  ];

  const internationalComparison = [
    { country: "United States", standard: "Snellen 20/20", drivingReq: "20/40", colorTest: "Ishihara 38", agency: "ANSI Z80.1", peripheral: "140°", color: "test-acuity" },
    { country: "United Kingdom", standard: "Snellen 6/6", drivingReq: "6/12", colorTest: "Ishihara 24", agency: "DVLA", peripheral: "120°", color: "test-peripheral" },
    { country: "Canada", standard: "Snellen 20/20", drivingReq: "20/50", colorTest: "Ishihara/D-15", agency: "CSA-Z94.3", peripheral: "150°", color: "test-color" },
    { country: "Australia", standard: "Snellen 6/6", drivingReq: "6/12", colorTest: "Ishihara/D-15", agency: "Austroads", peripheral: "110°", color: "test-dmv" },
    { country: "European Union", standard: "LogMAR 0.0", drivingReq: "0.5 decimal", colorTest: "Ishihara/Farnsworth", agency: "ISO 8596", peripheral: "120°", color: "test-prescription" },
    { country: "Japan", standard: "Landolt C 1.0", drivingReq: "0.7 decimal", colorTest: "Ishihara (JP)", agency: "JIS T 7309", peripheral: "140°", color: "test-near" },
  ];

  const authorityReferences = [
    { name: "WHO - Vision", url: "https://www.who.int/health-topics/blindness-and-vision-loss", desc: "Global vision health standards" },
    { name: "American Academy of Ophthalmology", url: "https://www.aao.org/", desc: "Clinical standards" },
    { name: "National Eye Institute (NIH)", url: "https://www.nei.nih.gov/", desc: "Eye disease research" },
    { name: "American Optometric Association", url: "https://www.aoa.org/", desc: "Optometry standards" },
    { name: "Prevent Blindness", url: "https://preventblindness.org/", desc: "Screening guidelines" },
    { name: "EyeWiki (AAO)", url: "https://eyewiki.org/", desc: "Medical reference" },
  ];

  const colorMap: Record<string, string> = {
    "test-acuity": "border-test-acuity/30",
    "test-peripheral": "border-test-peripheral/30",
    "test-color": "border-test-color/30",
    "test-dmv": "border-test-dmv/30",
    "test-prescription": "border-test-prescription/30",
    "test-near": "border-test-near/30",
  };

  const iconColorMap: Record<string, string> = {
    "test-acuity": "text-test-acuity",
    "test-peripheral": "text-test-peripheral",
    "test-color": "text-test-color",
    "test-dmv": "text-test-dmv",
    "test-prescription": "text-test-prescription",
    "test-near": "text-test-near",
  };

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-medical-light to-background">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-sm font-semibold text-test-near uppercase tracking-wider mb-2">Standards</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-medical-dark mb-4">
            International Vision Testing Standards
          </h2>
          <p className="text-muted-foreground">
            Our tests follow international standards and protocols from leading vision care organizations.
          </p>
        </div>

        {/* Vision Standards Table */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">Standards by Test Type</h3>
          <div className="overflow-x-auto">
            <div className="bg-white rounded-xl shadow-card min-w-[800px]">
              <div className="grid grid-cols-7 gap-1 p-3 bg-gradient-to-r from-test-near to-test-prescription text-white rounded-t-xl text-[10px] sm:text-xs font-semibold">
                <div>Test</div><div>US</div><div>Metric</div><div>DMV Req</div><div>Int'l Norm</div><div>Normal</div><div>Description</div>
              </div>
              {visionStandards.map((s, i) => (
                <div key={i} className={`grid grid-cols-7 gap-1 p-3 border-b border-border text-[10px] sm:text-xs ${i % 2 === 0 ? 'bg-accent/30' : 'bg-white'}`}>
                  <div className="font-semibold text-medical-dark">{s.testType}</div>
                  <div className="text-primary font-medium">{s.usStandard}</div>
                  <div className="text-muted-foreground">{s.metricStandard}</div>
                  <div className="text-trust-green">{s.dmvRequirement}</div>
                  <div className="text-muted-foreground">{s.internationalNorm}</div>
                  <div className="text-medical-dark">{s.range}</div>
                  <div className="text-muted-foreground">{s.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Test Cards */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">Test Parameters & Scoring</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <Card className="shadow-card border-0 overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-test-acuity to-test-acuity/60" />
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Eye className="w-5 h-5 text-test-acuity" /> Visual Acuity Testing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs sm:text-sm">
                  {[
                    ["20/15", "Better than normal", "text-trust-green"],
                    ["20/20", "Normal vision", "text-trust-green"],
                    ["20/25", "Slight blur", "text-medical-dark"],
                    ["20/40", "DMV minimum", "text-test-dmv"],
                    ["20/200", "Legal blindness", "text-destructive"],
                  ].map(([val, label, color], i) => (
                    <div key={i} className="flex justify-between">
                      <span className="font-medium">{val}</span>
                      <span className={color as string}>{label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card border-0 overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-test-color to-test-color/60" />
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Palette className="w-5 h-5 text-test-color" /> Color Vision Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs sm:text-sm">
                  {[
                    ["13-14/14", "Normal", "text-trust-green"],
                    ["10-12/14", "Mild deficiency", "text-medical-dark"],
                    ["6-9/14", "Moderate", "text-test-dmv"],
                    ["<6/14", "Severe", "text-destructive"],
                  ].map(([val, label, color], i) => (
                    <div key={i} className="flex justify-between">
                      <span className="font-medium">{val}</span>
                      <span className={color as string}>{label}</span>
                    </div>
                  ))}
                  <p className="text-[10px] text-muted-foreground pt-1">*Affects 8% of men, 0.5% of women</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* DMV Requirements */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">DMV Requirements by State</h3>
          <div className="overflow-x-auto">
            <div className="bg-white rounded-xl shadow-card min-w-[600px]">
              <div className="grid grid-cols-6 gap-1 p-3 bg-gradient-to-r from-trust-green to-test-peripheral text-white rounded-t-xl text-[10px] sm:text-xs font-semibold">
                <div>State</div><div>Acuity</div><div>Color</div><div>Peripheral</div><div>Notes</div><div>Link</div>
              </div>
              {dmvRequirements.map((r, i) => (
                <div key={i} className={`grid grid-cols-6 gap-1 p-3 border-b border-border text-[10px] sm:text-xs ${i % 2 === 0 ? 'bg-accent/30' : 'bg-white'}`}>
                  <div className="font-semibold text-medical-dark">{r.state}</div>
                  <div className="text-primary">{r.requirement}</div>
                  <div className="text-muted-foreground">{r.colorVision}</div>
                  <div className="text-muted-foreground">{r.peripheral}</div>
                  <div className="text-muted-foreground">{r.notes}</div>
                  <div>
                    <a href={r.officialLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-0.5">
                      <ExternalLink className="w-3 h-3" />Official
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* International Comparison Cards */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">International Standards</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {internationalComparison.map((c, i) => (
              <Card key={i} className={`shadow-card border ${colorMap[c.color]} overflow-hidden`}>
                <div className={`h-1 bg-gradient-to-r from-${c.color} to-${c.color}/60`} />
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Globe className={`w-4 h-4 ${iconColorMap[c.color]}`} />{c.country}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1.5 text-xs">
                  {[
                    ["Standard", c.standard],
                    ["Driving", c.drivingReq],
                    ["Color Test", c.colorTest],
                    ["Peripheral", c.peripheral],
                    ["Authority", c.agency],
                  ].map(([label, val], j) => (
                    <div key={j} className="flex justify-between">
                      <span className="text-muted-foreground">{label}:</span>
                      <span className="font-medium text-medical-dark">{val}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Authority References */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">Authoritative References</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {authorityReferences.map((ref, i) => (
              <a key={i} href={ref.url} target="_blank" rel="noopener noreferrer" 
                className="bg-white p-4 rounded-xl shadow-card hover:shadow-hover transition-all border border-border hover:border-primary text-center group">
                <ExternalLink className="w-4 h-4 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold text-xs text-medical-dark mb-1">{ref.name}</h4>
                <p className="text-[10px] text-muted-foreground">{ref.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Standards Compliance */}
        <div className="bg-white rounded-xl p-6 sm:p-8 shadow-card">
          <h3 className="text-xl font-bold text-medical-dark mb-6 text-center">Our Testing Methodology</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { icon: Shield, label: "ANSI Z80.1", desc: "Ophthalmic standards", color: "text-trust-green" },
              { icon: Award, label: "Snellen Protocol", desc: "Visual acuity testing", color: "text-test-acuity" },
              { icon: CheckCircle, label: "Ishihara Plates", desc: "Color vision assessment", color: "text-test-color" },
              { icon: Globe, label: "WHO Guidelines", desc: "Screening protocols", color: "text-test-prescription" },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <item.icon className={`w-10 h-10 ${item.color} mx-auto`} />
                <h4 className="font-semibold text-xs sm:text-sm text-medical-dark">{item.label}</h4>
                <p className="text-[10px] sm:text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-accent/50 rounded-xl">
            <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
              <strong>Important:</strong> Our online vision tests are screening tools. Results should be confirmed by a licensed 
              optometrist or ophthalmologist for official prescriptions, medical treatment, or legal documentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalStandardsSection;
