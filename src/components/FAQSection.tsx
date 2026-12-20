import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, Eye, Shield } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { dmvStates } from "@/data/dmvStates";

// Single source for the homepage FAQ: rendered below and used for the
// homepage FAQPage structured data, so the two always match.
export const homeFaqCategories = [
  {
    category: "General Online Vision Testing",
    badge: "Most Asked",
    color: "test-acuity",
    questions: [
      { q: "How accurate is an online vision test compared to an eye exam?", a: "Our tests first ask you to size your screen against a bank card, so letters and targets are drawn at their true physical size. That makes them useful for screening, but results still depend on your distance, lighting and screen. No online test checks eye health — an eye exam includes things like eye pressure and a look at the retina." },
      { q: "Can I test my vision online for free?", a: "Yes. Every test here is free with no signup: distance vision (20/20), DMV practice, near vision for reading, color vision, a visual field screening, a red-green and astigmatism focus check, and a binocular vision check." },
      { q: "Can I get a glasses prescription from an online test?", a: "No. A prescription has to be measured in an eye exam by an optometrist or ophthalmologist. Our focus check shows signs of nearsightedness, farsightedness or astigmatism so you know whether an exam is worth booking." },
      { q: "Are online vision tests medically validated?", a: "No. Our tests are not medically validated and are not medical devices. They use widely known formats such as Snellen-style letters and Ishihara-style plates for informational screening only, and they do not give a diagnosis." },
      { q: "What do I need for an online vision test?", a: "A card the size of a bank card to size your screen, and for distance tests a tape measure and 1.5–3 m (5–10 ft) of space. A laptop or desktop works best for distance and visual field tests; a phone is ideal for the near vision test." },
      { q: "How long does an online vision test take?", a: "Most tests take 2–3 minutes. Sizing your screen takes a few seconds and is remembered on the same device." },
    ],
  },
  {
    category: "DMV and Legal Requirements",
    badge: "DMV Related",
    color: "test-dmv",
    questions: [
      { q: "Can I use this test to prepare for my DMV vision screening?", a: "Yes, as practice. Our DMV practice test shows whether you can read the 20/40 line at your chosen distance. The official screening is done at the DMV or by a licensed eye care professional." },
      ...dmvStates.map((s) => ({
        q: `What are the ${s.state} DMV vision requirements?`,
        a: `${s.passingNote} Field of vision: ${s.fieldRequirement}. Full details and official sources are on our ${s.state} page.`,
      })),
      { q: "Does any DMV accept an online vision test?", a: "Not ours, and not as a self-test. Some states let eye care professionals send results electronically — for example New York's DMV Online Vision Registry and South Carolina's eye care professional portal — but the test is done by the professional, not online by you." },
      { q: "How do I practice for the DMV eye test machine?", a: "Many DMV offices use a vision-screening device or a wall chart. You can't recreate the device at home, but practicing letter recognition at the right size shows whether you're likely to read the 20/40 line — and whether you need an eye exam first." },
      { q: "What is the CDL vision test requirement?", a: "Under federal rules, commercial drivers need at least 20/40 in each eye and both eyes together (with or without correction), at least 70° of horizontal field in each eye, and the ability to recognize red, green and amber traffic signal colors." },
    ],
  },
  {
    category: "Eye Health and Exams",
    badge: "Medical",
    color: "test-prescription",
    questions: [
      { q: "Can online vision tests detect eye diseases?", a: "No. They are screening tools and cannot diagnose diseases like glaucoma, macular degeneration or diabetic retinopathy. Regular comprehensive eye exams remain essential." },
      { q: "Can I get a contact lens prescription online?", a: "No. Contact lenses need an in-person fitting for size, fit and eye health, as well as power." },
      { q: "Are online vision tests suitable for children?", a: "Older children can try them with an adult helping, but they don't replace a children's eye exam." },
    ],
  },
  {
    category: "Specific Test Types",
    badge: "Test Types",
    color: "test-color",
    questions: [
      { q: "Is there a reading glasses test I can take online?", a: "Yes. Our near vision test works on your phone: size the screen, hold it 40 cm (16 in) away and read letters down to the smallest you can. It shows whether near vision is reduced — an eye exam gives the right reading-glasses strength." },
      { q: "How does the color vision test work online?", a: "It uses Ishihara-style dot plates generated fresh each time, so answers can't be memorized. It screens for red–green color deficiency, the most common type; it does not test blue–yellow deficiency." },
      { q: "What is a peripheral vision test online?", a: "One eye at a time, you keep your eye on a centre dot and respond to brief flashes around it. The result shows any missed areas and how many degrees your screen could cover. It cannot diagnose glaucoma or any other condition." },
      { q: "Can I test for 20/20 vision online accurately?", a: "Reasonably, for screening — if you size your screen carefully and stand at the distance you chose. Each eye is tested separately with random letters, down to 20/15." },
      { q: "What is binocular vision testing online?", a: "Guided checks of how your eyes work together: which eye is dominant, the pen convergence test, and questions about double vision and reading comfort." },
    ],
  },
];

const FAQSection = () => {
  const faqCategories = homeFaqCategories;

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
            What our tests can and can't do, DMV vision rules, and when to see an eye doctor.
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
            <h3 className="text-lg font-bold text-medical-dark mb-2">Questions About Your Results?</h3>
            <p className="text-sm text-muted-foreground">
              An optometrist or ophthalmologist can explain any result and examine your eyes properly. If a test
              flagged something, or your vision has changed, book an eye exam.
            </p>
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
