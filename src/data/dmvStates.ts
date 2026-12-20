// State-specific DMV vision pages.
//
// Every fact on these pages must come from the state's own DMV/agency pages,
// forms, statutes or administrative rules, listed in `sources` for that state.
// Do not add shared/templated copy: each page must carry information that is
// specific to its state. If a fact cannot be verified, leave it out.

export interface DmvFAQ { q: string; a: string }
export interface ResultBand { result: string; meaning: string }
export interface StateForm { code: string; name: string; use: string }
export interface SourceLink { label: string; url: string }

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
  intro: string;
  renewalCycle: string;
  seniorRules: string;
  resultGuide: ResultBand[];     // what a given acuity result means in this state
  forms: StateForm[];            // official forms an eye doctor or driver uses
  practicalSteps: string[];      // state-specific steps for passing / renewing
  faqs: DmvFAQ[];
  sources: SourceLink[];         // official sources for the facts on the page
  lastVerified: string;
}

export const dmvStates: DmvStateConfig[] = [
  {
    slug: "illinois-dmv-vision-test",
    state: "Illinois", abbr: "IL",
    title: "Illinois DMV Eye Test: 20/40 Rule, Daylight-Only Range & Practice",
    metaDescription: "Illinois requires 20/40 (both eyes) for an unrestricted license; 20/41–20/70 means daylight-only. Field, senior renewal rules and a free practice test.",
    h1: "Illinois DMV Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 or better (both eyes together, with or without corrective lenses)",
    fieldRequirement: "140° binocular, or 70° temporal + 35° nasal in one eye",
    details: "Under Illinois Administrative Code Title 92, Section 1030.70, you need a binocular (both eyes) acuity reading of 20/40 or better for a license without vision restrictions. A binocular reading of 20/41 to 20/70 can still be licensed, but only for daylight driving. Each eye is also screened separately to decide whether you need outside rearview mirrors.",
    officialName: "Illinois Secretary of State",
    officialUrl: "https://www.ilsos.gov/departments/drivers/",
    passingNote: "20/40 or better (both eyes): no vision restriction. 20/41–20/70: daylight-only license. 20/71 or worse: fails the screening.",
    intro: "Illinois is one of the few states with a formal middle band: if you read between 20/41 and 20/70 with both eyes, you can still drive, but only in daylight. Below is exactly how Illinois scores your result, the field-of-vision rule, and the renewal rules that changed on July 1, 2026.",
    renewalCycle: "Drivers under 81 renew every 4 years. Drivers 81–86 renew every 2 years, and drivers 87 and older renew every year.",
    seniorRules: "Since July 1, 2026, drivers 79–86 renew in person and take a vision test (plus a written test if they have a traffic violation), but no longer take a road test based on age alone. Drivers 87 and older take both a vision test and a road test at every annual renewal.",
    resultGuide: [
      { result: "20/40 or better (both eyes)", meaning: "Meets the standard. If you wore glasses or contacts, your license requires them." },
      { result: "20/41 to 20/70 (both eyes)", meaning: "Licensed for daylight driving only." },
      { result: "20/71 or worse (both eyes)", meaning: "Does not pass the screening; see an eye care professional." },
      { result: "Field under 140°", meaning: "You may submit a vision specialist report." },
    ],
    forms: [
      { code: "DSD X 20", name: "Vision Specialist Report", use: "Completed by an eye care professional when you can't meet the screening standard or field requirement." },
    ],
    practicalSteps: [
      "If you are invited to renew online through Illinois' Safe Driver Renewal program, no vision screening is taken during the online renewal.",
      "If you use a vision aid other than standard glasses or contacts (such as telescopic lenses), Illinois requires a vision specialist report.",
      "Plan for a separate check of each eye — it decides whether outside rearview mirrors are required.",
    ],
    faqs: [
      { q: "Can I drive in Illinois with 20/50 vision?", a: "Yes, with a limit. A binocular reading from 20/41 to 20/70 can be licensed for daylight driving only under Ill. Admin. Code 92 §1030.70." },
      { q: "At what age do Illinois drivers have to retake the road test?", a: "Since July 1, 2026, only drivers 87 and older take a road test at renewal based on age. Drivers 79–86 renew in person with a vision test." },
      { q: "What field of vision does Illinois require?", a: "At least 140° with both eyes, or 70° temporal and 35° nasal in one eye. If you fall short, you can submit a vision specialist report." },
    ],
    sources: [
      { label: "Ill. Admin. Code 92 §1030.70 — Vision Screening", url: "https://www.ilga.gov/ftp/JCAR/AdminCode/092/092010300000700R.html" },
      { label: "Illinois Secretary of State — Driver Services", url: "https://www.ilsos.gov/departments/drivers/" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "florida-dmv-vision-test",
    state: "Florida", abbr: "FL",
    title: "Florida DMV Eye Test: 20/40 Screening, 20/70 Minimum & 80+ Rules",
    metaDescription: "Florida refers drivers below 20/40 to an eye specialist; the state minimum is 20/70. Forms HSMV 72119 and 72010, 80+ renewal rules and free practice.",
    h1: "Florida DMV Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 on the screening (state minimum standard is 20/70, with or without lenses)",
    fieldRequirement: "130° horizontal",
    details: "Florida's driver license vision screening refers anyone reading below 20/40 to an eye specialist. The minimum standard is 20/70 in either eye or both eyes together, with or without corrective lenses. If one eye is blind or 20/200 or worse, the other eye must be 20/40 or better. Florida does not recognize telescopic lenses for meeting its vision standards.",
    officialName: "FLHSMV",
    officialUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/",
    passingNote: "20/40 or better passes the screening. Below 20/40 you are referred to an eye specialist; the state minimum is 20/70.",
    intro: "Florida has two numbers that matter: 20/40 to pass the screening at the service center, and 20/70 as the legal minimum once an eye specialist has examined you. Drivers 80 and older have their own renewal cycle and vision form.",
    renewalCycle: "Class E licenses are renewed every 8 years for drivers 79 and younger, and every 6 years from age 80.",
    seniorRules: "At 80 and older, if you are not eligible to renew online, you must pass a vision test — free at a driver license service center, or by a Florida-licensed physician or optometrist who completes the Mature Driver Vision Test form (HSMV 72119).",
    resultGuide: [
      { result: "20/40 or better", meaning: "Passes the service-center screening." },
      { result: "Below 20/40", meaning: "Referred to an eye specialist, who reports results on HSMV 72010." },
      { result: "20/70 or better after examination", meaning: "Meets Florida's minimum standard (either eye or both eyes together)." },
      { result: "One eye 20/200 or worse", meaning: "The other eye must be 20/40 or better." },
    ],
    forms: [
      { code: "HSMV 72119", name: "Mature Driver Vision Test", use: "Vision test for drivers 80+ at renewal; not valid more than one year after the exam date." },
      { code: "HSMV 72010", name: "Report of Eye Exam", use: "When you have not met Florida's minimum vision standards, or must prove you meet them to renew by mail." },
    ],
    practicalSteps: [
      "Drivers 80+ can take the vision test at a service center at no extra charge, or have a Florida-licensed doctor or optometrist do it.",
      "A doctor or optometrist may submit results electronically; drivers 80+ need that done in advance to renew through a convenience service.",
      "Telescopic lenses cannot be used to meet Florida's vision standards.",
    ],
    faqs: [
      { q: "Do I pass the Florida eye test with 20/50?", a: "Not at the screening — anything below 20/40 is referred to an eye specialist. After the exam, Florida's legal minimum is 20/70." },
      { q: "Which form does a Florida driver over 80 need?", a: "The Mature Driver Vision Test, HSMV 72119, completed by a Florida-licensed physician or optometrist — or take the test free at a service center." },
      { q: "How often do Florida drivers over 80 renew?", a: "Every 6 years, instead of every 8 years for drivers 79 and younger." },
    ],
    sources: [
      { label: "FLHSMV — Renewal Requirements for Older Drivers", url: "https://flhsmv.gov/driver-licenses-id-cards/mature-driver/driver-license-renewal-requirements-options-older-drivers" },
      { label: "FLHSMV — Forms for Older Drivers", url: "https://flhsmv.gov/driver-licenses-id-cards/mature-driver/forms-for-older-drivers" },
      { label: "Florida Statutes §322.18", url: "https://m.flsenate.gov/Statutes/322.18" },
      { label: "FLHSMV — Vision Standards", url: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "california-dmv-vision-test",
    state: "California", abbr: "CA",
    title: "California DMV Vision Test: 20/40 Standard, DL 62 Form & 70+ Rules",
    metaDescription: "California's standard: 20/40 both eyes, and 20/40 in one eye with 20/70 in the other. What the DL 62 form is, 70+ renewal rules, and free practice.",
    h1: "California DMV Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 with both eyes together, and 20/40 in one eye with at least 20/70 in the other (with or without lenses)",
    fieldRequirement: "No specific field number in the screening standard",
    details: "California's vision screening standard is 20/40 with both eyes together, and 20/40 in one eye and at least 20/70 in the other, with or without corrective lenses. You read the eye chart with both eyes and with each eye separately. If you can't read the chart, the DMV tests your distance vision on a vision testing machine.",
    officialName: "California DMV",
    officialUrl: "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/vision-requirements/",
    passingNote: "Meet both parts: 20/40 with both eyes, and 20/40 in one eye with at least 20/70 in the other.",
    intro: "California checks three readings — both eyes, right eye, left eye — so a strong eye can't fully hide a weak one. If you don't meet the standard you aren't automatically refused: you are referred to an eye doctor who completes the DL 62.",
    renewalCycle: "The DMV mails a renewal notice about 90 days before your license expires.",
    seniorRules: "If you are 70 or older when your license expires, you must renew in person and pass a vision test. Since October 1, 2024, drivers 70+ without traffic violations no longer have to take a written knowledge test to renew.",
    resultGuide: [
      { result: "20/40 both eyes, 20/40 one eye, 20/70+ other eye", meaning: "Meets the DMV screening standard." },
      { result: "Any reading below that", meaning: "Vision referral: you get a DL 62 for your eye doctor to complete." },
      { result: "After DL 62 review", meaning: "Your license may be restricted, or issued for a limited term depending on whether your condition is expected to change." },
    ],
    forms: [
      { code: "DL 62", name: "Report of Vision Examination", use: "Signed by an optometrist or ophthalmologist; must be dated within 6 months of your application." },
    ],
    practicalSteps: [
      "You can meet the vision requirement in person at a DMV office, or by submitting a DL 62 in person or online.",
      "Wear your newest glasses or contacts. If you wear bifocals, look through the distance part.",
      "If you wear contact lenses for the test, tell the DMV representative.",
      "Drivers 70+ can start the renewal online, but must still visit in person for the vision test.",
    ],
    faqs: [
      { q: "Can I pass the California DMV eye test with one weak eye?", a: "Only if both parts are met: 20/40 with both eyes, and 20/40 in one eye with at least 20/70 in the other." },
      { q: "What is the California DL 62 form?", a: "The Report of Vision Examination. An optometrist or ophthalmologist completes it if you don't meet the DMV screening standard; it must be dated within 6 months of your application." },
      { q: "Do California drivers over 70 still take a written test?", a: "Not if they have no traffic violations — that requirement ended October 1, 2024. They still renew in person and pass a vision test." },
    ],
    sources: [
      { label: "California DMV — Senior drivers", url: "https://www.dmv.ca.gov/portal/driver-education-and-safety/seniors/" },
      { label: "California DMV — Maintaining your driving independence (FFDL 41)", url: "https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/fast-facts/helping-drivers-maintain-their-driving-independence-ffdl-41/" },
      { label: "Cal. Code Regs. tit. 13 §20.03 — Vision Screening", url: "https://www.law.cornell.edu/regulations/california/13-CCR-20.03" },
      { label: "DL 62 Report of Vision Examination (PDF)", url: "https://www.dmv.ca.gov/portal/file/report-of-vision-examination-dl-62-pdf" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "texas-dmv-vision-test",
    state: "Texas", abbr: "TX",
    title: "Texas DPS Vision Test: 20/40 Standard, DL-63 Referral & Practice",
    metaDescription: "Texas DPS: 20/40 in each eye and both together with no restriction. When you get a DL-63 referral, daytime/45 mph limits, 79+ rules, and free practice.",
    h1: "Texas DPS Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 or better in each eye and both together (without lenses, for no restriction)",
    fieldRequirement: "See Texas DPS",
    details: "Texas rules (37 Tex. Admin. Code §15.51) give no visual restriction for 20/40 or better in each eye and both eyes together without corrective lenses. Applicants who don't reach the DPS referral levels are sent to an eye specialist with form DL-63. Depending on what the specialist reports, lower acuity can still be licensed with restrictions such as daytime-only driving and a 45 mph speed limit.",
    officialName: "Texas DPS",
    officialUrl: "https://www.dps.texas.gov/section/driver-license",
    passingNote: "20/40 or better each eye and both together: no restriction. Otherwise you may be referred to an eye specialist with form DL-63.",
    intro: "Texas uses a graded scale instead of a single pass/fail line. Between 20/40 and 20/70, what you can drive depends on an eye specialist's statement — and the restrictions can include daytime-only and a 45 mph limit.",
    renewalCycle: "From age 79 you must renew in person at a driver license office.",
    seniorRules: "Ages 79–84 receive an 8-year license; ages 85 and over receive a 2-year license. Drivers 79+ must renew in person and pass a vision test.",
    resultGuide: [
      { result: "20/40+ each eye and both, no lenses", meaning: "No visual restriction." },
      { result: "Best eye worse than 20/40 (no glasses) or 20/70 (with glasses)", meaning: "Referred to an eye specialist with form DL-63." },
      { result: "20/50 best eye, specialist says it can't be improved", meaning: "No visual restriction." },
      { result: "20/60–20/70 best eye, specialist says it can't be improved", meaning: "May be limited to daytime only, 45 mph, and other restrictions." },
      { result: "Worse than 20/200 even with lenses", meaning: "Considered blind for licensing purposes." },
    ],
    forms: [
      { code: "DL-63", name: "Explanation for Eye Specialist", use: "Given when you are referred to an eye specialist; also used to submit an out-of-state vision test when renewing from outside Texas." },
    ],
    practicalSteps: [
      "If you need glasses to reach the standard, wear them for the test — your license will require them.",
      "Drivers 79 and older can't renew online or by phone; book an in-person appointment.",
      "If you are referred, bring the completed DL-63 back to DPS.",
    ],
    faqs: [
      { q: "Can I drive in Texas with 20/60 vision?", a: "Possibly, with restrictions. If an eye specialist states your vision can't be improved, 20/60–20/70 in the best eye can be licensed with limits such as daytime only and a 45 mph speed limit." },
      { q: "What is the Texas DL-63 form?", a: "The 'Explanation for Eye Specialist' form DPS gives you when your screening falls below its referral levels." },
      { q: "How often do Texas drivers over 85 renew?", a: "Every 2 years, in person. Drivers 79–84 receive an 8-year license and also renew in person." },
    ],
    sources: [
      { label: "37 Tex. Admin. Code §15.51 — Vision Tests", url: "https://law.cornell.edu/regulations/texas/37-Tex-Admin-Code-SS-15-51" },
      { label: "Texas DPS — Senior Drivers Age 79 or Older", url: "https://www.dps.texas.gov/section/driver-license/senior-drivers-age-79-or-older" },
      { label: "Texas DPS Form DL-63 (PDF)", url: "https://www.dps.texas.gov/Internetforms/Forms/DL-63.pdf" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "ny-dmv-vision-test",
    state: "New York", abbr: "NY",
    title: "NY DMV Vision Test: 20/40 Rule, MV-619, Vision Registry & Practice",
    metaDescription: "New York requires 20/40 in either or both eyes. How the DMV Vision Registry and MV-619 let you skip the office test, what MV-80L is, and free practice.",
    h1: "New York DMV Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 in either or both eyes (with or without lenses)",
    fieldRequirement: "140° horizontal binocular (applies if vision is 20/41–20/70)",
    details: "New York DMV requires visual acuity of at least 20/40 (Snellen) in either or both eyes, with or without corrective lenses. If your corrected vision is less than 20/40 but not less than 20/70, you must submit an Eye Test Report for Medical Review (MV-80L), whose standard includes a horizontal binocular field of at least 140 degrees.",
    officialName: "New York DMV",
    officialUrl: "https://dmv.ny.gov/driver-license/vision-requirements-restrictions",
    passingNote: "20/40 in either or both eyes passes. 20/41 to 20/70 requires a Medical Review (MV-80L).",
    intro: "New York lets you skip the DMV-office eye test entirely: a provider enrolled in the DMV Online Vision Registry can send your result electronically, and then you can renew online.",
    renewalCycle: "A renewed license is valid for 8 years. You can renew up to one year before it expires, or up to two years after.",
    seniorRules: "New York's vision rules apply the same way at every age. If an eye care professional reports impaired night vision, a 'Daylight driving only' restriction is added.",
    resultGuide: [
      { result: "20/40 or better (either or both eyes)", meaning: "Meets the requirement." },
      { result: "20/41 to 20/70 corrected", meaning: "Submit an MV-80L to the Medical Review Unit (140° field standard)." },
      { result: "Needs telescopic lenses to pass", meaning: "Submit an MV-80L to the Medical Review Unit." },
      { result: "Night vision reported as impaired", meaning: "'Daylight driving only' restriction." },
    ],
    forms: [
      { code: "MV-619", name: "Vision Test Report", use: "Completed by a qualified provider if they are not enrolled in the Vision Registry." },
      { code: "MV-80L", name: "Eye Test Report for Medical Review", use: "For corrected vision 20/41–20/70, or if you need telescopic lenses." },
    ],
    practicalSteps: [
      "Find an enrolled provider with the DMV Vision Registry locator; if they submit your result electronically you don't need a form or an office test.",
      "Renewing at a DMV office? The vision test there is free.",
      "Registry providers may charge a fee, which DMV does not set.",
    ],
    faqs: [
      { q: "Can I renew my New York license without going to the DMV for an eye test?", a: "Yes. If a provider enrolled in the DMV Online Vision Registry submits your vision result electronically, you don't need to submit proof or take a test at the office." },
      { q: "What is the NY MV-80L?", a: "The Eye Test Report for Medical Review — required if your corrected vision is between 20/41 and 20/70, or if you need telescopic lenses." },
      { q: "Who can fill out the NY MV-619?", a: "A physician, physician assistant, ophthalmologist, optometrist, optician, registered nurse or nurse practitioner (or their supervised staff)." },
    ],
    sources: [
      { label: "NY DMV — Vision Requirements and Restrictions", url: "https://dmv.ny.gov/driver-license/vision-requirements-restrictions" },
      { label: "NY DMV — Vision Registry Locator", url: "https://dmv.ny.gov/vision-registry-locator" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "nc-dmv-vision-test",
    state: "North Carolina", abbr: "NC",
    title: "NC DMV Vision Test: 20/40 Rule, 66+ Renewal & Free Practice",
    metaDescription: "North Carolina requires 20/40 or better in at least one eye for an unrestricted license. Corrective-lens restriction, 66+ renewal cycle, free practice.",
    h1: "North Carolina DMV Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 or better in at least one eye",
    fieldRequirement: "See NCDMV for current rules",
    details: "North Carolina's rule (19A NCAC 03B .0201) requires vision of 20/40 or better in at least one eye for an unrestricted license. If acuity is less than 20/40 in either eye or both eyes together, the license is restricted to require corrective lenses.",
    officialName: "North Carolina DMV",
    officialUrl: "https://www.ncdot.gov/dmv/license-id/",
    passingNote: "20/40 or better in at least one eye: unrestricted. Less than 20/40: corrective-lenses restriction.",
    intro: "North Carolina's unrestricted standard is based on your better eye: 20/40 in at least one eye. Drivers 66 and older move to a shorter renewal cycle.",
    renewalCycle: "Drivers 18–65 renew every 8 years; drivers 66 and older renew every 5 years.",
    seniorRules: "There is no upper age limit. A vision test is part of every in-person renewal, at any age.",
    resultGuide: [
      { result: "20/40 or better in at least one eye", meaning: "Unrestricted license." },
      { result: "Less than 20/40 in either eye or both", meaning: "License restricted to require corrective lenses." },
      { result: "Doesn't pass the DMV screening", meaning: "See a vision specialist and return with their report." },
    ],
    forms: [
      { code: "Vision Report", name: "NCDMV Vision Report", use: "Completed by a vision examiner when you're referred after the DMV screening." },
    ],
    practicalSteps: [
      "Every in-person renewal includes a vision test.",
      "If you renew remotely, you must attest that you know of no change in your vision.",
      "If you're referred, bring the vision examiner's report back to the DMV for a new screening.",
    ],
    faqs: [
      { q: "Do I need both eyes to be 20/40 in North Carolina?", a: "No. The rule requires 20/40 or better in at least one eye for an unrestricted license." },
      { q: "How often do NC drivers over 66 renew?", a: "Every 5 years, instead of every 8 years for drivers 18–65." },
      { q: "Do I take an eye test when renewing online in NC?", a: "No test, but you must attest that you know of no change in your vision." },
    ],
    sources: [
      { label: "19A NCAC 03B .0201 — Driver's License Examination", url: "https://regulations.justia.com/states/north-carolina/title-19a/chapter-03/subchapter-b/section-0200/section-03b-0201" },
      { label: "NCDMV Vision Report (PDF)", url: "https://www.ncdot.gov/dmv/downloads/Documents/vision-report.pdf" },
      { label: "NCDMV — Licenses & IDs", url: "https://www.ncdot.gov/dmv/license-id/" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "sc-dmv-vision-test",
    state: "South Carolina", abbr: "SC",
    title: "SC DMV Eye Test: 20/40 Screening, Form 412-NC & Free Practice",
    metaDescription: "SCDMV checks for 20/40 or better. Why online renewal needs your eye doctor to submit Form 412-NC electronically, what happens if you fail, and free practice.",
    h1: "South Carolina DMV Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 or better (SCDMV screening)",
    fieldRequirement: "See SCDMV for current rules",
    details: "The SCDMV vision screening determines whether you have 20/40 vision or better. If you do not, a licensed eye care professional must examine you. If lenses or treatment improve your sight, you may qualify for a license that requires you to wear corrective lenses while driving.",
    officialName: "South Carolina DMV",
    officialUrl: "https://www.dmv.sc.gov/driver-services/vision-tests",
    passingNote: "20/40 or better on the SCDMV screening passes. Otherwise you are referred to an eye care professional.",
    intro: "Since October 1, 2020, every South Carolina driver must pass a vision test to renew. The only way to renew online is for an SC-licensed eye care professional to send your results through the SCDMV's online portal.",
    renewalCycle: "Licenses are renewed every 8 years.",
    seniorRules: "Drivers 65 and older renew on the same cycle as everyone else; the shorter senior cycle was removed in 2017.",
    resultGuide: [
      { result: "20/40 or better", meaning: "Passes the SCDMV screening." },
      { result: "Below 20/40", meaning: "Exam by a licensed eye care professional is required." },
      { result: "Improved with lenses or treatment", meaning: "May be licensed to drive only while wearing corrective lenses." },
    ],
    forms: [
      { code: "412-NC", name: "Certificate of Vision Examination (non-commercial)", use: "SC-licensed eye professionals submit it electronically; out-of-state professionals may use the paper form." },
    ],
    practicalSteps: [
      "To renew online, an SC-licensed eye care professional must submit your 412-NC through the SCDMV online portal — SCDMV no longer accepts paper certificates from SC-licensed professionals.",
      "Results from an out-of-state eye care professional mean you must renew at an SCDMV branch, not online.",
      "The SCDMV is not allowed to recommend an eye care professional.",
      "More than five points on your record in the last two years means a knowledge test too.",
    ],
    faqs: [
      { q: "Are there answers for the SC DMV eye test?", a: "There is no answer key. The SCDMV screening checks whether you have 20/40 vision or better by having you read letters or symbols." },
      { q: "Can I renew my SC license online?", a: "Only if an SC-licensed eye care professional submits your Certificate of Vision Examination (412-NC) through the SCDMV's online portal." },
      { q: "What happens if I fail the SC DMV eye test?", a: "You must be examined by a licensed eye care professional. If lenses or treatment improve your vision, you may get a license that requires corrective lenses." },
    ],
    sources: [
      { label: "SCDMV — Vision Tests", url: "https://www.dmv.sc.gov/driver-services/vision-tests" },
      { label: "SCDMV — Renewals", url: "https://www.dmv.sc.gov/driver-services/renewals" },
      { label: "SCDMV Form 412-IS (PDF)", url: "https://www.dmv.sc.gov/sites/scdmv/files/2026-01/412-IS.pdf" },
    ],
    lastVerified: "December 2026",
  },
  {
    slug: "mn-dmv-vision-test",
    state: "Minnesota", abbr: "MN",
    title: "MN DVS Eye Test: 20/40 + 105° Rule, Speed Restrictions & Practice",
    metaDescription: "Minnesota requires 20/40 and 105° peripheral vision. How 20/50–20/70 leads to 55/50/45 mph limits, the PS30338 Vision Report, and free practice.",
    h1: "Minnesota DVS Vision Test: Requirements and Free Practice",
    acuityRequirement: "20/40 or better in either one usable eye or both eyes together (with or without correction)",
    fieldRequirement: "105° horizontal",
    details: "Minnesota Driver and Vehicle Services requires vision of at least 20/40 (with or without correction) in either one usable eye or both eyes together, and peripheral vision of at least 105 degrees. If you do not meet these standards, you must see an eye doctor and submit a Vision Report.",
    officialName: "Minnesota DVS",
    officialUrl: "https://dps.mn.gov/divisions/dvs/license-and-id/driver-compliance/driver-compliance-medical-conditions-and-your-license",
    passingNote: "Pass: 20/40 or better (with or without correction) and 105° peripheral vision.",
    intro: "Minnesota is unusual in tying acuity to speed: under its Vision Report rules, corrected vision of 20/50, 20/60 or 20/70 can mean a 55, 50 or 45 mph limit. You need both 20/40 and 105° of peripheral vision to avoid restrictions.",
    renewalCycle: "Driver's licenses for drivers 21 and older are valid for 4 years; a vision screening is part of renewal.",
    seniorRules: "Minnesota has no separate age-based renewal cycle for driver's licenses.",
    resultGuide: [
      { result: "20/40+ and field 105°+", meaning: "Meets the standard." },
      { result: "20/50 corrected", meaning: "Speed restriction: 55 mph; may be limited to daylight." },
      { result: "20/60 corrected", meaning: "Speed restriction: 50 mph; may be limited to daylight." },
      { result: "20/70 corrected", meaning: "Speed restriction: 45 mph; may be limited to daylight." },
      { result: "Field under 105°", meaning: "Equipment restriction (for example, mirrors)." },
    ],
    forms: [
      { code: "PS30338", name: "Vision Report", use: "Completed by an eye doctor if you don't meet the screening standard; the exam must be within 6 months." },
    ],
    practicalSteps: [
      "Bring your glasses or contacts — the 20/40 standard can be met with correction.",
      "If you are referred, the eye doctor's exam must be within 6 months of the Vision Report.",
      "Restrictions on the Vision Report can be stricter than your doctor recommends; Minnesota rules decide them.",
    ],
    faqs: [
      { q: "Can I drive on the freeway in Minnesota with 20/60 vision?", a: "Minnesota's Vision Report rules list a 50 mph speed restriction for 20/60 corrected vision, and drivers with speed restrictions may also be limited to roads with matching speed limits." },
      { q: "What peripheral vision does Minnesota require?", a: "At least 105° in the horizontal diameter, with one usable eye or both eyes." },
      { q: "Which form does my eye doctor fill out for Minnesota DVS?", a: "The Vision Report, form PS30338." },
    ],
    sources: [
      { label: "Minnesota DVS — Medical conditions and your license", url: "https://dps.mn.gov/divisions/dvs/license-and-id/driver-compliance/driver-compliance-medical-conditions-and-your-license" },
      { label: "Minn. R. 7410.2400 — Vision", url: "https://www.law.cornell.edu/regulations/minnesota/Minn-R-7410-2400" },
      { label: "DVS Vision Report PS30338 (PDF)", url: "https://assets.dps.mn.gov/files/dvs/dvs-ps30338-vision-report.pdf" },
      { label: "Minnesota DVS — Renew your driver's license", url: "https://dps.mn.gov/divisions/dvs/license-and-id/common-transactions-all-dl-and-id-card-types/renew-your-dl-id-card" },
    ],
    lastVerified: "December 2026",
  },
];
