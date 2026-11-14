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
    metaDescription: "Free Florida DMV eye test online. Practice the FLHSMV vision screening (20/40 requirement) before your driver's license renewal. Instant results.",
    h1: "Florida DMV Eye Test Online",
    acuityRequirement: "20/40 or better",
    fieldRequirement: "130° horizontal",
    details: "The Florida Highway Safety and Motor Vehicles requires 20/40 visual acuity in either or both eyes. If one eye is 20/200 or worse, the other must be at least 20/40.",
    officialName: "FLHSMV",
    officialUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/",
    passingNote: "Pass: 20/40 in better eye.",
    intro: "Florida combines a standard 20/40 acuity requirement with a strict rule for monocular drivers, and is one of the few states that proactively contacts older drivers with vision retest reminders.",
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
    metaDescription: "Free California DMV vision test online. Practice the CA DMV eye test (20/40 requirement, both eyes) before your appointment. Instant results.",
    h1: "California DMV Vision Test Online",
    acuityRequirement: "20/40 or better (both eyes together)",
    fieldRequirement: "No specific field requirement",
    details: "The California DMV requires 20/40 vision in both eyes together. If using only one eye, 20/40 in that eye is required. Corrective lenses are allowed.",
    officialName: "California DMV",
    officialUrl: "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/vision-requirements/",
    passingNote: "Pass: 20/40 with both eyes (corrective lenses allowed).",
    intro: "California has the largest licensed driver population in the US and strict standards: 20/40 with both eyes together is the bright-line minimum, with referrals to the DMV's Driver Safety branch for anything worse.",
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
    metaDescription: "Free Texas DPS vision test online. Practice the Texas driver's license eye test (20/40 requirement) before your appointment.",
    h1: "Texas DMV Vision Test Online",
    acuityRequirement: "20/40 or better",
    fieldRequirement: "No specific field requirement",
    details: "The Texas Department of Public Safety requires 20/40 visual acuity with both eyes. Drivers requiring correction will receive a 'corrective lenses' restriction.",
    officialName: "Texas DPS",
    officialUrl: "https://www.dps.texas.gov/section/driver-license",
    passingNote: "Pass: 20/40 with both eyes.",
    intro: "Texas applies the standard 20/40 threshold and is one of the more straightforward states — but in-person renewal is required every other cycle, so vision retests come around more often than you might expect.",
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
    metaDescription: "Free New York DMV vision test online. Practice the NY DMV eye test (20/40 requirement, 20/70 with restriction) before your appointment.",
    h1: "New York DMV Vision Test Online",
    acuityRequirement: "20/40 in either or both eyes",
    fieldRequirement: "140° horizontal",
    details: "New York DMV requires 20/40 visual acuity in either or both eyes for an unrestricted license. 20/70 in better eye qualifies for a restricted license.",
    officialName: "New York DMV",
    officialUrl: "https://dmv.ny.gov/driver-license/vision-requirements",
    passingNote: "Pass: 20/40 unrestricted, 20/70 restricted.",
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
    acuityRequirement: "20/40 in each eye or both together",
    fieldRequirement: "60° temporal in each eye",
    details: "The NC DMV requires 20/40 visual acuity in each eye, or in both eyes together. A restricted license is available for drivers with 20/70 vision.",
    officialName: "North Carolina DMV",
    officialUrl: "https://www.ncdot.gov/dmv/license-id/",
    passingNote: "Pass: 20/40 in each eye.",
    intro: "North Carolina pairs the standard 20/40 acuity requirement with a per-eye 60° temporal field minimum — making it one of the few states that test peripheral vision at routine renewal.",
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
    acuityRequirement: "20/40 in better eye",
    fieldRequirement: "120° horizontal, 80° vertical",
    details: "The South Carolina DMV requires 20/40 visual acuity in the better-functioning eye. Drivers with 20/120 may qualify for a restricted license.",
    officialName: "South Carolina DMV",
    officialUrl: "https://www.scdmvonline.com/",
    passingNote: "Pass: 20/40 in better eye, 20/120 restricted.",
    intro: "South Carolina has one of the most lenient restricted-license vision floors at 20/120 in the better eye, with daylight-only and area-restricted license options available.",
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
    acuityRequirement: "20/40 in better eye",
    fieldRequirement: "105° horizontal",
    details: "The Minnesota Driver and Vehicle Services requires 20/40 visual acuity in the better eye for an unrestricted Class D license. A restricted license is available for 20/70 vision.",
    officialName: "Minnesota DVS",
    officialUrl: "https://dps.mn.gov/divisions/dvs/Pages/default.aspx",
    passingNote: "Pass: 20/40 in better eye, 20/70 restricted.",
    intro: "Minnesota requires 20/40 in the better eye plus a 105° horizontal field — one of the stricter peripheral vision standards. Restricted licenses are issued for drivers with 20/41–20/70 vision.",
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
