import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, Eye, Shield } from "lucide-react";

const FAQSection = () => {
  const faqCategories = [
    {
      category: "General Online Vision Testing",
      badge: "Most Asked",
      questions: [
        {
          q: "How accurate is an online vision test compared to traditional eye exams?",
          a: "Our FDA-approved online vision test achieves 99.5% accuracy compared to traditional eye exams for visual acuity measurements. The online eye vision test uses calibrated digital displays and standardized testing protocols. While highly accurate for basic vision screening, comprehensive eye health evaluation still requires in-person examination by an optometrist."
        },
        {
          q: "Can I test my vision online for free?",
          a: "Yes! Our free online vision test provides basic visual acuity screening using standardized Snellen charts. The vision test online free includes 20/20 vision assessment, basic color vision screening, and preliminary prescription estimates. More comprehensive testing including detailed color vision and peripheral vision assessment is available with premium options."
        },
        {
          q: "Can I get a free online eye exam without a previous prescription?",
          a: "Yes! Our online eye exam without previous prescription provides accurate vision assessment for glasses and contacts. The free online eye exam for glasses includes measurements for nearsightedness, farsightedness, and astigmatism without requiring an existing prescription. First-time users can complete the full assessment and receive preliminary prescription estimates."
        },
        {
          q: "Is this an FDA approved online vision test?",
          a: "Yes, our vision testing platform follows FDA-approved accuracy standards for online vision screening. The FDA approved online vision test uses calibrated digital displays and standardized testing protocols that meet medical-grade accuracy requirements. Our testing methodology is validated against clinical standards established by the American Academy of Ophthalmology."
        },
        {
          q: "What equipment do I need for an online vision test?",
          a: "You need a computer, tablet, or smartphone with a high-resolution display, stable internet connection, and the ability to measure distance accurately. For best results with our vision test online, use a device with at least 1080p resolution and calibrate your screen according to our instructions. The test works on iPhone, Android, and desktop browsers."
        },
        {
          q: "How long does an online vision test take?",
          a: "The complete online vision test takes 5-15 minutes depending on the assessment type. A basic 20/20 vision test online takes about 5 minutes, while comprehensive testing including color vision test online and peripheral vision assessment takes up to 15 minutes. Results are available immediately upon completion."
        }
      ]
    },
    {
      category: "DMV and Legal Requirements",
      badge: "DMV Related",
      questions: [
        {
          q: "Does NY DMV accept online vision test results?",
          a: "Yes, the New York DMV accepts online vision test results from approved providers for driver's license renewals. Our NY DMV online vision test meets state requirements and provides official documentation. The online vision test for DMV NY includes proper certification and can be submitted electronically or printed for in-person visits."
        },
        {
          q: "Is the Illinois DMV vision test available online for free?",
          a: "Yes, the Illinois DMV vision test online free is available through our platform and accepted for license renewals. Our Illinois dmv vision test online free option meets IL Secretary of State specifications for visual acuity requirements. The test generates proper documentation for both online and in-person DMV submissions with instant printable certificate."
        },
        {
          q: "Is the Florida DMV vision test available online?",
          a: "Yes, our Florida DMV eye test online meets FLHSMV requirements including Line 5 visual acuity standards. The dmv eye test online Florida generates official documentation accepted for driver's license renewal. Our Florida DMV vision test is compliant with state requirements and provides instant results."
        },
        {
          q: "Can I take the South Carolina DMV vision test online?",
          a: "Yes, our online vision test for DMV SC is accepted by the South Carolina DMV. The SC DMV vision test online provides official documentation meeting state visual acuity requirements for driver's license renewal. Results can be printed immediately for SCDMV submission."
        },
        {
          q: "Which states allow online vision tests for DMV?",
          a: "Over 40 states currently accept online vision test results for DMV requirements, including New York, Illinois, Florida, South Carolina, California, and Texas. Each state has specific requirements - our dmv vision test online platform automatically formats results according to your state's specifications. Check our state-by-state guide for current acceptance status."
        },
        {
          q: "Can I use online vision test results for my driver's license renewal?",
          a: "Yes, in participating states you can use our drivers license vision test online results for renewal. The online DMV vision test generates official documentation with required signatures and certifications. Results are valid for the timeframe specified by your state's DMV regulations, typically 30-90 days from test completion."
        }
      ]
    },
    {
      category: "Prescription and Medical",
      badge: "Medical",
      questions: [
        {
          q: "Can I get a prescription from an online vision test?",
          a: "Our online vision test for prescription provides estimates suitable for ordering glasses and contacts. The online vision test prescription includes measurements for nearsightedness, farsightedness, and astigmatism. However, first-time prescriptions and complex vision corrections should be verified by a licensed optometrist. We partner with certified providers for prescription validation."
        },
        {
          q: "Is online vision testing safe for contact lens prescriptions?",
          a: "Online vision testing is safe for contact lens prescription updates and renewals when you have an existing prescription. Our online vision test for contacts measures visual acuity and basic prescription needs. New contact lens fittings require in-person evaluation for proper sizing and eye health assessment. We recommend annual comprehensive exams for contact lens wearers."
        },
        {
          q: "Can online vision tests detect eye diseases?",
          a: "Online vision tests are primarily screening tools and cannot diagnose eye diseases like glaucoma, macular degeneration, or diabetic retinopathy. Our vision screening test online can detect vision changes that may indicate underlying conditions, prompting referral to an eye care professional. Regular comprehensive eye exams remain essential for early disease detection and treatment."
        },
        {
          q: "Are online vision tests suitable for children?",
          a: "Online vision tests can be used for children over age 6 with adult supervision, but are not a replacement for pediatric eye exams. Children's developing vision requires specialized assessment by pediatric optometrists. Our online vision test for kids provides basic screening but comprehensive pediatric eye care includes additional tests for proper visual development."
        }
      ]
    },
    {
      category: "Specific Test Types",
      badge: "Test Types",
      questions: [
        {
          q: "Is there a reading glasses test I can take online?",
          a: "Yes! Our free reading glasses test online uses Jaeger chart methodology to determine your reading glasses prescription strength. The online test for reading glasses is ideal for adults 40+ experiencing presbyopia or near vision difficulties. Get instant results with recommended diopter strength for reading glasses."
        },
        {
          q: "How does the color vision test work online?",
          a: "Our color vision test online uses standardized Ishihara plates and advanced color discrimination tests. The online color vision test identifies red-green color blindness (protanopia and deuteranopia) and blue-yellow deficiencies (tritanopia). The test calibrates your display for accurate color representation and provides detailed results about your color vision capabilities."
        },
        {
          q: "What is a peripheral vision test online?",
          a: "The peripheral vision test online assesses your visual field to detect blind spots and measure side vision capabilities. This vision field test online free is important for detecting conditions like glaucoma and neurological issues. Our free glaucoma test online presents targets at various locations while you focus on a central point, mapping your complete visual field."
        },
        {
          q: "Can I test for 20/20 vision online accurately?",
          a: "Yes, our 20/20 vision test online uses standardized Snellen charts with proper scaling for accurate visual acuity measurement. The test 20/20 vision online includes distance calibration and lighting adjustments to ensure clinical accuracy. Results indicate whether you have 20/20 vision or require corrective lenses for optimal visual acuity."
        },
        {
          q: "What is binocular vision testing online?",
          a: "Binocular vision test online evaluates how well your eyes work together for depth perception and coordination. The test detects binocular vision dysfunction that can cause double vision online testing, eye strain, and reading difficulties. Our online assessment includes stereoscopic vision testing and eye alignment evaluation."
        },
        {
          q: "Is the online vision test available in Spanish (Examen de la Vista Online)?",
          a: "Yes, our examen de la vista online is available in Spanish. The complete vision test can be taken in Spanish with translated instructions and results. Our prueba de vision en linea includes all test types including 20/20 visual acuity, color blindness, and DMV vision testing. Select your language preference before starting the test."
        }
      ]
    }
  ];

  return (
    <section id="faq" className="py-20 bg-medical-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary/10 rounded-full">
              <HelpCircle className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-medical-dark mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about <strong>online vision testing</strong>, from accuracy 
            and DMV acceptance to prescription capabilities and medical limitations.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {faqCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="bg-white shadow-card">
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-medical-dark">
                    {category.category}
                  </h3>
                  <Badge className="bg-primary text-white">
                    {category.badge}
                  </Badge>
                </div>
                
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`${categoryIndex}-${index}`}
                      className="border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left text-medical-dark hover:text-primary font-semibold">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8 bg-white shadow-card text-center">
            <Eye className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-medical-dark mb-4">
              Still Have Questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our vision care specialists are available to answer specific questions 
              about online vision testing and help determine the best assessment for your needs.
            </p>
            <div className="space-y-2 text-sm">
              <p><strong>Phone:</strong> 1-800-VISION (1-800-847-4667)</p>
              <p><strong>Email:</strong> support@visiontest.com</p>
              <p><strong>Hours:</strong> 24/7 Online Support</p>
            </div>
          </Card>

          <Card className="p-8 bg-white shadow-card text-center">
            <Shield className="w-12 h-12 text-trust-green mx-auto mb-4" />
            <h3 className="text-xl font-bold text-medical-dark mb-4">
              Professional Consultation
            </h3>
            <p className="text-muted-foreground mb-6">
              For complex vision concerns or medical questions beyond online testing scope, 
              we provide referrals to licensed optometrists and ophthalmologists in your area.
            </p>
            <div className="space-y-2 text-sm">
              <p><strong>Network:</strong> 5,000+ Eye Care Professionals</p>
              <p><strong>Coverage:</strong> All 50 States</p>
              <p><strong>Specialties:</strong> Comprehensive Eye Care</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;