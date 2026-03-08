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
          a: "Our online vision test uses standardized Snellen chart methodology validated against clinical testing protocols. While effective for basic visual acuity screening, online tests cannot replace comprehensive eye exams that include eye health assessment, pressure testing, and retinal examination. Always confirm results with a licensed optometrist or ophthalmologist."
        },
        {
          q: "Can I test my vision online for free?",
          a: "Yes! Our free online vision test provides basic visual acuity screening using standardized Snellen charts. The vision test online free includes 20/20 vision assessment, basic color vision screening, and preliminary prescription estimates. Results are for screening purposes and should be verified by an eye care professional."
        },
        {
          q: "Can I get a free online eye exam without a previous prescription?",
          a: "Yes! Our online eye screening provides vision assessment for glasses and contacts without requiring an existing prescription. The free online eye test includes measurements for nearsightedness, farsightedness, and astigmatism. First-time users can complete the assessment and receive preliminary estimates, though official prescriptions must be issued by a licensed eye care professional."
        },
        {
          q: "Are online vision tests medically validated?",
          a: "Our vision testing methodology follows standards established by the American Academy of Ophthalmology and uses internationally recognized testing protocols including Snellen charts and Ishihara plates. While our tests provide valuable screening information, they are for informational purposes only and do not constitute a medical diagnosis. Results should be verified by a qualified eye care professional."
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
          q: "Can I use this test to prepare for my DMV vision screening?",
          a: "Yes, our online vision test helps you prepare for DMV vision screenings by familiarizing you with visual acuity testing and understanding state requirements. Practice with our DMV-style vision test to understand what to expect. Note: Official DMV vision tests must be taken at authorized DMV locations - our test is for preparation and self-assessment purposes only."
        },
        {
          q: "What are the Illinois DMV vision requirements?",
          a: "Illinois requires 20/70 visual acuity or better in both eyes with 140° horizontal field of vision. If your best corrected visual acuity is between 20/41 and 20/70, you may be restricted to daylight driving only. Outside mirrors are required if only one eye has 20/40 vision. Practice with our Illinois DMV vision test online free to prepare, then visit your local IL Secretary of State facility for official testing."
        },
        {
          q: "What are the Florida DMV vision requirements?",
          a: "Florida requires 20/40 visual acuity or better with 130° horizontal field of vision. If one eye is 20/200 or worse, the other must be 20/40 or better. The minimum acceptable is 20/70 in either eye if not correctable. Our Florida DMV eye test online helps you prepare for the official FLHSMV vision screening. Visit flhsmv.gov for complete official requirements."
        },
        {
          q: "What are the New York DMV vision requirements?",
          a: "New York requires 20/70 visual acuity or better in either or both eyes with 140° horizontal field of vision. Vision cannot be less than 20/100 through carrier lens. Our NY DMV online vision test helps you practice and prepare for your official DMV vision screening at dmv.ny.gov."
        },
        {
          q: "What are the South Carolina DMV vision requirements?",
          a: "South Carolina has lenient requirements with 20/120 visual acuity or better in the better functioning eye. Field of vision must be at least 120° horizontal and 80° vertical using both eyes, or 70° temporal and 35° nasal using one eye. Practice with our online vision test for DMV SC to prepare for your official SCDMV screening."
        },
        {
          q: "Which states allow online vision tests for DMV?",
          a: "DMV vision tests must generally be taken at authorized DMV locations or with approved vision care providers. Our online test helps you practice and prepare for your official screening. Each state has specific requirements - visit your state's official DMV website for current acceptance policies and authorized testing locations."
        },
        {
          q: "How do I practice for the DMV eye test machine?",
          a: "Our online DMV eye test practice simulates the experience of the DMV eye test machine (Optec or Titmus vision screener). Practice identifying letters and numbers at various sizes to prepare for the actual machine test. The DMV eye test machine typically shows a row of letters or numbers through a viewfinder - our practice test replicates this format so you know exactly what to expect at your DMV visit."
        },
        {
          q: "What is the CDL vision test requirement?",
          a: "Commercial Driver's License (CDL) vision requirements are set by the Federal Motor Carrier Safety Administration (FMCSA). CDL drivers must have at least 20/40 visual acuity in each eye with or without correction, a visual field of at least 70° in the horizontal meridian in each eye, and the ability to recognize traffic signal colors (red, green, amber). Our CDL vision test practice helps commercial drivers prepare for their DOT physical vision screening."
        },
        {
          q: "What are the California DMV vision test requirements?",
          a: "California requires 20/40 visual acuity or better in both eyes together for an unrestricted license. If you wear corrective lenses to achieve 20/40, a restriction will be placed on your license. If visual acuity is between 20/41 and 20/70, you may receive a daylight-only driving restriction. Practice with our California DMV vision test online to prepare for your visit to the CA DMV office."
        },
        {
          q: "What are the Texas DPS vision test requirements?",
          a: "Texas requires 20/40 visual acuity or better with both eyes together. If you need corrective lenses to meet the 20/40 standard, a restriction is added to your license. Our Texas DMV vision test practice helps you prepare for your DPS vision screening. Visit dps.texas.gov for complete official requirements."
        }
      ]
    },
    {
      category: "Prescription and Medical",
      badge: "Medical",
      questions: [
        {
          q: "Can I get an official prescription from an online vision test?",
          a: "Our online vision test provides preliminary prescription estimates for glasses and contacts, including measurements for nearsightedness, farsightedness, and astigmatism. However, official prescriptions must be issued by a licensed optometrist or ophthalmologist after an in-person examination. Use our results as a starting point for discussion with your eye care professional."
        },
        {
          q: "Is online vision testing safe for contact lens prescriptions?",
          a: "Online vision testing can help estimate prescription needs, but official contact lens prescriptions require in-person evaluation by an eye care professional for proper sizing, fit assessment, and eye health examination. New contact lens fittings must be performed in person. We recommend annual comprehensive exams for contact lens wearers."
        },
        {
          q: "Can online vision tests detect eye diseases?",
          a: "Online vision tests are screening tools and cannot diagnose eye diseases like glaucoma, macular degeneration, or diabetic retinopathy. Our vision screening can detect vision changes that may indicate underlying conditions, prompting referral to an eye care professional. Regular comprehensive eye exams remain essential for early disease detection and treatment."
        },
        {
          q: "Are online vision tests suitable for children?",
          a: "Online vision tests can be used for children over age 6 with adult supervision, but are not a replacement for pediatric eye exams. Children's developing vision requires specialized assessment by pediatric optometrists. Our online vision screening provides basic screening but comprehensive pediatric eye care includes additional tests for proper visual development."
        }
      ]
    },
    {
      category: "Specific Test Types",
      badge: "Test Types",
      questions: [
        {
          q: "Is there a reading glasses test I can take online?",
          a: "Yes! Our free reading glasses test online uses Jaeger chart methodology to estimate your reading glasses prescription strength. The online test for reading glasses is ideal for adults 40+ experiencing presbyopia or near vision difficulties. Get instant results with recommended diopter strength estimates. For accurate prescriptions, verify results with an eye care professional."
        },
        {
          q: "How does the color vision test work online?",
          a: "Our color vision test online uses standardized Ishihara plates and color discrimination tests. The online color vision test identifies red-green color blindness (protanopia and deuteranopia) and blue-yellow deficiencies (tritanopia). The test calibrates your display for accurate color representation and provides detailed results about your color vision capabilities."
        },
        {
          q: "What is a peripheral vision test online?",
          a: "The peripheral vision test online assesses your visual field to detect blind spots and measure side vision capabilities. This vision field test is useful for screening conditions like glaucoma and neurological issues. Targets are presented at various locations while you focus on a central point, mapping your visual field. Professional confirmation is recommended for any concerns."
        },
        {
          q: "Can I test for 20/20 vision online accurately?",
          a: "Yes, our 20/20 vision test online uses standardized Snellen charts with proper scaling for visual acuity measurement. The test includes distance calibration and lighting adjustments for accuracy. Results indicate whether you may have 20/20 vision or could benefit from corrective lenses. Confirm results with an eye care professional for official determination."
        },
        {
          q: "What is binocular vision testing online?",
          a: "Binocular vision test online evaluates how well your eyes work together for depth perception and coordination. The test can help identify binocular vision dysfunction that may cause double vision, eye strain, and reading difficulties. Our online assessment includes stereoscopic vision testing and eye alignment evaluation."
        },
        {
          q: "Is the online vision test available in Spanish (Examen de la Vista Online)?",
          a: "Yes, our examen de la vista online is available in Spanish. The complete vision test can be taken in Spanish with translated instructions and results. Our prueba de vision en linea includes all test types including 20/20 visual acuity, color blindness, and DMV vision test preparation. Select your language preference before starting the test."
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
            and DMV preparation to prescription estimates and medical limitations.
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
              Our vision care information team is available to answer questions 
              about online vision screening and help you understand your results.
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
              For comprehensive eye health evaluation or official prescriptions, 
              we recommend visiting a licensed optometrist or ophthalmologist in your area.
            </p>
            <div className="space-y-2 text-sm">
              <p><strong>Find an Eye Doctor:</strong> <a href="https://www.aoa.org/find-a-doctor" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">AOA Doctor Locator</a></p>
              <p><strong>Eye Health Info:</strong> <a href="https://www.nei.nih.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">National Eye Institute</a></p>
              <p><strong>Vision Standards:</strong> <a href="https://www.aao.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">American Academy of Ophthalmology</a></p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
