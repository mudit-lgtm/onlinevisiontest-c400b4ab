// State-specific DMV vision test pages. Each generates its own indexable URL.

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
}

export const dmvStates: DmvStateConfig[] = [
  {
    slug: "illinois-dmv-vision-test",
    state: "Illinois",
    abbr: "IL",
    title: "Illinois DMV Vision Test Online Free — IL Eye Test Practice",
    metaDescription:
      "Free Illinois DMV vision test online. Practice the IL Secretary of State eye test (20/70 requirement) before your appointment. Instant results.",
    h1: "Illinois DMV Vision Test Online — Free Practice",
    acuityRequirement: "20/70 or better (both eyes)",
    fieldRequirement: "140° horizontal",
    details:
      "The Illinois Secretary of State requires 20/70 visual acuity in both eyes for an unrestricted Class D driver's license. Drivers with 20/41 to 20/70 may be issued a daylight-only restriction.",
    officialName: "Illinois Secretary of State",
    officialUrl: "https://www.ilsos.gov/departments/drivers/",
    passingNote: "Pass: 20/70 unrestricted, 20/100 with daylight-only restriction.",
  },
  {
    slug: "florida-dmv-vision-test",
    state: "Florida",
    abbr: "FL",
    title: "Florida DMV Eye Test Online — Free FL Vision Test Practice",
    metaDescription:
      "Free Florida DMV eye test online. Practice the FLHSMV vision screening (20/40 requirement) before your driver's license renewal. Instant results.",
    h1: "Florida DMV Eye Test Online",
    acuityRequirement: "20/40 or better",
    fieldRequirement: "130° horizontal",
    details:
      "The Florida Highway Safety and Motor Vehicles requires 20/40 visual acuity in either or both eyes. If one eye is 20/200 or worse, the other must be at least 20/40.",
    officialName: "FLHSMV",
    officialUrl: "https://www.flhsmv.gov/driver-licenses-id-cards/medical-review/vision-standards/",
    passingNote: "Pass: 20/40 in better eye.",
  },
  {
    slug: "california-dmv-vision-test",
    state: "California",
    abbr: "CA",
    title: "California DMV Vision Test Online — Free CA Eye Test Practice",
    metaDescription:
      "Free California DMV vision test online. Practice the CA DMV eye test (20/40 requirement, both eyes) before your appointment. Instant results.",
    h1: "California DMV Vision Test Online",
    acuityRequirement: "20/40 or better (both eyes together)",
    fieldRequirement: "No specific field requirement",
    details:
      "The California DMV requires 20/40 vision in both eyes together. If using only one eye, 20/40 in that eye is required. Corrective lenses are allowed.",
    officialName: "California DMV",
    officialUrl: "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/vision-requirements/",
    passingNote: "Pass: 20/40 with both eyes (corrective lenses allowed).",
  },
  {
    slug: "texas-dmv-vision-test",
    state: "Texas",
    abbr: "TX",
    title: "Texas DMV Vision Test Online — Free TX DPS Eye Test Practice",
    metaDescription:
      "Free Texas DPS vision test online. Practice the Texas driver's license eye test (20/40 requirement) before your appointment.",
    h1: "Texas DMV Vision Test Online",
    acuityRequirement: "20/40 or better",
    fieldRequirement: "No specific field requirement",
    details:
      "The Texas Department of Public Safety requires 20/40 visual acuity with both eyes. Drivers requiring correction will receive a 'corrective lenses' restriction.",
    officialName: "Texas DPS",
    officialUrl: "https://www.dps.texas.gov/section/driver-license",
    passingNote: "Pass: 20/40 with both eyes.",
  },
  {
    slug: "ny-dmv-vision-test",
    state: "New York",
    abbr: "NY",
    title: "NY DMV Vision Test Online — Free New York Eye Test Practice",
    metaDescription:
      "Free New York DMV vision test online. Practice the NY DMV eye test (20/40 requirement, 20/70 with restriction) before your appointment.",
    h1: "New York DMV Vision Test Online",
    acuityRequirement: "20/40 in either or both eyes",
    fieldRequirement: "140° horizontal",
    details:
      "New York DMV requires 20/40 visual acuity in either or both eyes for an unrestricted license. 20/70 in better eye qualifies for a restricted license.",
    officialName: "New York DMV",
    officialUrl: "https://dmv.ny.gov/driver-license/vision-requirements",
    passingNote: "Pass: 20/40 unrestricted, 20/70 restricted.",
  },
  {
    slug: "nc-dmv-vision-test",
    state: "North Carolina",
    abbr: "NC",
    title: "NC DMV Vision Test Online — Free North Carolina Eye Test Practice",
    metaDescription:
      "Free North Carolina DMV vision test online. Practice the NCDMV eye test (20/40 requirement) before your appointment.",
    h1: "North Carolina DMV Vision Test Online",
    acuityRequirement: "20/40 in each eye or both together",
    fieldRequirement: "60° temporal in each eye",
    details:
      "The NC DMV requires 20/40 visual acuity in each eye, or in both eyes together. A restricted license is available for drivers with 20/70 vision.",
    officialName: "North Carolina DMV",
    officialUrl: "https://www.ncdot.gov/dmv/license-id/",
    passingNote: "Pass: 20/40 in each eye.",
  },
  {
    slug: "sc-dmv-vision-test",
    state: "South Carolina",
    abbr: "SC",
    title: "SC DMV Vision Test Online — Free South Carolina Eye Test Practice",
    metaDescription:
      "Free South Carolina DMV vision test online. Practice the SCDMV eye test (20/40 requirement) before your appointment. Instant results.",
    h1: "South Carolina DMV Vision Test Online",
    acuityRequirement: "20/40 in better eye",
    fieldRequirement: "120° horizontal, 80° vertical",
    details:
      "The South Carolina DMV requires 20/40 visual acuity in the better-functioning eye. Drivers with 20/120 may qualify for a restricted license.",
    officialName: "South Carolina DMV",
    officialUrl: "https://www.scdmvonline.com/",
    passingNote: "Pass: 20/40 in better eye, 20/120 restricted.",
  },
  {
    slug: "mn-dmv-vision-test",
    state: "Minnesota",
    abbr: "MN",
    title: "MN DMV Eye Test Practice — Free Minnesota Vision Test Online",
    metaDescription:
      "Free Minnesota DMV eye test practice online. Practice the MN DVS vision screening (20/40 requirement) before your appointment.",
    h1: "Minnesota DMV Eye Test Practice",
    acuityRequirement: "20/40 in better eye",
    fieldRequirement: "105° horizontal",
    details:
      "The Minnesota Driver and Vehicle Services requires 20/40 visual acuity in the better eye for an unrestricted Class D license. A restricted license is available for 20/70 vision.",
    officialName: "Minnesota DVS",
    officialUrl: "https://dps.mn.gov/divisions/dvs/Pages/default.aspx",
    passingNote: "Pass: 20/40 in better eye, 20/70 restricted.",
  },
];
