// Long-form content config for individual vision test pages.
// Each page renders ~1,500–2,000 words built from these fields plus FAQs and
// outbound authority links — designed to give every URL unique, indexable,
// keyword-rich content for SEO without inflating the visible UI excessively.

export interface FAQ {
  q: string;
  a: string;
}

export interface OutboundLink {
  label: string;
  url: string;
  note?: string;
}

export interface TestPageConfig {
  slug: string;
  modalType: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  longDescription: string;
  features: string[];
  accent: "test-dmv" | "test-acuity" | "test-color" | "test-peripheral" | "test-prescription" | "test-near";

  // Long-form sections
  whyTake: string[];          // bulleted reasons
  howItWorks: { heading: string; body: string }[]; // H3 subsections
  resultsExplained: { result: string; meaning: string }[]; // table rows
  whenToSeeDoctor: string[];  // red-flag symptoms
  accuracy: string;           // single paragraph
  preparation: string[];      // tips list
  faqs: FAQ[];
  outboundLinks: OutboundLink[];

  // Internal linking
  related: { slug: string; title: string; blurb: string }[];
  nextStep: { slug: string; title: string; blurb: string };
}

const COMMON_AUTHORITY_LINKS: OutboundLink[] = [
  { label: "American Academy of Ophthalmology (AAO)", url: "https://www.aao.org/eye-health", note: "Patient-facing eye health reference" },
  { label: "National Eye Institute (NIH)", url: "https://www.nei.nih.gov/learn-about-eye-health", note: "Federal eye-health research and patient education" },
  { label: "American Optometric Association (AOA)", url: "https://www.aoa.org/healthy-eyes", note: "Professional optometry guidance" },
  { label: "World Health Organization — Vision", url: "https://www.who.int/health-topics/blindness-and-vision-loss", note: "Global vision health standards" },
  { label: "Prevent Blindness", url: "https://preventblindness.org/", note: "Vision-loss prevention and screening resources" },
];

export const testPages: TestPageConfig[] = [
  {
    slug: "dmv-vision-test",
    modalType: "DMV Vision Test Online",
    title: "Free DMV Eye Test Online — Instant Practice, No Signup",
    metaDescription:
      "Practice the DMV eye test online free. Check your vision against your state's requirement in minutes — no signup. Practice only, not an official test.",
    h1: "Free DMV Vision Test Online",
    intro:
      "Practice the DMV eye test before your driver's license appointment. Free, no signup, simulates the DMV vision screening machine used at most state DMV offices.",
    longDescription:
      "Our free DMV vision test online lets you practice the visual acuity screening required to obtain or renew a US driver's license. The screening is similar in format to the DMV eye screening you'll encounter at your local Department of Motor Vehicles and helps you confirm in advance that you meet your state's minimum requirement — most states require 20/40 vision in at least one eye, with or without corrective lenses. The test also includes CDL vision test preparation for commercial driver candidates, who face stricter 20/40 in each eye plus 70° peripheral vision requirements.",
    features: ["State Requirements", "CDL Prep", "Instant Results", "Snellen Chart"],
    accent: "test-dmv",
    whyTake: [
      "Check whether you are likely to meet your state's minimum (usually around 20/40) before you go to the DMV",
      "Avoid a wasted trip — failing the in-person test usually means restarting the renewal process",
      "Test both eyes individually and together — the way DMV examiners actually score you",
      "Find out whether you need updated glasses or contacts before your appointment, not after",
      "Practice reading a Snellen-style chart so you know what to expect",
    ],
    howItWorks: [
      { heading: "Step 1 — Position your screen", body: "Sit roughly 20 feet (6 metres) from your screen on a desktop or laptop. Mobile phones aren't recommended because the screen is too small to calibrate Snellen letter sizes accurately. Lighting should be even — no glare on the screen, no strong backlight." },
      { heading: "Step 2 — Cover one eye and read", body: "Cover your left eye with your palm (don't press down — pressure temporarily blurs vision). Read the letters from the top line down to the smallest line you can identify with confidence. The test logs which lines you read correctly." },
      { heading: "Step 3 — Repeat with the other eye", body: "Switch to covering your right eye and repeat. DMV examiners always test each eye separately because legal driving requirements are scored per eye in most states, and sometimes only the better eye matters." },
      { heading: "Step 4 — Both eyes together", body: "Finally, read with both eyes open. Binocular vision is typically slightly sharper than monocular vision — that's normal. The final result shows your acuity for left eye, right eye, and both eyes, and tells you whether you'd pass in your state." },
    ],
    resultsExplained: [
      { result: "20/20", meaning: "Excellent distance vision. This meets the acuity requirement in virtually every state." },
      { result: "20/30 — 20/40", meaning: "Meets the standard 20/40 requirement in most states. Confirm your state's rule." },
      { result: "20/50 — 20/70", meaning: "Borderline. Some states, such as Illinois, issue a daylight-only license in this range; others require corrective lenses. Check your state." },
      { result: "20/80 — 20/100", meaning: "Restricted license possible in some states. See an optometrist before your DMV visit — updated glasses likely needed." },
      { result: "Worse than 20/100", meaning: "Below the legal threshold in every US state. You must see an eye care professional before driving." },
    ],
    whenToSeeDoctor: [
      "Sudden vision loss, blurry vision, or double vision in one or both eyes",
      "Frequent headaches when reading or driving",
      "Halos around lights at night or trouble with night driving",
      "Eye pain, redness, or discharge",
      "Floaters that suddenly multiply, or flashes of light",
      "Trouble reading road signs you used to read easily",
      "Failing this online screening at the 20/40 line",
    ],
    accuracy: "Our online DMV vision test uses a calibrated Snellen chart sized for typical 13–27 inch screens at a 20-foot viewing distance. Results depend on screen size, viewing distance, ambient lighting, and screen brightness. The test is designed for practice and self-screening only — it is not a substitute for the official DMV vision exam, which must be taken in person at a DMV office or completed by a licensed eye care professional who signs the DMV's vision report form.",
    preparation: [
      "Take the test in good lighting — even ambient light, no glare on the screen",
      "If you normally wear glasses or contacts for driving, wear them for the test (and bring them to your DMV appointment)",
      "Sit roughly 20 feet (6 metres) from a desktop or laptop screen — don't use a phone",
      "Don't lean forward to read letters; if you can't read them upright from 20 feet, you can't read them at the DMV either",
      "Test in the morning if possible — eye fatigue from screens worsens acuity later in the day",
      "If your result is borderline, retest at a different time of day for confirmation before booking your DMV appointment",
    ],
    faqs: [
      { q: "Is this online DMV eye test accepted by the DMV?", a: "No. Official DMV vision tests must be completed in person at a DMV office or by a licensed eye care professional who signs the DMV's vision report form. This site is for practice and self-screening only." },
      { q: "What vision is required to pass the DMV test?", a: "Most US states require about 20/40 visual acuity (with or without corrective lenses), but rules differ by state. For example, Illinois requires 20/40 for an unrestricted license, and 20/41 to 20/70 results in a daylight-only license. South Carolina's screening checks for 20/40 or better. Always confirm with your state's DMV." },
      { q: "Can I take the DMV vision test with one eye?", a: "Often yes, but rules vary by state. In general the working eye must meet your state's acuity standard, and some states also set a minimum visual field or add a restriction. Check your state's DMV for the current rule." },
      { q: "Do I need glasses for the DMV vision test?", a: "Wear whatever you normally use to drive. If you pass with glasses, your license will carry a 'corrective lenses' restriction. If you pass without them, no restriction applies." },
      { q: "What happens if I fail the DMV vision test?", a: "You'll be referred to an eye care professional for a comprehensive exam. After updated glasses or treatment, you bring the DMV's vision report form back signed by the provider and continue your application." },
      { q: "How often do I need to retake the DMV vision test?", a: "Vision is rechecked at every license renewal in most states — typically every 4 to 8 years. Some states require more frequent testing for drivers over 65 or 70." },
      { q: "Does the DMV eye test check color blindness?", a: "Not in most states. The standard DMV vision test only measures acuity (sharpness) and sometimes peripheral vision. Commercial CDL applicants are tested for the ability to distinguish red, green, and yellow traffic-signal colors." },
      { q: "How is the CDL vision test different?", a: "Commercial Driver's License (CDL) applicants must have 20/40 vision in each eye separately (not just both together), at least 70° of peripheral vision in each eye, and the ability to recognize red, green, and yellow traffic signal colors." },
      { q: "Is the DMV vision test the same in every state?", a: "No — minimum acuity, peripheral vision requirement, and restriction options vary. Pick your state from the cards below or use the DMV practice tests we've built for IL, FL, CA, TX, NY, NC, SC and MN." },
      { q: "Can I prepare for the DMV vision test?", a: "Yes. Practicing with our Snellen chart helps you know what to expect, identifies whether you need new glasses, and removes test anxiety. If you wear contacts only occasionally, wear them on test day for your best result." },
      { q: "Can I take a DMV eye test online for free?", a: "You can practice a DMV-style eye test online for free on this page. It is a self-screening tool only. The official DMV vision test must be done in person at the DMV or by a licensed eye care professional." },
      { q: "How can I practice the DMV eye test at home?", a: "Sit at the recommended distance from your screen in good lighting, wear the glasses or contacts you normally drive with, cover one eye and read down the chart, then repeat with the other eye and with both eyes together. If you struggle with the 20/40 line, book an eye exam before your DMV visit." },
      { q: "Is there a trick to pass the DMV eye exam?", a: "There is no legitimate trick. The best preparation is wearing up-to-date glasses or contacts and practicing so you know what to expect. If you cannot read the 20/40 line, an eye exam and a prescription are the proper fix." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "FMCSA — Commercial Driver Medical & Vision Standards", url: "https://www.fmcsa.dot.gov/regulations/title49/section/391.41", note: "Federal CDL vision requirements" },
    ],
    related: [
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Standard Snellen chart visual acuity screening." },
      { slug: "peripheral-vision-test", title: "Peripheral Vision Test", blurb: "Required for CDL drivers — 70° in each eye." },
      { slug: "illinois-dmv-vision-test", title: "Illinois DMV Vision Test", blurb: "Illinois: 20/40 unrestricted, 20/41–20/70 daylight-only." },
    ],
    nextStep: { slug: "illinois-dmv-vision-test", title: "Practice your state's DMV test", blurb: "State requirements vary. Pick yours for tailored prep." },
  },

  {
    slug: "2020-vision-test",
    modalType: "20/20 Vision Test Online",
    title: "20/20 Vision Test Online Free — Snellen Chart Eye Test",
    metaDescription:
      "Free 20/20 vision test online using a Snellen-style chart. Test your visual acuity from home in about 5 minutes — no registration required.",
    h1: "20/20 Vision Test Online",
    intro:
      "Check whether you have 20/20 vision using our free Snellen chart eye test. Calibrated for screen testing, results in 5 minutes, no signup.",
    longDescription:
      "The 20/20 vision test — also called a visual acuity test — measures how clearly you can see at a distance. The fraction 20/20 means you can identify at 20 feet what a person with normal vision identifies at 20 feet. A result of 20/40 means you need to be 20 feet from a letter the average person can see at 40 feet. The Snellen chart, invented by Dutch ophthalmologist Herman Snellen in 1862, remains the global standard for measuring distance visual acuity and is used in every optometrist's office, DMV vision booth, and pre-employment eye screening.",
    features: ["Snellen Chart", "Distance Vision", "Visual Acuity", "Free"],
    accent: "test-acuity",
    whyTake: [
      "Confirm whether you actually have 20/20 vision — many people who think they do don't",
      "Track changes in your vision over time — slow decline often goes unnoticed",
      "Decide whether you need an updated eyeglass or contact-lens prescription",
      "Pre-screen before a DMV renewal, pilot medical, or pre-employment vision exam",
      "Catch one eye that's quietly weaker than the other (very common, often invisible day-to-day)",
    ],
    howItWorks: [
      { heading: "Snellen chart fundamentals", body: "The Snellen chart shows eleven lines of block letters in decreasing size. The 20/20 line is the eighth line down. To pass, you must correctly identify the majority of letters on that line at the calibrated viewing distance." },
      { heading: "Per-eye testing", body: "Visual acuity is measured one eye at a time because the brain can compensate for a weak eye when both are open. Covering one eye reveals how each eye performs independently — the most clinically meaningful measure." },
      { heading: "Distance calibration", body: "The chart is normally read at 20 feet (6 metres). Our online version auto-sizes letters based on a standardized screen-to-eye distance assumption. If your screen is smaller than 13 inches, sit closer; larger than 27 inches, sit further away." },
      { heading: "Scoring", body: "We score the smallest line you read with at least 75% accuracy. This is a common convention for reading acuity charts." },
    ],
    resultsExplained: [
      { result: "20/15 or 20/20", meaning: "Excellent or perfect vision. Better than the legal driving threshold in every state." },
      { result: "20/25 — 20/30", meaning: "Mild reduction. Still well within the DMV 20/40 cutoff. Glasses may sharpen things." },
      { result: "20/40", meaning: "The DMV legal threshold. You pass driving requirements but glasses would improve clarity." },
      { result: "20/50 — 20/70", meaning: "Moderately reduced vision. Restricted license territory in IL, NY. Schedule an eye exam." },
      { result: "20/80 or worse", meaning: "Significantly reduced vision. See an eye care professional promptly." },
    ],
    whenToSeeDoctor: [
      "Vision in one eye is markedly worse than the other",
      "Letters appear distorted, wavy, or doubled",
      "Sudden change in your acuity from a previous test",
      "Eye strain, headaches, or fatigue after short reading sessions",
      "Difficulty driving at night or trouble with road signs",
    ],
    accuracy: "Online Snellen testing is approximately 80–90% concordant with in-clinic acuity testing for screening purposes when the screen size and viewing distance are correctly calibrated. Variability comes from monitor size, brightness, ambient lighting, and the user's compliance with the 20-foot distance. The test is suitable for self-screening but should not be used to diagnose a visual disorder, prescribe glasses, or replace a comprehensive eye exam by an optometrist or ophthalmologist.",
    preparation: [
      "Use a desktop or laptop, not a phone — screens under 11 inches can't render the largest Snellen line correctly",
      "Sit 20 feet from the screen if possible; otherwise scale down per the on-screen prompt",
      "Wear your normal corrective lenses if you have them",
      "Test in even, indirect lighting — avoid glare on the screen",
      "Test each eye separately; don't peek with the covered eye",
    ],
    faqs: [
      { q: "What does 20/20 vision actually mean?", a: "20/20 means you can see at 20 feet what a person with normal vision sees at 20 feet. It's not 'perfect' vision — it's average normal. Some people see 20/15 or even 20/10 (sharper than average)." },
      { q: "Is 20/20 vision common?", a: "Roughly 35% of adults have 20/20 vision without correction. Another 75%+ achieve 20/20 with glasses or contacts. Below-average acuity is extremely common and usually correctable." },
      { q: "Can I improve my vision to 20/20?", a: "Refractive errors (nearsightedness, farsightedness, astigmatism) can be corrected with glasses, contacts, or LASIK. Eye exercises alone cannot sharpen refractive vision, despite popular claims." },
      { q: "How accurate is an online Snellen chart?", a: "Online testing is reliable for screening when screen size and distance are calibrated. It's not as accurate as a clinical exam with proper refraction. Use it to decide whether you need a comprehensive exam." },
      { q: "What's the smallest line on a Snellen chart?", a: "Standard Snellen charts go down to 20/10. The 20/20 line is the eighth line from the top." },
      { q: "Why do I need to cover one eye?", a: "Your brain blends input from both eyes, so a weak eye is invisible when both are open. Covering each eye separately is the only way to detect imbalance." },
      { q: "Do I need 20/20 vision to drive?", a: "No. The legal threshold in most US states is 20/40 in at least one eye." },
      { q: "What's the difference between 20/20 and 6/6?", a: "Same measurement, different units. 20/20 is feet; 6/6 is metres — both mean normal distance vision." },
      { q: "Can my vision change between morning and night?", a: "Slightly, yes. Eye fatigue, hydration, and screen exposure can each shift measured acuity by a quarter line by evening." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "NIH — How the eyes work", url: "https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work" },
    ],
    related: [
      { slug: "near-vision-test", title: "Near Vision Test", blurb: "Test reading vision and presbyopia." },
      { slug: "color-vision-test", title: "Color Vision Test", blurb: "Ishihara screening for color blindness." },
      { slug: "dmv-vision-test", title: "DMV Vision Test", blurb: "Practice for your driver's license." },
    ],
    nextStep: { slug: "prescription-vision-test", title: "Estimate your glasses prescription", blurb: "If you didn't hit 20/20, see what prescription strength may help." },
  },

  {
    slug: "color-vision-test",
    modalType: "Color Vision Test Online",
    title: "Color Vision Test Online — Free Ishihara Color Blindness Test",
    metaDescription:
      "Free Ishihara color vision test online. Detect protanopia, deuteranopia and tritanopia color blindness with 14 Ishihara-style plates. Screening only.",
    h1: "Color Vision Test Online",
    intro:
      "Free Ishihara color blindness test online. 14 standardized plates detect red-green and blue-yellow color deficiencies in under 5 minutes.",
    longDescription:
      "Our online color vision test uses Ishihara plates — the clinical gold standard, designed in 1917 by Japanese ophthalmologist Dr Shinobu Ishihara — to screen for the three main types of color blindness: protanopia (red weakness), deuteranopia (green weakness), and tritanopia (blue-yellow weakness). Roughly 8% of men and 0.5% of women carry an inherited color vision deficiency. Most discover it during school, but some go undiagnosed until a vision screening for work, military service, aviation, or maritime certification.",
    features: ["Ishihara Test", "14 Plates", "Color Deficiency", "Free Screening"],
    accent: "test-color",
    whyTake: [
      "Screen for inherited red-green color deficiency (the most common type)",
      "Pre-screen before a career that requires normal color vision (pilot, marine officer, electrician, certain military roles)",
      "Check children for color vision problems before they affect schoolwork",
      "Detect acquired color vision changes that can signal optic nerve, retinal, or medication-induced issues",
      "Understand whether color vision deficiency might explain difficulties at work or while driving",
    ],
    howItWorks: [
      { heading: "Ishihara plates explained", body: "Each plate shows a circular pattern of dots in two colors. People with normal color vision see one number or shape; people with a specific color deficiency see a different number — or none at all." },
      { heading: "What we test", body: "Our test cycles 14 standardized plates that screen for the three main types of color blindness. You enter the number you see on each plate, and our scoring tells you which deficiency (if any) the pattern suggests." },
      { heading: "Scoring", body: "Correctly identifying 12 or more plates indicates normal color vision. 9–11 correct suggests a mild deficiency. 8 or fewer correct typically indicates a clear deficiency that warrants a full eye exam to confirm and classify." },
    ],
    resultsExplained: [
      { result: "13 — 14 correct", meaning: "Normal trichromatic color vision. No deficiency detected." },
      { result: "10 — 12 correct", meaning: "Borderline. May indicate mild color weakness or testing conditions issues. Consider a clinical exam." },
      { result: "5 — 9 correct", meaning: "Moderate color vision deficiency likely. See an optometrist for confirmation and classification." },
      { result: "0 — 4 correct", meaning: "Significant color vision deficiency. Comprehensive evaluation recommended." },
    ],
    whenToSeeDoctor: [
      "Sudden change in your color perception",
      "Color vision differs noticeably between your two eyes",
      "New difficulty distinguishing red from green or blue from yellow",
      "Family history of color blindness with associated eye disease",
      "Career requires certified color vision (pilot, military, electrician)",
    ],
    accuracy: "Online Ishihara testing is highly correlated with in-clinic Ishihara screening when your monitor displays a wide and accurate color gamut and the room lighting is balanced. Cheap monitors, very dim or very bright rooms, blue-light filters, and Night Shift modes can all distort plate colors and produce false results. For career certification (aviation, military) you must take an in-person, color-calibrated Ishihara test — online results are not accepted as official documentation.",
    preparation: [
      "Turn off Night Shift, blue-light filters, and dark mode before testing",
      "Test in even, indirect daylight or under a daylight-balanced lamp",
      "Set monitor brightness to a comfortable mid-level (not max, not minimum)",
      "Don't squint or tilt the screen — view each plate straight on",
      "Don't spend more than 3–4 seconds on each plate; first impression is most accurate",
    ],
    faqs: [
      { q: "What are the types of color blindness?", a: "The three main types are protanopia (red weakness), deuteranopia (green weakness — most common), and tritanopia (blue-yellow weakness, rare). Total absence of color vision (monochromacy) is extremely rare." },
      { q: "Is color blindness genetic?", a: "Yes, inherited color vision deficiency is linked to the X chromosome. That's why it affects men (1 X) far more than women (2 Xs). Both X chromosomes must carry the mutation for women to be affected." },
      { q: "Can color blindness be cured?", a: "Inherited color blindness cannot be cured. Tinted glasses (e.g. EnChroma) can enhance contrast between confusable colors for some people, but they don't restore normal color vision." },
      { q: "Can color blindness develop later in life?", a: "Yes — acquired color vision loss can result from optic nerve disease, retinal disease, certain medications (e.g. hydroxychloroquine), and aging-related cataracts. Sudden changes warrant prompt evaluation." },
      { q: "Is online color vision testing accurate?", a: "For screening, yes, when monitor and lighting conditions are good. For certification (aviation, military, maritime), online testing is not accepted — you'll need an in-person Ishihara, Farnsworth-Munsell 100 Hue, or anomaloscope test." },
      { q: "Can color-blind people drive?", a: "Yes. Almost all jurisdictions allow color-blind drivers because traffic-signal positions (red top, green bottom) make color identification unnecessary for safe driving." },
      { q: "What jobs require normal color vision?", a: "Commercial pilot, military pilot, certain military combat roles, marine deck officer, locomotive engineer, electrician (color-coded wiring), some medical specialties. Each has its own testing standard." },
      { q: "How is color blindness diagnosed?", a: "Ishihara plates for screening, Farnsworth-Munsell 100 Hue for classification, and an anomaloscope for definitive diagnosis. Our online test is screening only." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "Color Blind Awareness", url: "https://www.colourblindawareness.org/", note: "Patient education and support" },
    ],
    related: [
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Check distance acuity with Snellen chart." },
      { slug: "peripheral-vision-test", title: "Peripheral Vision Test", blurb: "Visual field screening." },
      { slug: "near-vision-test", title: "Near Vision Test", blurb: "Reading and presbyopia check." },
    ],
    nextStep: { slug: "2020-vision-test", title: "Check your 20/20 distance vision", blurb: "Acuity changes and color shifts sometimes appear together." },
  },

  {
    slug: "peripheral-vision-test",
    modalType: "Peripheral Vision Test",
    title: "Peripheral Vision Test Online — Free Visual Field & Glaucoma Screening",
    metaDescription:
      "Free peripheral vision test online for glaucoma screening. Detect blind spots and assess your visual field range from home in 5 minutes.",
    h1: "Peripheral Vision Test Online",
    intro:
      "Free visual field test to check your side vision and spot possible blind spots across 8 positions. It cannot diagnose glaucoma or any other condition.",
    longDescription:
      "A peripheral vision test — clinically called a visual field test or perimetry — measures the full horizontal and vertical range of what you can see while looking straight ahead. Normal peripheral vision extends roughly 90° temporally (toward the ear), 60° nasally (toward the nose), 60° upward, and 75° downward in each eye. Loss of peripheral vision can be an early sign of glaucoma, a leading cause of irreversible blindness, and can also be associated with retinal detachment, stroke, brain tumor, optic nerve disease, or pituitary adenoma. Glaucoma caught early can often be slowed, but vision already lost cannot be restored. This online test cannot diagnose any condition; only an eye care professional can.",
    features: ["Visual Field Screening", "Blind Spot Check", "Field Mapping"],
    accent: "test-peripheral",
    whyTake: [
      "Notice possible side-vision changes early and use them as a prompt to book an eye exam",
      "Detect blind spots (scotomas) you may not be aware of consciously",
      "Confirm you meet the visual field requirement for commercial driving (CDL requires 70° each eye)",
      "Establish a baseline visual field if you have a family history of glaucoma or retinal disease",
      "Investigate new headaches, balance changes, or trouble noticing things in your side vision",
    ],
    howItWorks: [
      { heading: "Fixation", body: "You stare at a central target on the screen. Holding fixation on the centre point is critical — if your eye wanders, the test measures the wrong region of your visual field." },
      { heading: "Stimulus detection", body: "Small lights appear briefly at random positions in your peripheral vision. You click as soon as you see each one, without moving your gaze from the centre point." },
      { heading: "Mapping the field", body: "Each clicked stimulus is logged at its position. Missed stimuli mark possible blind spots. After 8 test positions across the horizontal field, you receive an estimated visual field range." },
    ],
    resultsExplained: [
      { result: "140° or wider horizontal field", meaning: "Normal peripheral vision. Within range for unrestricted driving in every US state." },
      { result: "110° — 130°", meaning: "Mildly reduced but typically still within driving requirements. Schedule a clinical visual field test if reduced from a prior measurement." },
      { result: "90° — 105°", meaning: "Moderately reduced. May not meet driving requirements in some states. Comprehensive exam recommended." },
      { result: "Below 90°", meaning: "Significantly reduced. Can be associated with eye or neurological conditions, or with how the test was taken. See an eye care professional promptly." },
    ],
    whenToSeeDoctor: [
      "Family history of glaucoma — annual visual field testing is recommended",
      "You're over 60 — glaucoma risk rises with age",
      "African American or Hispanic ancestry — both have higher glaucoma risk",
      "You bump into things on one side, miss your turn signals, or feel 'tunnel vision'",
      "You see a curtain or shadow in part of your field of view (possible retinal detachment — urgent)",
      "Sudden severe headache with vision changes (urgent)",
    ],
    accuracy: "Online perimetry is a screening tool, not a diagnostic test. Clinical perimetry (e.g. Humphrey 24-2 visual field) uses a hemispheric bowl with hundreds of test points and strict fixation monitoring — far more sensitive than any consumer test. Use our test to flag concern; use formal perimetry to diagnose. Glaucoma in particular often presents with subtle, focal field defects that home screening cannot reliably detect.",
    preparation: [
      "Test one eye at a time — patch or cover the other eye completely",
      "Keep your gaze locked on the central fixation point throughout",
      "Sit roughly arm's length from the screen at eye level",
      "Test in a quiet, distraction-free environment",
      "If your eyes feel tired, rest 10 minutes before testing",
    ],
    faqs: [
      { q: "What is peripheral vision?", a: "Peripheral vision is everything you can see without looking directly at it — the outer portion of your visual field. It's how you catch movement to the side, navigate crowded spaces, and see traffic approaching from the cross street." },
      { q: "How does glaucoma affect peripheral vision?", a: "Glaucoma damages the optic nerve gradually and almost always starts by eroding the peripheral visual field. By the time central vision is affected, most of the field is already gone. That's why regular comprehensive eye exams matter." },
      { q: "Is online perimetry the same as a Humphrey visual field test?", a: "No. Humphrey perimetry uses a precisely-controlled hemispheric bowl with hundreds of test points and is the clinical gold standard. Our test is a screening tool that flags possible concern for follow-up." },
      { q: "What is a normal visual field?", a: "About 90° temporally, 60° nasally, 60° superior, and 75° inferior in each eye — roughly a 180° total horizontal field with both eyes open." },
      { q: "What does 'tunnel vision' mean?", a: "Tunnel vision is severe loss of the peripheral field with intact central vision. Causes include advanced glaucoma, retinitis pigmentosa, and stroke." },
      { q: "How often should I have a visual field test?", a: "Healthy adults: every 2–4 years as part of a routine eye exam. With glaucoma or family history: at least annually." },
      { q: "Can I drive with reduced peripheral vision?", a: "Each state sets its own minimum. Most require at least 105–140° horizontal field with both eyes open. CDL requires 70° in each eye separately." },
      { q: "Is glaucoma curable?", a: "No — glaucoma is managed, not cured. Eye-pressure-lowering drops, laser treatment, or surgery can slow progression. Vision already lost cannot be restored." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "Glaucoma Research Foundation", url: "https://www.glaucoma.org/", note: "Patient education and treatment resources" },
    ],
    related: [
      { slug: "dmv-vision-test", title: "DMV Vision Test", blurb: "Peripheral vision matters for CDL drivers." },
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Test your central distance vision." },
      { slug: "prescription-vision-test", title: "Prescription Test", blurb: "Estimate refractive correction." },
    ],
    nextStep: { slug: "2020-vision-test", title: "Test your distance vision next", blurb: "A complete screening covers both central and peripheral vision." },
  },

  {
    slug: "prescription-vision-test",
    modalType: "Prescription Vision Test",
    title: "Online Vision Test for Glasses Prescription — Free Refraction Test",
    metaDescription:
      "Free online eye exam for glasses prescription estimation. Get preliminary measurements for nearsightedness, farsightedness, and astigmatism without a prior Rx.",
    h1: "Prescription Vision Test Online",
    intro:
      "Estimate your glasses prescription strength online. No previous prescription required — covers myopia, hyperopia and astigmatism.",
    longDescription:
      "Our prescription vision test simulates the duochrome and refraction techniques used during a professional eye exam to estimate your eyeglass prescription. It produces a preliminary sphere (myopia/hyperopia) and cylinder (astigmatism) estimate that's useful for ordering replacement glasses online or for understanding what to expect at your optometrist's office. The test does not replace an in-person refraction — only a licensed eye care professional can write a legal prescription for glasses or contact lenses.",
    features: ["No Prior Rx", "Astigmatism Check", "Refraction"],
    accent: "test-prescription",
    whyTake: [
      "Estimate your prescription strength without a prior Rx",
      "Decide whether you're nearsighted (myopia), farsighted (hyperopia), or both",
      "Screen for astigmatism (uneven corneal curvature)",
      "Get an approximate baseline before ordering replacement glasses online",
      "Understand what to expect at your next optometrist visit",
    ],
    howItWorks: [
      { heading: "Duochrome test", body: "You view letters on a half-red, half-green background. If letters on red are sharper, you're slightly hyperopic; if green is sharper, slightly myopic. This is the same technique used to fine-tune prescriptions in clinic." },
      { heading: "Astigmatism check", body: "You view a fan of equally-spaced lines. If some lines appear darker or sharper than others, you have astigmatism — the axis of the sharpest line indicates the orientation." },
      { heading: "Estimation", body: "Combining the duochrome and astigmatism results, the test produces an estimated sphere, cylinder, and axis in standard prescription notation." },
    ],
    resultsExplained: [
      { result: "Plano (0.00 D)", meaning: "No correction needed. Distance and near vision should be clear without glasses." },
      { result: "-0.25 to -1.00 D", meaning: "Mild myopia (nearsightedness). Glasses optional for driving and TV." },
      { result: "-1.25 to -3.00 D", meaning: "Moderate myopia. Glasses or contacts recommended for distance." },
      { result: "Below -3.00 D", meaning: "High myopia. Full-time correction usually needed. Regular eye exams important." },
      { result: "+0.25 to +1.00 D", meaning: "Mild hyperopia (farsightedness). May cause eye strain during reading." },
      { result: "Cylinder ≥ -0.75 D", meaning: "Notable astigmatism. Custom toric correction recommended." },
    ],
    whenToSeeDoctor: [
      "You haven't had an eye exam in over two years",
      "Your vision has changed noticeably in the last 6 months",
      "You experience eye strain, headaches, or fatigue after reading or screen work",
      "Distance vision was always good but now isn't",
      "You're over 40 and need to hold things further away to read (presbyopia)",
    ],
    accuracy: "Online refraction is a rough estimate — typically within ±0.50 D of an in-clinic refraction when conditions are good, but with much greater error in some users. Pupil distance (PD), higher-order aberrations, and the binocular balancing that an optometrist performs cannot be measured at home. Use this test to estimate, not to order prescription glasses without professional verification — incorrect prescriptions cause headaches, fatigue, and slowed reflexes.",
    preparation: [
      "Test on a colour-accurate desktop or laptop screen",
      "Sit roughly 20 inches from the screen at eye level",
      "Remove existing glasses for the test (the test measures your uncorrected vision)",
      "Use good even lighting with no glare on the screen",
      "Test each eye separately, then both together",
    ],
    faqs: [
      { q: "Can I get a real glasses prescription online?", a: "In most US states, no. A legal prescription must be issued by a licensed optometrist or ophthalmologist after an in-person exam. A few telehealth providers offer renewal of existing prescriptions for low-risk patients." },
      { q: "What does a prescription look like?", a: "A typical prescription lists sphere (SPH), cylinder (CYL), axis, and sometimes ADD power for reading. Negative SPH means nearsighted, positive means farsighted. Cylinder corrects astigmatism." },
      { q: "Can I order glasses with this online estimate?", a: "Not safely. Online glasses retailers require a valid prescription including your pupillary distance (PD). Get a clinical exam first, then use your written Rx for online orders." },
      { q: "How accurate is online refraction?", a: "Within ±0.50 D for most users under ideal conditions. Pupil distance, higher-order aberrations, and binocular balancing can't be measured at home." },
      { q: "Do I need glasses if my prescription is small?", a: "Prescriptions below ±0.50 D usually don't need correction unless they cause eye strain or affect specific tasks like night driving." },
      { q: "What is astigmatism?", a: "Astigmatism is uneven curvature of the cornea or lens that blurs vision at all distances. It's corrected with cylindrical lenses set at a specific axis." },
      { q: "What's the difference between glasses and contact-lens prescriptions?", a: "They differ in base curve, diameter, and sometimes power. Contacts sit on the eye; glasses sit roughly 12 mm in front of it. You cannot transfer a glasses Rx directly to contacts without a separate fitting." },
      { q: "How often should I update my prescription?", a: "Annually if you're under 18, every 2 years for adults, annually after 60. Sooner if vision changes noticeably." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
    ],
    related: [
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Check distance acuity first." },
      { slug: "near-vision-test", title: "Near Vision Test", blurb: "Test reading vision and presbyopia." },
      { slug: "color-vision-test", title: "Color Vision Test", blurb: "Screen for color blindness." },
    ],
    nextStep: { slug: "near-vision-test", title: "Test your reading vision next", blurb: "Most adults over 40 also need reading correction." },
  },

  {
    slug: "near-vision-test",
    modalType: "Near Vision Test Online",
    title: "Reading Glasses Test Online — Free Near Vision (Jaeger) Test",
    metaDescription:
      "Free near vision test online using Jaeger chart. Test your reading vision and check for presbyopia. Free reading glasses test for adults 40+.",
    h1: "Near Vision & Reading Glasses Test",
    intro:
      "Free reading glasses test using the Jaeger near-vision chart. Screens for presbyopia and helps estimate reading-glass strength.",
    longDescription:
      "The near vision test — also called a Jaeger chart test — measures your ability to read at a normal reading distance of 14 to 16 inches (35 to 40 cm). Adults typically develop presbyopia (age-related loss of near focus) between ages 40 and 50, as the eye's natural lens becomes less flexible. The Jaeger chart shows progressively smaller blocks of text labeled J1 through J11 — passing the J1 line indicates near-vision sharpness equivalent to roughly 20/20 at near distance. Reading-glass prescription strength is typically +1.00 D at age 40–45, rising to +2.50 D at age 60+.",
    features: ["Jaeger Chart", "Presbyopia", "Reading Glasses", "Age 40+"],
    accent: "test-near",
    whyTake: [
      "Detect early presbyopia before reading becomes uncomfortable",
      "Estimate the reading-glass strength you may need",
      "Track changes in near vision year over year",
      "Differentiate presbyopia from other causes of blurry near vision (e.g. uncorrected hyperopia, cataracts)",
      "Confirm whether your current reading glasses still match your needs",
    ],
    howItWorks: [
      { heading: "Distance", body: "Hold your device 14 to 16 inches (about a comfortable reading distance) from your eyes. Don't tilt or angle the screen." },
      { heading: "Reading", body: "Read each block of text from the largest down to the smallest you can read comfortably without strain. Mark the smallest block you read fluently." },
      { heading: "Jaeger scoring", body: "J1 corresponds to roughly 20/20 near vision. J2 is approximately 20/25. J5 is roughly 20/40. If you can't read J1 comfortably and you're over 40, presbyopia is likely." },
    ],
    resultsExplained: [
      { result: "J1 — J2", meaning: "Normal near vision. No reading glasses needed." },
      { result: "J3 — J5", meaning: "Mild presbyopia or uncorrected hyperopia. Reading glasses (+0.75 to +1.50 D) may help." },
      { result: "J6 — J8", meaning: "Moderate near vision loss. Reading glasses (+1.50 to +2.25 D) likely needed." },
      { result: "Cannot read J8", meaning: "Significant near vision impairment. Comprehensive exam recommended." },
    ],
    whenToSeeDoctor: [
      "Reading is comfortable in one eye but blurry in the other",
      "Text appears doubled or distorted at reading distance",
      "Eye strain or headaches after 30 minutes of reading",
      "Sudden change in near vision",
      "You're over 40 and haven't had an eye exam in over 2 years",
    ],
    accuracy: "Online near vision testing is reliable for self-screening when the screen-to-eye distance is correctly held at 14–16 inches and screen brightness is appropriate. It is not a substitute for a clinical near refraction, which determines the exact ADD power needed in reading glasses or progressive lenses.",
    preparation: [
      "Use a tablet or laptop — phones have screens too small for the largest Jaeger blocks",
      "Hold the device exactly 14–16 inches (35–40 cm) from your eyes",
      "Wear your usual distance glasses if you have them",
      "Test in good even lighting",
      "Don't squint or strain — read comfortably or move to the next-larger block",
    ],
    faqs: [
      { q: "What is presbyopia?", a: "Presbyopia is age-related loss of near focusing ability, caused by the eye's natural lens becoming stiffer. It typically begins around age 40 and progresses until about age 65." },
      { q: "When do I need reading glasses?", a: "When holding text at a comfortable distance still leaves it blurry. The typical age range is 40–50, though it varies with prior vision, lighting, and habits." },
      { q: "What strength reading glasses do I need?", a: "Rough rule: +1.00 D at 40, +1.50 D at 45, +2.00 D at 55, +2.50 D at 65. Our test estimates more precisely based on which Jaeger block you can read." },
      { q: "Can I buy reading glasses without a prescription?", a: "In the US, over-the-counter readers (single-power magnifiers) are legal and useful for mild presbyopia. Stronger or specialty correction needs a prescription." },
      { q: "What's the difference between readers and progressives?", a: "Readers correct only near vision. Progressive lenses combine distance, intermediate, and near correction in one lens — useful if you also need distance correction." },
      { q: "Why is reading harder under dim light?", a: "Pupils dilate in low light, which reduces depth of focus and worsens any uncorrected refractive error. Bright, even task lighting helps everyone — especially over 40." },
      { q: "Can I delay needing reading glasses?", a: "No. Presbyopia is a structural change in the lens that cannot be exercised away. Some procedures (monovision LASIK, refractive lens exchange) reduce or delay the need." },
      { q: "What's the difference between hyperopia and presbyopia?", a: "Hyperopia is farsightedness from birth or childhood and affects both distance and near vision. Presbyopia is age-related loss of near focus, separate from refractive hyperopia." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
    ],
    related: [
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Check distance vision with Snellen." },
      { slug: "prescription-vision-test", title: "Prescription Test", blurb: "Estimate full-prescription strength." },
      { slug: "color-vision-test", title: "Color Vision Test", blurb: "Screen for color blindness." },
    ],
    nextStep: { slug: "prescription-vision-test", title: "Estimate your full prescription", blurb: "Combine your near and distance results for a complete picture." },
  },

  {
    slug: "binocular-vision-test",
    modalType: "20/20 Vision Test Online",
    title: "Binocular Vision Test Online — Free Eye Coordination Screening",
    metaDescription:
      "Free binocular vision test online. Check eye coordination, depth perception and stereo vision from home with our free screening.",
    h1: "Binocular Vision Test Online",
    intro:
      "Free binocular vision test that checks how your two eyes work together. Screens for eye-coordination problems and depth perception issues.",
    longDescription:
      "Binocular vision testing assesses how well your two eyes work together to produce a single, fused, three-dimensional image. Problems with binocular vision — even small misalignments — can cause double vision, eye strain, headaches, reduced depth perception, difficulty focusing while reading, and motion sickness. Up to 1 in 5 adults has some form of binocular vision dysfunction; many don't realise their symptoms have a vision-related cause because the underlying alignment problem can be subtle.",
    features: ["Depth Perception", "Eye Coordination", "Fusion"],
    accent: "test-acuity",
    whyTake: [
      "Screen for hidden convergence insufficiency (common cause of reading fatigue)",
      "Check whether your two eyes produce a single fused image at all distances",
      "Assess depth perception (stereopsis) — important for driving and sports",
      "Investigate persistent headaches associated with reading or screen work",
      "Detect intermittent strabismus that may not be visible to others",
    ],
    howItWorks: [
      { heading: "Cover test", body: "You cover and uncover each eye while fixating a target. If the uncovered eye shifts to pick up fixation, the covered eye may be drifting out of alignment." },
      { heading: "Fusion check", body: "Two slightly different images are shown to each eye. Normal binocular vision fuses them into one combined image. Failure to fuse suggests suppression or strabismus." },
      { heading: "Stereo acuity", body: "You're shown random-dot stereograms. Detecting the hidden 3D shape requires both eyes working together — confirms stereopsis is present." },
    ],
    resultsExplained: [
      { result: "Normal fusion + stereo", meaning: "Healthy binocular vision. Both eyes coordinate properly." },
      { result: "Reduced stereo, normal fusion", meaning: "Possible mild binocular weakness or reduced acuity in one eye." },
      { result: "Failure to fuse", meaning: "Suggests strabismus, suppression, or significant refractive imbalance — see an optometrist." },
      { result: "Diplopia (double vision)", meaning: "Active misalignment requiring clinical evaluation, especially if new or sudden." },
    ],
    whenToSeeDoctor: [
      "Sudden onset of double vision (urgent — possible neurological cause)",
      "Persistent headaches after short reading or screen sessions",
      "One eye that turns in, out, up, or down (visible or only intermittent)",
      "Difficulty judging distances when driving or catching a ball",
      "Words appearing to move or jump on the page when reading",
    ],
    accuracy: "Home binocular testing is a screening tool — it detects gross problems but misses subtle phorias, convergence insufficiency, and accommodative dysfunctions that a behavioural optometrist would diagnose with prism bars, near-point convergence testing, and accommodative facility measurement. If you have symptoms of binocular dysfunction, see an optometrist who specialises in vision therapy or binocular vision.",
    preparation: [
      "Sit upright at a comfortable reading distance",
      "Wear your usual corrective lenses",
      "Test in good even lighting",
      "Don't tilt your head — keep both eyes level",
      "Rest if your eyes feel tired before testing",
    ],
    faqs: [
      { q: "What is binocular vision?", a: "Binocular vision is the ability of your two eyes to work together to form a single, fused image with depth perception. It requires both eyes to align, focus, and process visual information in sync." },
      { q: "What causes binocular vision dysfunction?", a: "Causes include small eye-muscle imbalances (phoria), accommodative weakness, head injury, neurological conditions, and uncorrected refractive errors. Some forms are congenital." },
      { q: "Can binocular vision problems be treated?", a: "Yes. Treatments include prism glasses, vision therapy exercises, and occasionally eye-muscle surgery. Vision therapy is highly effective for convergence insufficiency in particular." },
      { q: "What is depth perception?", a: "Depth perception (stereopsis) is the ability to judge distances using subtle differences between what each eye sees. It requires healthy binocular vision in both eyes." },
      { q: "Why do I see double sometimes?", a: "Occasional double vision when tired isn't unusual. Persistent or sudden double vision warrants prompt evaluation — it can have ophthalmologic, neurological, or muscular causes." },
      { q: "Can I drive with binocular vision problems?", a: "Most people can, with corrective lenses or therapy. Severe diplopia or absent stereopsis may affect driving safety and should be evaluated." },
      { q: "Is online binocular testing accurate?", a: "For screening of obvious problems, yes. Subtle phorias and convergence insufficiency need clinical testing with specialised equipment." },
      { q: "How is convergence insufficiency treated?", a: "Vision therapy — supervised eye-movement exercises — is the gold standard treatment for convergence insufficiency, with high success rates in published trials." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "College of Optometrists in Vision Development (COVD)", url: "https://www.covd.org/", note: "Find a developmental optometrist" },
    ],
    related: [
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Check distance acuity per eye." },
      { slug: "near-vision-test", title: "Near Vision Test", blurb: "Test reading-distance vision." },
      { slug: "prescription-vision-test", title: "Prescription Test", blurb: "Estimate refractive correction." },
    ],
    nextStep: { slug: "near-vision-test", title: "Test your reading vision", blurb: "Many binocular issues show up first as reading discomfort." },
  },
];
