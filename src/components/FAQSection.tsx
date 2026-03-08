import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, Eye, Shield } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const FAQSection = () => {
  const faqCategories = [
    {
      category: "General Online Vision Testing",
      badge: "Most Asked",
      color: "test-acuity",
      questions: [
        { q: "How accurate is an online vision test compared to traditional eye exams?", a: "Our online vision test uses standardized Snellen chart methodology validated against clinical testing protocols. While effective for basic visual acuity screening, online tests cannot replace comprehensive eye exams that include eye health assessment, pressure testing, and retinal examination. Always confirm results with a licensed optometrist or ophthalmologist." },
        { q: "Can I test my vision online for free?", a: "Yes! Our free online vision test provides basic visual acuity screening using standardized Snellen charts. The vision test online free includes 20/20 vision assessment, basic color vision screening, and preliminary prescription estimates. Results are for screening purposes and should be verified by an eye care professional." },
        { q: "Can I get a free online eye exam without a previous prescription?", a: "Yes! Our online eye screening provides vision assessment for glasses and contacts without requiring an existing prescription. The free online eye test includes measurements for nearsightedness, farsightedness, and astigmatism. First-time users can complete the assessment and receive preliminary estimates, though official prescriptions must be issued by a licensed eye care professional." },
        { q: "Are online vision tests medically validated?", a: "Our vision testing methodology follows standards established by the American Academy of Ophthalmology and uses internationally recognized testing protocols including Snellen charts and Ishihara plates. While our tests provide valuable screening information, they are for informational purposes only and do not constitute a medical diagnosis." },
        { q: "What equipment do I need for an online vision test?", a: "You need a computer, tablet, or smartphone with a high-resolution display, stable internet connection, and the ability to measure distance accurately. For best results, use a device with at least 1080p resolution. The test works on iPhone, Android, and desktop browsers." },
        { q: "How long does an online vision test take?", a: "The complete online vision test takes 5-15 minutes depending on the assessment type. A basic 20/20 vision test takes about 5 minutes, while comprehensive testing including color vision and peripheral vision takes up to 15 minutes." }
      ]
    },
    {
      category: "DMV and Legal Requirements",
      badge: "DMV Related",
      color: "test-dmv",
      questions: [
        { q: "Can I use this test to prepare for my DMV vision screening?", a: "Yes, our online vision test helps you prepare for DMV vision screenings by familiarizing you with visual acuity testing and understanding state requirements. Note: Official DMV vision tests must be taken at authorized DMV locations - our test is for preparation and self-assessment purposes only." },
        { q: "What are the Illinois DMV vision requirements?", a: "Illinois requires 20/70 visual acuity or better in both eyes with 140° horizontal field of vision. If your best corrected visual acuity is between 20/41 and 20/70, you may be restricted to daylight driving only. Practice with our Illinois DMV vision test online free to prepare." },
        { q: "What are the Florida DMV vision requirements?", a: "Florida requires 20/40 visual acuity or better with 130° horizontal field of vision. If one eye is 20/200 or worse, the other must be 20/40 or better. Visit flhsmv.gov for complete official requirements." },
        { q: "What are the New York DMV vision requirements?", a: "New York requires 20/70 visual acuity or better in either or both eyes with 140° horizontal field of vision. Vision cannot be less than 20/100 through carrier lens." },
        { q: "What are the South Carolina DMV vision requirements?", a: "South Carolina has lenient requirements with 20/120 visual acuity or better in the better functioning eye. Field of vision must be at least 120° horizontal and 80° vertical." },
        { q: "Which states allow online vision tests for DMV?", a: "DMV vision tests must generally be taken at authorized DMV locations. Our online test helps you practice and prepare for your official screening. Visit your state's official DMV website for current policies." },
        { q: "How do I practice for the DMV eye test machine?", a: "Our online DMV eye test practice simulates the experience of the DMV eye test machine (Optec or Titmus vision screener). Practice identifying letters and numbers at various sizes." },
        { q: "What is the CDL vision test requirement?", a: "CDL drivers must have at least 20/40 visual acuity in each eye, a visual field of at least 70° horizontal in each eye, and the ability to recognize traffic signal colors." },
        { q: "What are the California DMV vision test requirements?", a: "California requires 20/40 visual acuity or better in both eyes together. If you wear corrective lenses to achieve 20/40, a restriction is placed on your license." },
        { q: "What are the Texas DPS vision test requirements?", a: "Texas requires 20/40 visual acuity or better with both eyes together. If you need corrective lenses, a restriction is added to your license." }
      ]
    },
    {
      category: "Prescription and Medical",
      badge: "Medical",
      color: "test-prescription",
      questions: [
        { q: "Can I get an official prescription from an online vision test?", a: "Our test provides preliminary prescription estimates. However, official prescriptions must be issued by a licensed optometrist or ophthalmologist after an in-person examination." },
        { q: "Is online vision testing safe for contact lens prescriptions?", a: "Online testing can help estimate prescription needs, but official contact lens prescriptions require in-person evaluation for proper sizing and fit assessment." },
        { q: "Can online vision tests detect eye diseases?", a: "Online tests are screening tools and cannot diagnose diseases like glaucoma, macular degeneration, or diabetic retinopathy. Regular comprehensive eye exams remain essential." },
        { q: "Are online vision tests suitable for children?", a: "Online tests can be used for children over age 6 with adult supervision, but are not a replacement for pediatric eye exams." }
      ]
    },
    {
      category: "Specific Test Types",
      badge: "Test Types",
      color: "test-color",
      questions: [
        { q: "Is there a reading glasses test I can take online?", a: "Yes! Our free reading glasses test uses Jaeger chart methodology to estimate your reading glasses prescription strength. Ideal for adults 40+ experiencing presbyopia." },
        { q: "How does the color vision test work online?", a: "Our color vision test uses standardized Ishihara plates and identifies red-green color blindness (protanopia and deuteranopia) and blue-yellow deficiencies (tritanopia)." },
        { q: "What is a peripheral vision test online?", a: "The peripheral vision test assesses your visual field to detect blind spots and measure side vision capabilities, useful for screening conditions like glaucoma." },
        { q: "Can I test for 20/20 vision online accurately?", a: "Yes, our 20/20 vision test uses standardized Snellen charts with proper scaling. Results indicate whether you may have 20/20 vision or could benefit from corrective lenses." },
        { q: "What is binocular vision testing online?", a: "Binocular vision testing evaluates how well your eyes work together for depth perception and coordination, helping identify binocular vision dysfunction." },
        { q: "Is the online vision test available in Spanish?", a: "Yes, our examen de la vista online is available in Spanish with translated instructions and results for all test types." }
      ]
    }
  ];

  const colorMap: Record<string, { badge: string; border: string }> = {
    "test-acuity": { badge: "bg-test-acuity", border: "border-l-test-acuity" },
    "test-dmv": { badge: "bg-test-dmv", border: "border-l-test-dmv" },
    "test-prescription": { badge: "bg-test-prescription", border: "border-l-test-prescription" },
    "test-color": { badge: "bg-test-color", border: "border-l-test-color" },
  };

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="faq" className="py-16 sm:py-20 bg-gradient-to-b from-medical-light to-background">
      <div ref={ref} className={`container mx-auto px-4 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-test-color/20 to-test-prescription/20 flex items-center justify-center mb-4">
            <HelpCircle className="w-8 h-8 text-test-color" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-medical-dark mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know about online vision testing, DMV preparation, and prescriptions.
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {faqCategories.map((category, categoryIndex) => {
            const colors = colorMap[category.color];
            return (
              <Card key={categoryIndex} className={`shadow-card border-0 border-l-4 ${colors.border} overflow-hidden`}>
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h3 className="text-lg sm:text-xl font-bold text-medical-dark">{category.category}</h3>
                    <Badge className={`${colors.badge} text-white text-[10px]`}>{category.badge}</Badge>
                  </div>
                  
                  <Accordion type="single" collapsible className="space-y-2">
                    {category.questions.map((faq, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`${categoryIndex}-${index}`}
                        className="border border-border rounded-lg px-4"
                      >
                        <AccordionTrigger className="text-left text-medical-dark hover:text-primary font-medium text-sm sm:text-base py-3">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-sm leading-relaxed pt-1 pb-3">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Contact Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <Card className="p-6 border-0 shadow-card text-center bg-gradient-to-br from-test-acuity/5 to-test-prescription/5">
            <div className="w-12 h-12 mx-auto rounded-xl bg-test-acuity/10 flex items-center justify-center mb-3">
              <Eye className="w-6 h-6 text-test-acuity" />
            </div>
            <h3 className="text-lg font-bold text-medical-dark mb-2">Still Have Questions?</h3>
            <p className="text-sm text-muted-foreground mb-4">Our team is available to help you understand your results.</p>
            <div className="space-y-1 text-xs sm:text-sm">
              <p><strong>Phone:</strong> 1-800-VISION</p>
              <p><strong>Email:</strong> support@visiontest.com</p>
              <p><strong>Hours:</strong> 24/7 Online Support</p>
            </div>
          </Card>

          <Card className="p-6 border-0 shadow-card text-center bg-gradient-to-br from-trust-green/5 to-test-peripheral/5">
            <div className="w-12 h-12 mx-auto rounded-xl bg-trust-green/10 flex items-center justify-center mb-3">
              <Shield className="w-6 h-6 text-trust-green" />
            </div>
            <h3 className="text-lg font-bold text-medical-dark mb-2">Professional Consultation</h3>
            <p className="text-sm text-muted-foreground mb-4">For comprehensive evaluation, visit a licensed eye care professional.</p>
            <div className="space-y-1 text-xs sm:text-sm">
              <p><a href="https://www.aoa.org/find-a-doctor" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">AOA Doctor Locator</a></p>
              <p><a href="https://www.nei.nih.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">National Eye Institute</a></p>
              <p><a href="https://www.aao.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">American Academy of Ophthalmology</a></p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
