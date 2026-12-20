// Long-form content config for individual vision test pages.
// Each page renders ~1,500–2,000 words built from these fields plus FAQs and
// outbound authority links — designed to give every URL unique, indexable,
// content describing what each test actually does. Keep every claim accurate.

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
    title: "Free DMV Eye Test Online: Practice the 20/40 Vision Test at Home",
    metaDescription:
      "Practice the DMV vision test at home: letters sized for your screen and distance, down to the 20/40 line many states check. Free, no signup. Practice only.",
    h1: "Free DMV Vision Test Online",
    intro:
      "Practice the DMV eye test at home before your driver's license appointment. Letters are drawn at true size for your screen and distance, so you can see whether you read the 20/40 line. Free, no signup.",
    longDescription:
      "Our free DMV vision test online lets you practice the visual acuity screening required to obtain or renew a US driver's license. The screening is similar in format to the DMV eye screening you'll encounter at your local Department of Motor Vehicles and helps you confirm in advance that you meet your state's minimum requirement — most states require 20/40 vision in at least one eye, with or without corrective lenses. The test also includes CDL vision test preparation for commercial driver candidates, who face stricter 20/40 in each eye plus 70° peripheral vision requirements.",
    features: ["Sized to Your Screen", "20/40 Line", "State Rules", "CDL Facts"],
    accent: "test-dmv",
    whyTake: [
      "Check whether you are likely to meet your state's minimum (usually around 20/40) before you go to the DMV",
      "Avoid a wasted trip — failing the in-person test usually means restarting the renewal process",
      "Read real letters, not a fixed picture — each run shows new random letters, so you can't memorise them",
      "Find out whether you need updated glasses or contacts before your appointment, not after",
      "Practice reading a Snellen-style chart so you know what to expect",
    ],
    howItWorks: [
      { heading: "Step 1 — Size your screen", body: "Hold a bank card or ID card against the screen and resize a box to match it. That tells the test how big a millimetre is on your screen, so letters can be drawn at their true size." },
      { heading: "Step 2 — Choose your distance", body: "Stand 3 m (10 ft), 2 m or 1.5 m from the screen — a tape measure helps. The test sizes each line for that distance, the same way a chart is printed for a fixed distance." },
      { heading: "Step 3 — Read letters with both eyes", body: "Wear the glasses or contacts you drive with. One letter appears at a time; tap it (or have someone tap the letter you call out). Each line has three random letters and you need two right to move to the next, smaller line." },
      { heading: "Step 4 — See where you stopped", body: "The result shows the smallest line you read, in feet (20/40) and metres (6/12), and whether you reached the 20/40 line. Open your state's page to see what that result means where you live." },
    ],
    resultsExplained: [
      { result: "20/20", meaning: "Excellent distance vision. This meets the acuity requirement in virtually every state." },
      { result: "20/30 — 20/40", meaning: "Meets the standard 20/40 requirement in most states. Confirm your state's rule." },
      { result: "20/50 — 20/70", meaning: "Borderline. Some states, such as Illinois, issue a daylight-only license in this range; others require corrective lenses. Check your state." },
      { result: "20/80 — 20/100", meaning: "Restricted license possible in some states. See an optometrist before your DMV visit — updated glasses likely needed." },
      { result: "Worse than 20/100", meaning: "Well below the standards on our state pages. See an eye care professional before your DMV visit." },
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
    accuracy: "Letters are sized from your own screen measurement and chosen distance, using the standard 5-arcminute letter height for 20/20. Results still depend on how carefully you size the screen and measure the distance, and on lighting and screen brightness. The test is designed for practice and self-screening only — it is not a substitute for the official DMV vision exam, which must be taken in person at a DMV office or completed by a licensed eye care professional who signs the DMV's vision report form.",
    preparation: [
      "Take the test in good lighting — even ambient light, no glare on the screen",
      "If you normally wear glasses or contacts for driving, wear them for the test (and bring them to your DMV appointment)",
      "Measure your distance — 3 m (10 ft) is best; a laptop or desktop screen works better than a phone at that distance",
      "Don't lean forward to read letters — stay at the distance you chose",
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
      { q: "Is the DMV vision test the same in every state?", a: "No — minimum acuity, peripheral vision requirement, and restriction options vary. Pick your state from the list below this page's FAQs: we cover Illinois, Florida, California, Texas, New York, North Carolina, South Carolina and Minnesota." },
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
    title: "20/20 Vision Test Online — Free Snellen Chart Eye Test (6/6)",
    metaDescription:
      "Check if you have 20/20 (6/6) vision. Letters are sized to your screen and distance and each eye is tested separately, down to 20/15. Free, about 3 minutes.",
    h1: "20/20 Vision Test Online",
    intro:
      "Check whether you have 20/20 vision with a Snellen-style letter test. You size the test to your own screen first, so letters appear at their true size. Each eye is tested separately; no signup.",
    longDescription:
      "The 20/20 vision test — also called a visual acuity test — measures how clearly you can see at a distance. The fraction 20/20 means you can identify at 20 feet what a person with normal vision identifies at 20 feet. A result of 20/40 means you need to be 20 feet from a letter the average person can see at 40 feet. The Snellen chart, invented by Dutch ophthalmologist Herman Snellen in 1862, is still the best-known way to measure distance visual acuity, and charts based on it are used in eye clinics and DMV screenings.",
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
      { heading: "What a Snellen line measures", body: "On a Snellen-type chart, each line is sized so its letters subtend a set angle at the eye. A 20/20 letter is 5 arcminutes tall at the test distance; a 20/40 letter is twice that. Our test draws the same angles for your screen and distance." },
      { heading: "Per-eye testing", body: "Visual acuity is measured one eye at a time because the brain can compensate for a weak eye when both are open. Covering one eye reveals how each eye performs independently — the most clinically meaningful measure." },
      { heading: "Screen and distance calibration", body: "First you match a box to a bank card so the test knows your screen's real size. Then you choose 3 m, 2 m or 1.5 m. Clinical charts are often read at 6 m (20 ft); the angles are the same, just scaled to your distance." },
      { heading: "Scoring", body: "Each line shows three random letters from the standard Sloan set (C D H K N O R S V Z). Two of three correct passes the line. Your score is the smallest line passed, from 20/100 down to 20/15, for each eye." },
    ],
    resultsExplained: [
      { result: "20/15 or 20/20", meaning: "Excellent or perfect vision. Better than the legal driving threshold in every state." },
      { result: "20/25 — 20/30", meaning: "Mild reduction. Still well within the DMV 20/40 cutoff. Glasses may sharpen things." },
      { result: "20/40", meaning: "The DMV legal threshold. You pass driving requirements but glasses would improve clarity." },
      { result: "20/50 — 20/70", meaning: "Moderately reduced vision. Some states restrict licenses in this range (for example, Illinois issues daylight-only licenses for 20/41–20/70). Schedule an eye exam." },
      { result: "20/80 or worse", meaning: "Significantly reduced vision. See an eye care professional promptly." },
    ],
    whenToSeeDoctor: [
      "Vision in one eye is markedly worse than the other",
      "Letters appear distorted, wavy, or doubled",
      "Sudden change in your acuity from a previous test",
      "Eye strain, headaches, or fatigue after short reading sessions",
      "Difficulty driving at night or trouble with road signs",
    ],
    accuracy: "Accuracy depends mostly on two things you control: sizing the screen carefully and standing at the distance you chose. Brightness, glare and lighting also matter. The test is suitable for self-screening but should not be used to diagnose a visual disorder, prescribe glasses, or replace a comprehensive eye exam by an optometrist or ophthalmologist.",
    preparation: [
      "Use a laptop or desktop for distance testing — at 3 m a phone screen is hard to see and tap",
      "Measure the distance from your eyes to the screen; 3 m (10 ft) is best",
      "Wear your normal corrective lenses if you have them",
      "Test in even, indirect lighting — avoid glare on the screen",
      "Test each eye separately; don't peek with the covered eye",
    ],
    faqs: [
      { q: "What does 20/20 vision actually mean?", a: "20/20 means you can see at 20 feet what a person with normal vision sees at 20 feet. It's not 'perfect' vision — it's average normal. Some people see 20/15 or even 20/10 (sharper than average)." },
      { q: "What does 20/40 vision mean?", a: "You need to be at 20 feet to read what a person with normal vision can read from 40 feet. 20/40 is the line many US state DMV screenings check for driving." },
      { q: "Can I improve my vision to 20/20?", a: "Refractive errors (nearsightedness, farsightedness, astigmatism) can be corrected with glasses, contacts, or LASIK. Eye exercises alone cannot sharpen refractive vision, despite popular claims." },
      { q: "How accurate is an online Snellen chart?", a: "Online testing is reliable for screening when screen size and distance are calibrated. It's not as accurate as a clinical exam with proper refraction. Use it to decide whether you need a comprehensive exam." },
      { q: "What is a Snellen chart?", a: "An eye chart of letters that get smaller line by line, introduced by Dutch ophthalmologist Herman Snellen in 1862. Each line is labelled with the acuity it measures, such as 20/40 or 20/20." },
      { q: "Why do I need to cover one eye?", a: "Your brain blends input from both eyes, so a weak eye is invisible when both are open. Covering each eye separately is the only way to detect imbalance." },
      { q: "Do I need 20/20 vision to drive?", a: "No. The legal threshold in most US states is 20/40 in at least one eye." },
      { q: "What's the difference between 20/20 and 6/6?", a: "Same measurement, different units. 20/20 is feet; 6/6 is metres — both mean normal distance vision." },
      { q: "Can I test my vision with a Snellen chart online?", a: "Yes, for screening — as long as the letters are drawn at the right size for your screen and distance. That's why this test asks you to size your screen with a card first." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "NIH — How the eyes work", url: "https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work" },
    ],
    related: [
      { slug: "near-vision-test", title: "Near Vision Test", blurb: "Test reading vision and presbyopia." },
      { slug: "color-vision-test", title: "Color Vision Test", blurb: "Ishihara-style screening for color blindness." },
      { slug: "dmv-vision-test", title: "DMV Vision Test", blurb: "Practice for your driver's license." },
    ],
    nextStep: { slug: "prescription-vision-test", title: "Check your focus", blurb: "If you didn't reach 20/20, the red-green and astigmatism checks show what may be causing it." },
  },

  {
    slug: "color-vision-test",
    modalType: "Color Vision Test Online",
    title: "Color Blindness Test Online — Free Ishihara-Style Color Vision Test",
    metaDescription:
      "Free color blindness test with 8 Ishihara-style dot plates, drawn fresh every time so answers can't be memorised. Screens for red-green color deficiency.",
    h1: "Color Vision Test Online",
    intro:
      "Free color blindness screening with Ishihara-style dot plates. The number is hidden only by color, and new plates are drawn every time. Takes about 2 minutes.",
    longDescription:
      "Our online color vision test uses Ishihara-style plates — the format introduced in 1917 by Japanese ophthalmologist Dr Shinobu Ishihara — to screen for red-green color deficiency, the most common type (protanopia and deuteranopia and their milder forms). It does not test blue-yellow (tritan) deficiency. Roughly 8% of men and 0.5% of women carry an inherited color vision deficiency. Most discover it during school, but some go undiagnosed until a vision screening for work, military service, aviation, or maritime certification.",
    features: ["Ishihara-Style", "8 Plates", "Red-Green Screening", "New Plates Each Time"],
    accent: "test-color",
    whyTake: [
      "Screen for inherited red-green color deficiency (the most common type)",
      "Pre-screen before a career that requires normal color vision (pilot, marine officer, electrician, certain military roles)",
      "Check children for color vision problems before they affect schoolwork",
      "Detect acquired color vision changes that can signal optic nerve, retinal, or medication-induced issues",
      "Understand whether color vision deficiency might explain difficulties at work or while driving",
    ],
    howItWorks: [
      { heading: "How the plates work", body: "Each plate is a circle of dots. Dots inside the number and dots in the background have similar brightness but different hues along the red–green confusion line, so the number stands out only if you can tell those hues apart." },
      { heading: "Generated fresh every time", body: "Plates are drawn in your browser with random dot layouts and random numbers, so you can't learn the answers. The first plate is a high-contrast demonstration that everyone should be able to read." },
      { heading: "Scoring", body: "You pick the number you see from four choices, or 'No number'. Seven screening plates are scored after the demonstration plate." },
    ],
    resultsExplained: [
      { result: "6 — 7 of 7", meaning: "No sign of red–green deficiency on this screening." },
      { result: "4 — 5 of 7", meaning: "Borderline. Retest with night mode off; if it repeats, ask for a clinical color vision test." },
      { result: "0 — 3 of 7", meaning: "Possible red–green color deficiency. An eye care professional can confirm and classify it." },
      { result: "Demonstration plate missed", meaning: "Result unclear — usually a screen setting such as a color filter. Fix and retake." },
    ],
    whenToSeeDoctor: [
      "Sudden change in your color perception",
      "Color vision differs noticeably between your two eyes",
      "New difficulty distinguishing red from green or blue from yellow",
      "Family history of color blindness with associated eye disease",
      "Career requires certified color vision (pilot, military, electrician)",
    ],
    accuracy: "Screen colors vary from device to device, so an online plate test is a screening, not a diagnosis. Cheap monitors, very dim or very bright rooms, blue-light filters, and Night Shift modes can all distort plate colors and produce false results. For career certification (aviation, military) you must take an in-person, color-calibrated Ishihara test — online results are not accepted as official documentation.",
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
    title: "Peripheral Vision Test Online — Free Visual Field Test at Home",
    metaDescription:
      "Check your side vision one eye at a time: keep your eye on a dot, respond to brief flashes, and see which areas you missed. Free visual field screening at home.",
    h1: "Peripheral Vision Test Online",
    intro:
      "Free visual field test at home: one eye at a time, you watch a centre dot and respond to brief flashes around it. The result shows any missed areas and how much of your field your screen covered. It cannot diagnose glaucoma or any other condition.",
    longDescription:
      "A peripheral vision test — clinically called a visual field test or perimetry — measures the full horizontal and vertical range of what you can see while looking straight ahead. Normal peripheral vision extends roughly 90° temporally (toward the ear), 60° nasally (toward the nose), 60° upward, and 75° downward in each eye. Loss of peripheral vision can be an early sign of glaucoma, a leading cause of irreversible blindness, and can also be associated with retinal detachment, stroke, brain tumor, optic nerve disease, or pituitary adenoma. Glaucoma caught early can often be slowed, but vision already lost cannot be restored. This online test cannot diagnose any condition; only an eye care professional can.",
    features: ["Visual Field Screening", "One Eye at a Time", "Missed-Area Map"],
    accent: "test-peripheral",
    whyTake: [
      "Notice possible side-vision changes early and use them as a prompt to book an eye exam",
      "Detect blind spots (scotomas) you may not be aware of consciously",
      "Confirm you meet the visual field requirement for commercial driving (CDL requires 70° each eye)",
      "Establish a baseline visual field if you have a family history of glaucoma or retinal disease",
      "Investigate new headaches, balance changes, or trouble noticing things in your side vision",
    ],
    howItWorks: [
      { heading: "Size and distance", body: "You size the screen with a bank card and sit 30 cm (12 in) away, so every target's position can be converted into degrees from the centre of your vision." },
      { heading: "Fixation and flashes", body: "With one eye covered, you keep looking at a red centre dot. Small grey targets flash for a fifth of a second at different positions; you press the space bar or tap when you see one. Some rounds have no flash, to check for guessing." },
      { heading: "What you get", body: "For each eye: how many targets you saw, whether misses were grouped in one area, how reliable your answers were, and how many degrees from centre your screen let us test. A screen can't test your full field — so we tell you exactly what was covered." },
    ],
    resultsExplained: [
      { result: "No missed areas", meaning: "No problem found in the part of the field your screen could test." },
      { result: "A few scattered misses", meaning: "Often due to blinking or attention. Retake in a dim, quiet room." },
      { result: "Misses grouped in one area", meaning: "Can be a sign of a visual field problem. Book a comprehensive eye exam with a clinical visual field test." },
      { result: "Several blank rounds marked as seen", meaning: "Result unreliable. Retake, responding only when you're sure." },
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
      "Sit 30 cm (12 in) from a computer screen, centred and at eye level",
      "Test in a quiet, distraction-free environment",
      "If your eyes feel tired, rest 10 minutes before testing",
    ],
    faqs: [
      { q: "What is peripheral vision?", a: "Peripheral vision is everything you can see without looking directly at it — the outer portion of your visual field. It's how you catch movement to the side, navigate crowded spaces, and see traffic approaching from the cross street." },
      { q: "How does glaucoma affect peripheral vision?", a: "Glaucoma damages the optic nerve gradually and almost always starts by eroding the peripheral visual field. By the time central vision is affected, most of the field is already gone. That's why regular comprehensive eye exams matter." },
      { q: "How can I check my peripheral vision at home?", a: "Cover one eye, keep looking at a fixed point, and notice whether targets appear in all directions. This page's test does that in a controlled way: it flashes targets at known angles while you keep your eye on a centre dot, and records which ones you missed." },
      { q: "Is this an Esterman or Humphrey visual field test?", a: "No. Esterman and Humphrey tests are done on clinical perimeters in an eye clinic. This online test is a screening that can flag a reason to get one." },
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
      { slug: "prescription-vision-test", title: "Focus & Astigmatism Test", blurb: "Red-green and astigmatism check." },
    ],
    nextStep: { slug: "2020-vision-test", title: "Test your distance vision next", blurb: "A complete screening covers both central and peripheral vision." },
  },

  {
    slug: "prescription-vision-test",
    modalType: "Prescription Vision Test",
    title: "Do I Need Glasses? Free Online Astigmatism & Focus Test",
    metaDescription:
      "Two checks optometrists use — the red-green duochrome test and an astigmatism dial — one eye at a time. Find out if an eye exam is worth booking. Free.",
    h1: "Do I Need Glasses? Online Focus & Astigmatism Test",
    intro:
      "Check whether your eyes focus clearly, one eye at a time, with the red-green test and an astigmatism dial. It can't give you a prescription — nothing online can — but it can tell you whether an eye exam is worth booking.",
    longDescription:
      "This page uses two simple checks from a professional eye exam. In the red-green (duochrome) test, letters on the red side look sharper if the eye focuses in front of the retina (nearsightedness, or distance glasses that are too weak), and on the green side if it focuses behind it. On the astigmatism dial, lines in some directions look darker when the cornea or lens is unevenly curved. The result tells you which signs appeared — not a prescription. Only a licensed eye care professional can measure and write a prescription for glasses or contacts.",
    features: ["Red-Green Test", "Astigmatism Dial", "Each Eye"],
    accent: "test-prescription",
    whyTake: [
      "Find out whether blurry vision might be a focusing problem that glasses can fix",
      "Spot signs of astigmatism (uneven corneal curvature)",
      "Check whether your current glasses still seem right",
      "Decide whether an eye exam is worth booking now",
    ],
    howItWorks: [
      { heading: "Red-green (duochrome) test", body: "You compare letters on a red and a green background with one eye covered. Red light focuses slightly further back in the eye than green, so if red letters look sharper the eye is focusing in front of the retina (nearsighted, or under-corrected); if green looks sharper, behind it." },
      { heading: "Astigmatism dial", body: "You look at a fan of lines in different directions. With astigmatism, lines in some directions look darker or sharper than others." },
      { heading: "Your result", body: "You see which signs appeared for each eye and what they usually mean. There are no prescription numbers, because a prescription can't be measured on a screen." },
    ],
    resultsExplained: [
      { result: "Red and green equal, dial even", meaning: "No sign of a focusing error on these checks." },
      { result: "Red side sharper", meaning: "Possible nearsightedness, or distance glasses that are too weak." },
      { result: "Green side sharper", meaning: "Possible farsightedness, or glasses that are too strong." },
      { result: "Some dial lines darker", meaning: "Possible astigmatism." },
    ],
    whenToSeeDoctor: [
      "You haven't had an eye exam in over two years",
      "Your vision has changed noticeably in the last 6 months",
      "You experience eye strain, headaches, or fatigue after reading or screen work",
      "Distance vision was always good but now isn't",
      "You're over 40 and need to hold things further away to read (presbyopia)",
    ],
    accuracy: "These checks can show signs of a focusing error, but they can't measure one. Screen colors, lighting and how you hold your head all affect them. A prescription needs an eye exam — wearing the wrong strength can cause headaches and eye strain.",
    preparation: [
      "Sit about 1.5 m (5 ft) from the screen",
      "Test without glasses to see if you might need them — or with them to check they're still right",
      "Turn off night mode and color filters",
      "Use even lighting with no glare on the screen",
      "Cover one eye at a time without pressing on it",
    ],
    faqs: [
      { q: "Can I get a real glasses prescription online?", a: "In most US states, no. A legal prescription must be issued by a licensed optometrist or ophthalmologist after an in-person exam. A few telehealth providers offer renewal of existing prescriptions for low-risk patients." },
      { q: "What does a prescription look like?", a: "A typical prescription lists sphere (SPH), cylinder (CYL), axis, and sometimes ADD power for reading. Negative SPH means nearsighted, positive means farsighted. Cylinder corrects astigmatism." },
      { q: "Can I order glasses with this online estimate?", a: "Not safely. Online glasses retailers require a valid prescription including your pupillary distance (PD). Get a clinical exam first, then use your written Rx for online orders." },
      { q: "Can an online test tell me my prescription?", a: "No. Tests that print a prescription from a few screen questions are guessing. This page shows signs of focusing problems so you know whether to book an eye exam." },
      { q: "How do I know if I need glasses?", a: "Common signs are squinting at distance, blurry road signs or TV, eye strain or headaches after screen work, and holding things further away to read. If this test flags anything, or you notice these signs, book an eye exam." },
      { q: "Do I need glasses if my prescription is small?", a: "Prescriptions below ±0.50 D usually don't need correction unless they cause eye strain or affect specific tasks like night driving." },
      { q: "What is astigmatism?", a: "Astigmatism is uneven curvature of the cornea or lens that blurs vision at all distances. It's corrected with cylindrical lenses set at a specific axis." },
      { q: "What's the difference between glasses and contact-lens prescriptions?", a: "They differ in base curve, diameter, and sometimes power. Contacts sit on the eye; glasses sit roughly 12 mm in front of it. You cannot transfer a glasses Rx directly to contacts without a separate fitting." },
      { q: "How often should I have an eye exam?", a: "The American Optometric Association recommends an exam at least every two years for adults 18–64 and every year from 65, and sooner if your vision changes." },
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
    title: "Presbyopia & Reading Glasses Test Online — Free, on Your Phone",
    metaDescription:
      "Do you need reading glasses? Read letters sized for 40 cm on your phone to check near vision and early presbyopia. Free, about 2 minutes, no signup.",
    h1: "Near Vision & Reading Glasses Test",
    intro:
      "Free reading glasses test that works on your phone. Letters are drawn at true size for 40 cm (16 in), the usual reading distance, so you can see how small you can read and whether presbyopia may be starting.",
    longDescription:
      "A near vision test measures how small you can read at a normal reading distance of about 40 cm (16 in). Most adults notice presbyopia — age-related loss of near focus — in their 40s, as the eye's natural lens becomes less flexible. This test shows letters sized for 40 cm and reports your near acuity in Snellen terms (for example 20/40 at 40 cm). Small print that was once easy getting hard to read, especially in dim light, is the classic early sign.",
    features: ["Works on Phones", "Presbyopia Check", "Reading Glasses", "Age 40+"],
    accent: "test-near",
    whyTake: [
      "Detect early presbyopia before reading becomes uncomfortable",
      "Check whether reading glasses might help before you buy a pair",
      "Track changes in near vision year over year",
      "Differentiate presbyopia from other causes of blurry near vision (e.g. uncorrected hyperopia, cataracts)",
      "Confirm whether your current reading glasses still match your needs",
    ],
    howItWorks: [
      { heading: "Size your screen", body: "Match a box to a bank card so the test knows your screen's real size. On a phone this takes a few seconds." },
      { heading: "Hold at 40 cm", body: "Hold the phone 40 cm (16 in) from your eyes — about the length of a sheet of A3 paper. Don't tilt the screen." },
      { heading: "Read the letters", body: "One letter at a time, from 20/100 size down to 20/20. Three random letters per line; two right passes the line. Your result is the smallest line passed." },
    ],
    resultsExplained: [
      { result: "20/20 — 20/30 at 40 cm", meaning: "Comfortable near vision on this screening." },
      { result: "20/40 at 40 cm", meaning: "Usually fine for everyday print; small print may be tiring." },
      { result: "20/50 — 20/70 at 40 cm", meaning: "Small print is hard. Common with presbyopia — reading glasses often help. An eye exam confirms the strength." },
      { result: "Worse than 20/70 at 40 cm", meaning: "Reading is significantly affected. Book an eye exam." },
    ],
    whenToSeeDoctor: [
      "Reading is comfortable in one eye but blurry in the other",
      "Text appears doubled or distorted at reading distance",
      "Eye strain or headaches after 30 minutes of reading",
      "Sudden change in near vision",
      "You're over 40 and haven't had an eye exam in over 2 years",
    ],
    accuracy: "Online near vision testing works for self-screening when the screen is sized carefully and held at 40 cm. It is not a substitute for a clinical near refraction, which determines the exact ADD power needed in reading glasses or progressive lenses.",
    preparation: [
      "Use a phone or tablet — it's easy to hold at reading distance",
      "Hold the device 40 cm (16 in) from your eyes; measure once with a ruler",
      "Wear your usual distance glasses if you have them",
      "Test in good even lighting",
      "Don't squint or strain — read comfortably or move to the next-larger block",
    ],
    faqs: [
      { q: "What is presbyopia?", a: "Presbyopia is age-related loss of near focusing ability, caused by the eye's natural lens becoming stiffer. It typically begins around age 40 and progresses until about age 65." },
      { q: "When do I need reading glasses?", a: "When holding text at a comfortable distance still leaves it blurry. The typical age range is 40–50, though it varies with prior vision, lighting, and habits." },
      { q: "What strength reading glasses do I need?", a: "Strength usually rises with age through the 40s and 50s, but the right power depends on your eyes and your reading distance. An eye exam gives the exact strength; this test only tells you whether near vision is reduced." },
      { q: "Can I test for reading glasses on my phone?", a: "Yes. This test is designed for phones: size the screen with a card, hold it 40 cm away, and read letters down to the smallest you can." },
      { q: "What is a presbyopia test?", a: "Any check of how well you focus up close. Clinics use a near reading card; this page uses letters drawn at true size for 40 cm on your screen." },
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
      { slug: "prescription-vision-test", title: "Focus & Astigmatism Test", blurb: "Red-green and astigmatism check." },
      { slug: "binocular-vision-test", title: "Binocular Vision Test", blurb: "Tired eyes or moving words when reading? Check eye teaming." },
    ],
    nextStep: { slug: "prescription-vision-test", title: "Check your focus", blurb: "See whether blur at a distance may be a focusing problem." },
  },

  {
    slug: "binocular-vision-test",
    modalType: "Binocular Vision Test",
    title: "Binocular Vision Test Online — Free Eye Teaming & Double Vision Check",
    metaDescription:
      "Four guided checks of how your eyes work together: dominant eye, pen convergence test, double vision and reading comfort. Free, about 3 minutes.",
    h1: "Binocular Vision Test Online",
    intro:
      "Free guided binocular vision screening: find your dominant eye, do the pen test for convergence, and check for double vision and reading symptoms. You get clear reasons to see an eye care professional, or reassurance.",
    longDescription:
      "Binocular vision testing assesses how well your two eyes work together to produce a single, fused, three-dimensional image. Problems with binocular vision — even small misalignments — can cause double vision, eye strain, headaches, reduced depth perception, difficulty focusing while reading, and motion sickness. Many don't realise their symptoms have a vision-related cause because the underlying alignment problem can be subtle.",
    features: ["Dominant Eye", "Pen Convergence Test", "Double Vision Check"],
    accent: "test-acuity",
    whyTake: [
      "Screen for hidden convergence insufficiency (common cause of reading fatigue)",
      "Check whether your two eyes produce a single fused image at all distances",
      "Find out which eye is dominant",
      "Investigate persistent headaches associated with reading or screen work",
    ],
    howItWorks: [
      { heading: "Dominant eye", body: "Look through a gap between your hands at a distant object, then close each eye in turn. The eye that keeps the object in the gap is your dominant eye." },
      { heading: "Pen convergence test", body: "Bring a pen tip slowly toward your nose and note where it turns double. Eye care professionals call this the near point of convergence; a point further than about 10 cm is a common finding in convergence insufficiency." },
      { heading: "Double vision and reading comfort", body: "Two short questions about double vision and symptoms such as tired eyes, headaches or moving words when reading." },
    ],
    resultsExplained: [
      { result: "Pen stays single closer than 10 cm, no symptoms", meaning: "No sign of an eye-teaming problem on this screening." },
      { result: "Pen doubles further than 10 cm", meaning: "Possible reduced convergence. An optometrist can test for convergence insufficiency." },
      { result: "Frequent double vision", meaning: "Book an eye exam to check eye alignment." },
      { result: "New double vision", meaning: "See an eye doctor promptly; get emergency care if it is sudden or comes with other symptoms." },
    ],
    whenToSeeDoctor: [
      "Sudden onset of double vision (urgent — possible neurological cause)",
      "Persistent headaches after short reading or screen sessions",
      "One eye that turns in, out, up, or down (visible or only intermittent)",
      "Difficulty judging distances when driving or catching a ball",
      "Words appearing to move or jump on the page when reading",
    ],
    accuracy: "This is a guided screening — it can flag obvious problems but misses subtle ones that an optometrist measures with prisms and other clinical tests. If you have symptoms of binocular dysfunction, see an optometrist who specialises in vision therapy or binocular vision.",
    preparation: [
      "Have a pen and a ruler or tape measure ready",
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
      { q: "What is a normal near point of convergence?", a: "Clinical references put a normal near point of convergence at roughly 6–10 cm from the nose. A point further away can be a sign of convergence insufficiency." },
      { q: "How is convergence insufficiency treated?", a: "Office-based vision therapy with an optometrist is an established treatment; your eye care professional will advise what suits you." },
    ],
    outboundLinks: [
      ...COMMON_AUTHORITY_LINKS,
      { label: "College of Optometrists in Vision Development (COVD)", url: "https://www.covd.org/", note: "Find a developmental optometrist" },
    ],
    related: [
      { slug: "2020-vision-test", title: "20/20 Vision Test", blurb: "Check distance acuity per eye." },
      { slug: "near-vision-test", title: "Near Vision Test", blurb: "Test reading-distance vision." },
      { slug: "prescription-vision-test", title: "Focus & Astigmatism Test", blurb: "Red-green and astigmatism check." },
    ],
    nextStep: { slug: "near-vision-test", title: "Test your reading vision", blurb: "Many binocular issues show up first as reading discomfort." },
  },
];
