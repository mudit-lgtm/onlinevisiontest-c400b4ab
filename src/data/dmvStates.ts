// State-specific DMV vision test pages. Each generates its own indexable URL
// with long-form, keyword-rich content for SEO.

export interface DmvFAQ { q: string; a: string }

export interface DmvStateConfig {
  slug: string;          // /<slug>
  state: string;
  abbr: string;
  title: string;
  metaDescription: string;
  h1: string;
  acuityRequirement: string;
  fieldRequirement: string;
  details: string;
  officialName: string;
  officialUrl: string;
  passingNote: string;

  // Long-form additions
  intro: string;
  renewalCycle: string;        // how often you must retest
  seniorRules: string;         // age-related rules
  restrictions: string[];      // bullet list of license restriction options
  bookingTips: string[];
  faqs: DmvFAQ[];
  outboundLinks: { label: string; url: string }[];
}

const sharedFaqs = (state: string): DmvFAQ[] => [
  { q: `Can I take the ${state} DMV vision test online?`, a: `No. The official ${state} DMV vision test must be completed in person at a DMV office, or by a licensed eye care professional who signs the state's vision report form. This online test is for practice and self-screening only.` },
  { q: `What happens if I fail my ${state} DMV vision test?`, a: `You'll be referred to a licensed optometrist or ophthalmologist for a comprehensive eye exam. They'll prescribe corrective lenses if needed and complete the vision form for the ${state} DMV.` },
  { q: `Do I need to bring my glasses to the ${state} DMV?`, a: `Yes. If you wear glasses or contacts to drive, bring them — and wear them during your vision screening. Your license will then carry a "corrective lenses" restriction (Code B in most states).` },
  { q: `How often does ${state} retest vision at license renewal?`, a: `Vision is rechecked at every in-person renewal, typically every 4–8 years depending on your age and license class. Mail or online renewals usually do not require a vision retest unless flagged.` },
  { q: `What if I have vision in only one eye in ${state}?`, a: `Monocular drivers can still qualify for a regular license in ${state} provided the working eye meets the state's acuity requirement and peripheral vision is adequate. A restriction may apply.` },
];

const sharedOutbound = [
  { label: "American Academy of Ophthalmology", url: "https://www.aao.org/eye-health" },
  { label: "AAA — Senior Driver Vision Resources", url: "https://seniordriving.aaa.com/" },
  { label: "National Eye Institute", url: "https://www.nei.nih.gov/learn-about-eye-health" },
];

export const dmvStates: DmvStateConfig[] = [
  {
    slug: "illinois-dmv-vision-test",
    state: "Illinois", abbr: "IL",
    title: "Illinois DMV Eye Test: Free Online Vision Practice (20/40)",
    metaDescription: "Practice the Illinois DMV vision test online free. IL requires 20/40 for an unrestricted license (20/41–20/70 is daylight-only). Not an official test.",
    h1: "Illinois DMV Vision Test Online — Free Practice",
    acuityRequirement: "20/40 or better (both eyes together, with or without corrective lenses)",
    fieldRequirement: "140° horizontal",
    details: "Illinois requires binocular (both eyes) visual acuity of 20/40 or better for an unrestricted license. If you need glasses or contacts to reach 20/40, your license is limited to driving while wearing them. A result between 20/41 and 20/70 results in a license limited to daytime driving.",
    officialName: "Illinois Secretary of State",
    officialUrl: "https://www.ilsos.gov/departments/drivers/",
    passingNote: "Pass: 20/40 or better for an unrestricted license. 20/41 to 20/70 results in a daytime-driving-only license. Worse than 20/70 requires an eye exam.",
    intro: "Illinois requires 20/40 or better vision (both eyes together) for an unrestricted driver's license, with a daylight-only license available for results from 20/41 to 20/70. Use this free practice test to see where you stand before your Secretary of State appointment.",
    renewalCycle: "Every 4 years; drivers 75+ must renew in person and pass the vision test at every renewal.",
    seniorRules: "Renewal schedules and in-person vision checks depend on your age. Check the Illinois Secretary of State website for the current schedule.",
    restrictions: [
      "Code A — Corrective lenses required",
      "Code B — Daylight driving only (for 20/41–20/70 vision)",
      "Code F — Outside mirror required (for monocular drivers)",
      "Code S — Mechanical aid required",
    ],
    bookingTips: [
      "Schedule renewals at smaller DMV facilities — Chicago locations can have multi-hour waits",
      "Bring an updated vision-specialist report if you've had recent eye surgery",
      "Arrive earlier in the day — eye fatigue late in the day can cost you a line of acuity",
    ],
    faqs: [
      ...sharedFaqs("Illinois"),
      { q: "What vision do I need to pass the Illinois driver's license eye test?", a: "Illinois requires 20/40 or better with both eyes for an unrestricted license. If your vision is between 20/41 and 20/70, you may receive a daylight-only license. Worse than 20/70 requires an exam by an eye care professional." },
      { q: "Can I take the Illinois DMV vision test online?", a: "No. The official vision screening is done in person or by a licensed eye care professional. This page is for practice and self-screening only." },
    ],
    outboundLinks: sharedOutbound,
  },
  {
    slug: "florida-dmv-vision-test",
    state: "Florida", abbr: "FL",
    title: "Florida DMV Eye Test Online — Free FL Vision Test Practice",
    metaDescription: "Free Florida DMV eye test online. Practice the FLHSMV vision screening (20/40 screening standard) before your driver's license renewal. Instant results.",
    h1: "Florida DMV Eye Test Online",
    acuityRequirement: "20/40 on the screening (state minimum standard is 20/70, with or without lenses)",
    fieldRequirement: "130° horizontal",
    details: "Florida's driver license vision screening refers anyone reading below 20/40 to an eye specialist. The state's minimum visual acuity standard is 20/70 in either eye or both eyes together, with or without corrective lenses. If one eye is blind or 20/200 or worse, the other eye must be 20/40 or better.",
    officialName: "FLHSMV",
    officialUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/",
    passingNote: "Pass: 20/40 on the screening. Below 20/40 you are referred to an eye specialist; the state minimum is 20/70.",
    intro: "Florida screens vision at the driver license service center and refers anyone below 20/40 to an eye specialist. Its minimum standard is 20/70, with a stricter rule if one eye is blind or 20/200 or worse.",
    renewalCycle: "Every 8 years (drivers under 80); every 6 years for drivers 80+, with a mandatory vision retest at every renewal.",
    seniorRules: "Drivers 80 and older must pass a vision test at every renewal — accepted from an eye care professional within the last 6 months or done at the DMV.",
    restrictions: [
      "Restriction A — Corrective lenses required",
      "Restriction B — Outside rearview mirror",
      "Restriction Y — Daylight driving only",
      "Restriction P — Restricted to ZIP code or specific area",
    ],
    bookingTips: [
      "Florida accepts vision exam reports from optometrists or ophthalmologists — submit Form HSMV 72010",
      "Online vision-form upload is available via the FLHSMV portal",
      "Tax collector offices issue licenses in Florida — locations vary in wait times",
    ],
    faqs: sharedFaqs("Florida"),
    outboundLinks: sharedOutbound,
  },
  {
    slug: "california-dmv-vision-test",
    state: "California", abbr: "CA",
    title: "California DMV Vision Test Online — Free CA Eye Test Practice",
    metaDescription: "Free California DMV vision test online. Practice the CA DMV eye test (20/40 vision standard) before your appointment. Instant results.",
    h1: "California DMV Vision Test Online",
    acuityRequirement: "20/40 with both eyes together, and 20/40 in one eye with at least 20/70 in the other (with or without lenses)",
    fieldRequirement: "No specific field requirement",
    details: "The California DMV's vision screening standard is 20/40 with both eyes together, and 20/40 in one eye and at least 20/70 in the other, with or without corrective lenses. If you fail the screening, you are referred to a vision specialist who completes a Report of Vision Examination (DL 62).",
    officialName: "California DMV",
    officialUrl: "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/vision-requirements/",
    passingNote: "Pass: 20/40 with both eyes together, and 20/40 in one eye with at least 20/70 in the other.",
    intro: "California screens every new and renewing applicant. The standard is 20/40 with both eyes together, and 20/40 in one eye with at least 20/70 in the other. Applicants who fail are referred to a vision specialist.",
    renewalCycle: "Every 5 years. Drivers 70+ must renew in person — vision tested every renewal.",
    seniorRules: "Drivers 70 and older must renew in person and pass a vision screening every renewal cycle.",
    restrictions: [
      "Restriction 1 — Corrective lenses",
      "Restriction 35 — Mirror on left side",
      "Restriction 42 — No freeway driving",
      "Restriction 43 — Daylight driving only",
    ],
    bookingTips: [
      "Use the DMV NOW kiosks for renewals when eligible (skips lines)",
      "California accepts Form DL 62 (Report of Vision Examination) from an eye care professional",
      "Schedule appointments online — walk-ins can wait over 2 hours in major metros",
    ],
    faqs: sharedFaqs("California"),
    outboundLinks: sharedOutbound,
  },
  {
    slug: "texas-dmv-vision-test",
    state: "Texas", abbr: "TX",
    title: "Texas DMV Vision Test Online — Free TX DPS Eye Test Practice",
    metaDescription: "Free Texas DPS vision test online. Practice the Texas driver's license eye test before your appointment.",
    h1: "Texas DMV Vision Test Online",
    acuityRequirement: "Per the Texas DPS standard (check Texas DPS for the current rule)",
    fieldRequirement: "See Texas DPS",
    details: "The Texas Department of Public Safety gives applicants a simple vision test. Applicants who do not meet the DPS acuity standard are referred to an eye specialist; check Texas DPS for the current standard. Drivers requiring correction will receive a 'corrective lenses' restriction.",
    officialName: "Texas DPS",
    officialUrl: "https://www.dps.texas.gov/section/driver-license",
    passingNote: "Pass: meet the Texas DPS acuity standard. Otherwise you are referred to an eye specialist.",
    intro: "Texas gives a simple vision test at license exams and refers applicants who do not meet the DPS acuity standard to an eye specialist. Check Texas DPS for the current standard before your appointment.",
    renewalCycle: "Every 8 years, but in-person renewal (with vision retest) is required every other cycle.",
    seniorRules: "Drivers 79+ renew every 6 years, in person, with mandatory vision retest. 85+ renew every 2 years.",
    restrictions: [
      "Restriction A — Corrective lenses",
      "Restriction B — Licensed operator 21+ in passenger seat",
      "Restriction F — Outside mirror",
      "Restriction L — Vehicle without air brakes (CDL)",
    ],
    bookingTips: [
      "Schedule via the Texas.gov appointment system — walk-ins often wait 1–3 hours",
      "Mega centers in DFW, Houston, Austin and San Antonio process faster than smaller offices",
      "Texas accepts a Vision Statement (DL-63) from any licensed eye care professional",
    ],
    faqs: sharedFaqs("Texas"),
    outboundLinks: sharedOutbound,
  },
  {
    slug: "ny-dmv-vision-test",
    state: "New York", abbr: "NY",
    title: "NY DMV Vision Test Online — Free New York Eye Test Practice",
    metaDescription: "Free New York DMV vision test online. Practice the NY DMV eye test (20/40 requirement) before your appointment.",
    h1: "New York DMV Vision Test Online",
    acuityRequirement: "20/40 in either or both eyes (with or without lenses)",
    fieldRequirement: "140° horizontal binocular (applies if vision is 20/41–20/70)",
    details: "New York DMV requires visual acuity of at least 20/40 (Snellen) in either or both eyes, with or without corrective lenses. If your corrected vision is less than 20/40 but not less than 20/70, you must submit an Eye Test Report for Medical Review (MV-80L), whose standard includes a horizontal binocular field of vision of at least 140 degrees.",
    officialName: "New York DMV",
    officialUrl: "https://dmv.ny.gov/driver-license/vision-requirements",
    passingNote: "Pass: 20/40 in either or both eyes. 20/41 to 20/70 requires a Medical Review (MV-80L).",
    intro: "New York stands out by accepting MV-619 vision reports from over 30 partner retailers — you can complete your vision test at most chain eye-care retailers and have results transmitted electronically to the DMV.",
    renewalCycle: "Every 8 years; vision retest at every renewal, but most can be completed at participating eye doctors or retailers and uploaded.",
    seniorRules: "No additional age-based restrictions, but doctors are encouraged to report drivers with vision concerns.",
    restrictions: [
      "Restriction B — Corrective lenses",
      "Restriction C — Mechanical aid",
      "Restriction D — Prosthetic aid",
      "Restriction E — Automatic transmission",
    ],
    bookingTips: [
      "Use the NY DMV's online vision registry — submit MV-619 electronically through your eye doctor",
      "Walk-in vision tests at the DMV are still available but slower",
      "Sign-up is free for the DMV's online vision registry partners",
    ],
    faqs: sharedFaqs("New York"),
    outboundLinks: sharedOutbound,
  },
  {
    slug: "nc-dmv-vision-test",
    state: "North Carolina", abbr: "NC",
    title: "NC DMV Vision Test Online — Free North Carolina Eye Test Practice",
    metaDescription: "Free North Carolina DMV vision test online. Practice the NCDMV eye test (20/40 requirement) before your appointment.",
    h1: "North Carolina DMV Vision Test Online",
    acuityRequirement: "20/40 or better in either eye or both eyes together",
    fieldRequirement: "See NCDMV for current rules",
    details: "Under NCDMV rules, an unrestricted license requires visual acuity of 20/40 or better in either eye or both eyes together. If your acuity is worse than 20/40, your license is restricted to require corrective lenses.",
    officialName: "North Carolina DMV",
    officialUrl: "https://www.ncdot.gov/dmv/license-id/",
    passingNote: "Pass: 20/40 or better in either eye or both eyes together (corrective-lenses restriction if needed).",
    intro: "North Carolina requires 20/40 or better in either eye or both eyes together for an unrestricted license, and adds a corrective-lenses restriction if your acuity is worse than 20/40.",
    renewalCycle: "Every 8 years (drivers under 66); every 5 years for drivers 66+.",
    seniorRules: "Drivers 66+ renew every 5 years; in-person vision retest at every renewal.",
    restrictions: [
      "Restriction 1 — Corrective lenses",
      "Restriction 2 — Mechanical aid",
      "Restriction 3 — Prosthetic aid",
      "Restriction 5 — Outside mirror",
    ],
    bookingTips: [
      "Walk-in renewals accepted at most NCDMV offices but wait times vary",
      "Bring DL-77B vision form if completed by an eye care professional",
      "Use online appointment tool at ncdot.gov/dmv",
    ],
    faqs: sharedFaqs("North Carolina"),
    outboundLinks: sharedOutbound,
  },
  {
    slug: "sc-dmv-vision-test",
    state: "South Carolina", abbr: "SC",
    title: "SC DMV Vision Test Online — Free South Carolina Eye Test Practice",
    metaDescription: "Free South Carolina DMV vision test online. Practice the SCDMV eye test (20/40 requirement) before your appointment. Instant results.",
    h1: "South Carolina DMV Vision Test Online",
    acuityRequirement: "20/40 or better (SCDMV screening)",
    fieldRequirement: "See SCDMV for current rules",
    details: "The SCDMV vision screening determines whether you have 20/40 vision or better. If you do not, an eye care professional must examine you. If lenses or treatment improve your sight, you may qualify for a license that requires you to wear corrective lenses while driving.",
    officialName: "South Carolina DMV",
    officialUrl: "https://www.scdmvonline.com/",
    passingNote: "Pass: 20/40 or better on the SCDMV screening. Otherwise you are referred to an eye care professional.",
    intro: "South Carolina screens vision at the SCDMV and checks for 20/40 or better. Applicants who do not meet it are referred to an eye care professional and may qualify for a corrective-lenses license if their vision can be improved.",
    renewalCycle: "Every 8 years; vision retest at every in-person renewal.",
    seniorRules: "Drivers 65+ must renew every 5 years instead of 8, with in-person vision retest.",
    restrictions: [
      "A — Corrective lenses",
      "B — Outside mirror",
      "C — Mechanical aid",
      "F — Daylight only",
    ],
    bookingTips: [
      "Skip-the-line online check-in available at most SCDMV branches",
      "Bring DL-9 vision certification from an eye care professional",
      "Coastal counties (Charleston, Myrtle Beach) have longer waits in tourist season",
    ],
    faqs: [
      ...sharedFaqs("South Carolina"),
      { q: "Are there answers for the SC DMV eye test?", a: "There is no answer key. The SCDMV screening checks whether you have 20/40 vision or better by having you read letters or symbols. Practice here to get comfortable, but the official screening is done at the SCDMV." },
      { q: "What happens if I fail the SC DMV eye test?", a: "You are referred to an eye care professional. If glasses or treatment improve your vision to the standard, you may qualify for a license that requires you to wear corrective lenses while driving." },
    ],
    outboundLinks: sharedOutbound,
  },
  {
    slug: "mn-dmv-vision-test",
    state: "Minnesota", abbr: "MN",
    title: "MN DMV Eye Test Practice — Free Minnesota Vision Test Online",
    metaDescription: "Free Minnesota DMV eye test practice online. Practice the MN DVS vision screening (20/40 requirement) before your appointment.",
    h1: "Minnesota DMV Eye Test Practice",
    acuityRequirement: "20/40 or better in either one usable eye or both eyes together (with or without correction)",
    fieldRequirement: "105° horizontal",
    details: "Minnesota Driver and Vehicle Services requires vision of at least 20/40 (with or without correction) in either one usable eye or both eyes together, and peripheral vision of at least 105 degrees. If you do not meet these standards, you must see an eye doctor and submit a Vision Report.",
    officialName: "Minnesota DVS",
    officialUrl: "https://dps.mn.gov/divisions/dvs/Pages/default.aspx",
    passingNote: "Pass: 20/40 or better (with or without correction) and 105° peripheral vision.",
    intro: "Minnesota requires 20/40 vision (with or without correction) in either one usable eye or both eyes together, plus at least 105° of peripheral vision. If you do not meet these standards, you must submit a vision report from an eye doctor.",
    renewalCycle: "Every 4 years; in-person renewal with vision retest required every 8 years (every other cycle).",
    seniorRules: "No mandatory age-based retesting, but DVS may require periodic vision recertification for drivers with documented issues.",
    restrictions: [
      "B — Corrective lenses",
      "D — Daylight driving only",
      "E — No freeway driving",
      "F — Outside mirror",
    ],
    bookingTips: [
      "Use the MN DVS pre-application online to speed in-person renewal",
      "Eye care professionals submit Form PS33203 to certify vision",
      "Twin Cities exam stations are busiest Mondays — prefer mid-week appointments",
    ],
    faqs: sharedFaqs("Minnesota"),
    outboundLinks: sharedOutbound,
  },
];
