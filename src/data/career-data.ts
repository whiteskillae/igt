export type PackageSlug = "standard" | "affordable" | "premium";

export interface CareerPackage {
  slug: PackageSlug;
  name: string;
  subtitle: string;
  price: string;
  priceNum: number;
  badge: string;
  visaType: string;
  summary: string;
  ctaLabel: string;
  popular?: boolean;
  inclusions: string[];
  disclaimer?: string;
}

export const PACKAGES: Record<PackageSlug, CareerPackage> = {
  standard: {
    slug: "standard",
    name: "Standard Package",
    subtitle: "Independent Job Search Program",
    price: "₹84,999",
    priceNum: 84999,
    badge: "Essential",
    visaType: "Visit Visa: 1–2 months",
    summary:
      "Essential travel, living support and career preparation for candidates exploring UAE opportunities independently.",
    ctaLabel: "View Package",
    inclusions: [
      "1–2 month UAE visit visa assistance",
      "2 months furnished shared accommodation",
      "1 month food & meal support (Indian-style veg/non-veg)",
      "1 month transportation support (NOL card / Dubai Metro guidance)",
      "Standard Professional ATS-friendly CV",
      "Personal Digital Website Portfolio CV",
      "Mock interviews & interview preparation",
      "Job search & career guidance",
    ],
  },
  affordable: {
    slug: "affordable",
    name: "Affordable Package / No Doubt Program",
    subtitle: "Structured Career Support Program",
    price: "₹1,30,000",
    priceNum: 130000,
    badge: "Most Popular",
    visaType: "Visit Visa: 2 months",
    summary:
      "Enhanced career preparation with interview coordination and access to suitable opportunities through compliant channels.",
    ctaLabel: "View Package",
    popular: true,
    inclusions: [
      "2-month UAE visit visa assistance",
      "2 months furnished shared accommodation",
      "1 month transportation support (NOL card / Dubai Metro guidance)",
      "Standard Professional ATS-friendly CV",
      "Personal Digital Website Portfolio CV",
      "Interview coordination & scheduling (compliant channels)",
      "Mock interviews & interview preparation",
      "Employer matching via licensed channels only**",
      "Structured career guidance (No food inclusion specified)",
    ],
    disclaimer:
      "Food is not included in the Affordable Package. Employment is not guaranteed; employer matching is conducted through compliant, licensed channels.",
  },
  premium: {
    slug: "premium",
    name: "Premium Package",
    subtitle: "UAE Residence Visa Program",
    price: "₹1,49,999",
    priceNum: 149999,
    badge: "Long-Term",
    visaType: "Residence: proposed 2 years*",
    summary:
      "A longer-term residence and career preparation option for eligible candidates.",
    ctaLabel: "View Package",
    inclusions: [
      "Proposed 2-year UAE residence visa*",
      "2 months furnished shared accommodation",
      "1 month food & meal support (Indian-style veg/non-veg)",
      "1 month transportation support (NOL card / Dubai Metro guidance)",
      "Standard Professional ATS-friendly CV",
      "Personal Digital Website Portfolio CV",
      "Mock interviews & interview preparation",
      "Job search & career guidance",
    ],
    disclaimer:
      "*Residence visa type, validity, eligibility, full fees and authority approval must be confirmed. Residence status alone does not confer unrestricted work authorization.",
  },
};

export const COMPARISON_ROWS = [
  { service: "Price", standard: "₹84,999", affordable: "₹1,30,000", premium: "₹1,49,999" },
  { service: "Visa", standard: "Visit: 1–2 months", affordable: "Visit: 2 months", premium: "Residence: proposed 2 years*" },
  { service: "Accommodation", standard: "2 months", affordable: "2 months", premium: "2 months" },
  { service: "Food", standard: "1 month", affordable: "Not included", premium: "1 month" },
  { service: "Transportation", standard: "1 month", affordable: "1 month", premium: "1 month" },
  { service: "Professional CV", standard: "Included", affordable: "Included", premium: "Included" },
  { service: "Website Portfolio", standard: "Included", affordable: "Included", premium: "Included" },
  { service: "Mock Interviews", standard: "Included", affordable: "Included", premium: "Included" },
  { service: "Interview Preparation", standard: "Included", affordable: "Included", premium: "Included" },
  { service: "Interview Coordination", standard: "Not included", affordable: "Included**", premium: "Not included" },
  { service: "Employer Matching", standard: "Not included", affordable: "Licensed channels only**", premium: "Not included" },
  { service: "Career Guidance", standard: "Included", affordable: "Included", premium: "Included" },
];

export const CAREER_SECTORS = [
  "Digital Marketing",
  "Graphic Designing",
  "Video Editing",
  "Social Media Marketing",
  "Web Development",
  "IT & Technical",
  "Banking & Finance",
  "Sales & Marketing",
  "Accounting",
  "Administration & HR",
  "Hospitality & Retail",
  "Logistics & Warehouse",
  "Customer Service",
  "Healthcare & Nursing",
  "RTA Taxi & Transport",
];

export const BRIEF_FAQS = [
  {
    q: "Will I receive a guaranteed job?",
    a: "No. Career guidance and preparation are provided. Employment depends on employer selection and appropriate work authorization.",
  },
  {
    q: "Is food included in every plan?",
    a: "One month of food is included in Standard and Premium, subject to the confirmed meal plan. Affordable does not include food under the current package structure.",
  },
  {
    q: "What type of CV will I receive?",
    a: "A standard professional ATS-friendly CV and a personal website portfolio.",
  },
  {
    q: "Can I work on my visit visa?",
    a: "No. Appropriate work authorization is required before starting employment.",
  },
  {
    q: "Is the residence visa guaranteed?",
    a: "No. Eligibility, documentation, provider confirmation and authority approval apply.",
  },
  {
    q: "Are there extra charges or refunds?",
    a: "Any permitted extras and cancellation/refund terms must be disclosed in writing before payment.",
  },
];

export const TERMS_ITEMS = [
  "Package inclusions and service durations depend on the selected program and written service confirmation.",
  "Visa issuance is subject to eligibility, documents and UAE immigration authority approval.",
  "Accommodation, food and transportation are provided only for the specified durations and confirmed arrangements.",
  "Standard and Premium packages provide career preparation and job search guidance.",
  "Affordable Package provides enhanced career preparation and interview coordination support, with recruitment activities handled through lawful, licensed channels.",
  "We provide guidance and support. We do not guarantee employment, job placement or salary levels. Employment remains subject to employer selection.",
  "Recruitment and placement fees must not be charged directly or indirectly to candidates where prohibited by law.",
  "Candidates must obtain appropriate work authorization before commencing employment or freelance activity. A visit visa does not authorize employment.",
  "Optional, legally permitted additional services and their prices will be separately disclosed and agreed before payment.",
  "Cancellation and refund conditions will be provided in writing before registration and payment.",
  "Candidates must provide accurate personal, educational and professional information.",
  "Candidate information will be processed under the published privacy policy and applicable data protection requirements.",
];

export const COMPANY_CONTACT = {
  brand: "StepUp Career Solutions",
  tagline: "Your Career. Your Next Step.",
  address: "#217 Block B, Business Village, Deira, Dubai (UAE)",
  whatsappPrimary: "+971 50 245 4083",
  whatsappPrimaryUrl: "https://wa.me/971502454083",
  whatsappSecondary: "+971 52 717 1134",
  whatsappSecondaryUrl: "https://wa.me/971527171134",
  web3formsKey: "8394a489-db33-4496-8ff0-911ea5268d2a",
};
