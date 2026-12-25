/**
 * Central content + type definitions for the firm site.
 *
 * All copy lives here so it can be updated without touching component logic.
 * Icons are Font Awesome class names (loaded via CDN in index.html).
 *
 * Copy rules: describe what the firm does, in the third person. No superlatives
 * ("expert", "best", "leading"), no "specialist" claims, and no result or
 * track-record claims (case counts, win rates, "zero missed deadlines") unless
 * Arslan has confirmed they are accurate and compliant with Bar Council
 * advertising rules.
 */

// ---------------------------------------------------------------------------
// TO CONFIRM BEFORE MERGE. These values are placeholders or best guesses.
// Everything that shows them on the site reads from here, so this block is
// the only place to update.
// ---------------------------------------------------------------------------

/** Street address, confirmed by Taimoor on 2026-12-19. */
const OFFICE_ADDRESS = {
  street: 'Office No. 4-5, Haroon ur Rasheed Block',
  area: 'F-8 Markaz',
  city: 'Islamabad 44000',
  country: 'Pakistan',
};

/**
 * What the map and "Get directions" search for. Google doesn't recognise the
 * office number and, given the full address, lists other law firms nearby
 * instead of a pin, so this points at F-8 Markaz until we have the office's
 * own Google Maps place link or coordinates.
 */
const MAP_QUERY = 'F-8 Markaz, Islamabad';

/**
 * Public email: Arslan's own address, at Taimoor's request (2026-12-19), until
 * the firm has an address on its own domain. Same inbox as DEFAULT_TO in
 * src/server/contact.ts.
 */
const FIRM_EMAIL = 'arslanbukhari.as@gmail.com';

/** WhatsApp number in international format, digits only. Assumed to be the office mobile. */
const WHATSAPP_NUMBER = '923354803060';

/**
 * Consultation fee, as Arslan asked (2026-12-19). The dollar figure is a fixed
 * approximation, not a live rate: Rs 10,000 at about Rs 277-279 per US$
 * (open-market rate quoted for 2026-12-25) is about US$36. Update it here if
 * the rupee moves a lot.
 */
const CONSULTATION_FEE = { pkr: 10_000, usdApprox: 36 };
const CONSULTATION_FEE_LABEL = `Rs ${CONSULTATION_FEE.pkr.toLocaleString('en-US')} (about US$${CONSULTATION_FEE.usdApprox})`;

/**
 * Islamabad High Court listing. The court's Lawyer's Calendar lists
 * "Syed Arslan Sabir Bukhari (4413)" (checked 2026-12-25). Arslan gave 4413 as
 * his enrolment number.
 */
const IHC = {
  fullName: 'Syed Arslan Sabir Bukhari',
  enrolmentNo: '4413',
  lookupUrl: 'https://mis.ihc.gov.pk/frmLwyrCseSrch',
};

/** The one set of office hours used everywhere on the site. */
export const OFFICE_HOURS: OfficeHours[] = [
  { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM', closed: false },
  { day: 'Saturday', time: '10:00 AM – 2:00 PM', closed: false },
  { day: 'Sunday', time: 'By appointment', closed: true },
];

// ---------------------------------------------------------------------------

export interface FirmInfo {
  name: string;
  shortName: string;
  tagline: string;
  jurisdiction: string;
  principal: string;
  /** Name as registered with the Islamabad High Court. */
  principalFullName: string;
  principalTitle: string;
  /** Islamabad High Court enrolment number. */
  ihcEnrolmentNo: string;
  /** Public Islamabad High Court page where the listing can be looked up. */
  ihcLookupUrl: string;
  /** Consultation fee in rupees and its approximate dollar amount. */
  consultationFee: { pkr: number; usdApprox: number };
  /** Display text, e.g. "Rs 10,000 (about US$36)". */
  consultationFeeLabel: string;
  founded: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsappHref: string;
  address: typeof OFFICE_ADDRESS;
  /** Single-line address for display. */
  addressLine: string;
  mapLink: string;
  mapEmbed: string;
  linkedin: string;
}

export interface OfficeHours {
  day: string;
  time: string;
  closed: boolean;
}

export interface NavLink {
  label: string;
  /** Router path relative to the app root ('' is the home route). */
  path: string;
}

export interface PracticeArea {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
}

export interface Principle {
  icon: string;
  title: string;
  description: string;
}

export interface ConsultationStep {
  title: string;
  description: string;
}

export interface ContactChannel {
  icon: string;
  label: string;
  value: string;
  link: string;
  description: string;
}

const addressLine = [OFFICE_ADDRESS.street, OFFICE_ADDRESS.area, OFFICE_ADDRESS.city, OFFICE_ADDRESS.country]
  .filter(Boolean)
  .join(', ');
const mapQuery = MAP_QUERY;

export const FIRM: FirmInfo = {
  name: 'Bukhari Law Associates',
  shortName: 'Bukhari Law',
  tagline: 'Advocates & Legal Consultants in Islamabad',
  jurisdiction: 'Islamabad',
  principal: 'Arslan Bukhari',
  principalFullName: IHC.fullName,
  principalTitle: 'Founding Partner · Advocate High Court',
  ihcEnrolmentNo: IHC.enrolmentNo,
  ihcLookupUrl: IHC.lookupUrl,
  consultationFee: CONSULTATION_FEE,
  consultationFeeLabel: CONSULTATION_FEE_LABEL,
  founded: '2022',
  phone: '+92 335 480 3060',
  phoneHref: 'tel:+923354803060',
  email: FIRM_EMAIL,
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello, I would like to book a consultation with Bukhari Law Associates.',
  )}`,
  address: OFFICE_ADDRESS,
  addressLine,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
  linkedin: 'https://linkedin.com/in/syed-arslan-sabir-bukhari-a660642a0/',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '' },
  { label: 'Practice Areas', path: 'practice-areas' },
  { label: 'About', path: 'about' },
  { label: 'Careers', path: 'careers' },
  { label: 'Contact', path: 'contact' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'civil',
    icon: 'fas fa-gavel',
    title: 'Civil Law',
    subtitle: 'Litigation & disputes',
    description:
      'Representation in civil disputes, property matters and contractual claims before the Civil Courts, District Courts and the High Court.',
    services: [
      'Property Disputes',
      'Contract Breach Claims',
      'Civil Litigation',
      'Injunction Applications',
      'Recovery Suits',
      'Declaratory Suits',
    ],
  },
  {
    id: 'corporate',
    icon: 'fas fa-building',
    title: 'Corporate & Commercial Law',
    subtitle: 'Advisory & transactions',
    description:
      'Advice for businesses operating in Pakistan on company structure, contracts, joint ventures, transactions and regulatory compliance.',
    services: [
      'Contract Drafting & Review',
      'Corporate Governance',
      'Mergers & Acquisitions',
      'Regulatory Compliance',
      'Joint Ventures & Partnerships',
      'Commercial Dispute Resolution',
    ],
  },
  {
    id: 'criminal',
    icon: 'fas fa-shield-alt',
    title: 'Criminal Law',
    subtitle: 'Defence & bail',
    description:
      'Criminal defence from the FIR stage through bail, trial and appeal, with careful case preparation at each step.',
    services: [
      'Criminal Defence',
      'Bail Applications',
      'FIR Registration Assistance',
      'Appeal Representation',
      'Anticipatory Bail',
      'Trial Representation',
    ],
  },
  {
    id: 'family',
    icon: 'fas fa-users',
    title: 'Family Law',
    subtitle: 'Family & succession',
    description:
      'Divorce, khula, custody, guardianship, maintenance and inheritance matters, handled with discretion and confidentiality.',
    services: [
      'Divorce Proceedings',
      'Child Custody',
      'Guardianship',
      'Inheritance & Succession',
      'Maintenance Claims',
      'Khula Petitions',
    ],
  },
];

/** How the firm works with clients: process descriptions, not result claims. */
export const PRINCIPLES: Principle[] = [
  {
    icon: 'fas fa-user-tie',
    title: 'Direct access to your advocate',
    description:
      'Your matter is handled by the advocate you meet at consultation, and you can reach them as it progresses.',
  },
  {
    icon: 'fas fa-comments',
    title: 'Advice in plain language',
    description:
      'We explain your options, the likely steps and timelines, and the costs involved before you decide how to proceed.',
  },
  {
    icon: 'fas fa-lock',
    title: 'Confidentiality',
    description:
      'What you share with us is kept confidential, from the first conversation onwards.',
  },
  {
    icon: 'fas fa-file-signature',
    title: 'Careful preparation',
    description:
      'Pleadings, contracts and filings are researched and drafted with attention to detail and court deadlines.',
  },
];

/** The "book a consultation" path, shown on the home page. */
export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    title: 'Get in touch',
    description:
      'Call, send a WhatsApp message or use the contact form. Tell us briefly what your matter is about.',
  },
  {
    title: 'Confirm a time',
    description:
      'We arrange a consultation during office hours and let you know which documents to bring.',
  },
  {
    title: 'Meet with your advocate',
    description:
      'We review your documents, explain your options and agree the next steps with you.',
  },
];

/** The founding partner's profile on the About page. */
export const PRINCIPAL_PROFILE = {
  qualifications: [
    'LLM, International & Maritime Law — Bahria University, Islamabad',
    'LLB (Hons) — Government College University Faisalabad',
    `Advocate High Court, Islamabad High Court enrolment no. ${IHC.enrolmentNo}`,
  ],
  background: [
    'Founding Partner, Bukhari Law Associates, Islamabad (2022 – present)',
    'Associate Lawyer & Legal Consultant, Bukhari And Dabb Law Associates, Islamabad (2020 – 2022)',
    'Legal training and associate work, Syed Law Associates, Chiniot (2015 – 2020)',
  ],
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    icon: 'fas fa-phone-alt',
    label: 'Phone',
    value: FIRM.phone,
    link: FIRM.phoneHref,
    description: 'During office hours',
  },
  {
    icon: 'fab fa-whatsapp',
    label: 'WhatsApp',
    value: FIRM.phone,
    link: FIRM.whatsappHref,
    description: 'Message us to book a consultation',
  },
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    value: FIRM.email,
    link: `mailto:${FIRM.email}`,
    description: 'We reply within one working day',
  },
  {
    icon: 'fas fa-map-marker-alt',
    label: 'Office',
    value: FIRM.addressLine,
    link: FIRM.mapLink,
    description: 'Open in Google Maps',
  },
];

/** Careers page copy. There are no listed openings: applicants email a CV. */
export const CAREERS = {
  subtitle: `Interested in working with ${FIRM.name}? Send us your CV.`,
  heading: 'Build Your Legal Career With Us',
  intro:
    'We are always glad to hear from advocates, associates, legal interns, and support staff who share our commitment to integrity and careful, client-first work.',
  emailSubject: `CV for ${FIRM.name}`,
  include: [
    'Your CV, attached as a PDF or Word file',
    'The kind of role you are interested in',
    'Your areas of legal interest or experience',
    'A phone number where we can reach you',
  ],
};

export type CaseOutcomeTone = 'favourable' | 'mixed' | 'unfavourable' | 'unknown';

export interface CaseSummary {
  area: string;
  matter: string;
  outcome: string;
  tone: CaseOutcomeTone;
}

/**
 * Achievements: the matters the Islamabad High Court's Lawyer's Calendar lists
 * under Arslan's enrolment no. 4413 (13 cases, all decided, read 2026-12-25 from
 * the court's own orders and judgments).
 *
 * Anonymised at Taimoor's request (2026-12-25): no client or other party names,
 * case numbers, dates, judges or amounts, so an entry can't be matched to a file
 * on the court's site. Outcomes are stated as the court recorded them, losses
 * included.
 *
 * TO CONFIRM WITH ARSLAN BEFORE MERGE: which entries to show, and that showing
 * case outcomes is acceptable under the Bar Council's advertising rules (see the
 * copy rules at the top of this file).
 */
export const ACHIEVEMENTS: CaseSummary[] = [
  {
    area: 'Criminal',
    matter: 'Post-arrest bail in a case of causing hurt, after the lower courts had refused it.',
    outcome: 'Bail granted.',
    tone: 'favourable',
  },
  {
    area: 'Constitutional',
    matter: "A company's writ petition against federal authorities.",
    outcome: 'Withdrawn, with permission to file a fresh petition.',
    tone: 'mixed',
  },
  {
    area: 'Public interest',
    matter:
      'Challenge to Assistant Commissioners exercising judicial powers, such as criminal trials, in the Islamabad Capital Territory.',
    outcome: 'Disposed of, as an earlier High Court judgment had already settled the question.',
    tone: 'mixed',
  },
  {
    area: 'Cybercrime',
    matter: 'Challenge to a bank account freeze ordered during a cybercrime enquiry.',
    outcome: 'Dismissed.',
    tone: 'unfavourable',
  },
  {
    area: 'Civil & property',
    matter: 'Challenge to an order that added a buyer of the property as a party to a civil suit.',
    outcome: 'Dismissed.',
    tone: 'unfavourable',
  },
  {
    area: 'Inheritance & property',
    matter: 'Challenge to an order that added a former tenant as a party to a dispute over heirship of a property.',
    outcome: 'Dismissed.',
    tone: 'unfavourable',
  },
  {
    area: 'Criminal records',
    matter: 'Petition for a police character certificate that had been withheld.',
    outcome: 'Resolved: the authorities agreed in court to issue the certificate.',
    tone: 'favourable',
  },
  {
    area: 'Civil appeal',
    matter: 'Second appeal against a civil court judgment and decree.',
    outcome: 'Dismissed for non-prosecution.',
    tone: 'unfavourable',
  },
  {
    area: 'Service',
    matter: 'Challenge to a departmental inquiry, with a claim for unpaid salary and allowances.',
    outcome: 'Dismissed.',
    tone: 'unfavourable',
  },
  {
    area: 'Property',
    matter:
      'Civil revision in a dispute over a house, on whether further witnesses and a forensic report could be brought in. Acted for the respondents.',
    outcome: "Partly allowed: the trial court's order was modified. The judgment was approved for law reporting.",
    tone: 'mixed',
  },
  {
    area: 'Contempt',
    matter: 'Contempt petition connected to the service matter below.',
    outcome: "Decided. The court's listing does not show the outcome.",
    tone: 'unknown',
  },
  {
    area: 'Service',
    matter: "Challenge to an employer's action while the employee's departmental appeal could not be heard.",
    outcome: 'Decided in the client\'s favour: the appeal is treated as pending and the order is kept on hold.',
    tone: 'favourable',
  },
  {
    area: 'Criminal & property',
    matter: 'Petition to have a police case registered over trespass and damage at rented premises.',
    outcome: 'Dismissed, though the court directed the police to act on the property damage complaint.',
    tone: 'mixed',
  },
];
