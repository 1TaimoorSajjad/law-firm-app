/**
 * Central content + type definitions for the firm site.
 *
 * All marketing copy lives here so it can be updated without touching component
 * logic. Icons are Font Awesome class names (loaded via CDN in index.html).
 */

export interface FirmInfo {
  name: string;
  shortName: string;
  tagline: string;
  jurisdiction: string;
  principal: string;
  principalTitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  location: string;
  linkedin: string;
}

export interface NavLink {
  label: string;
  /** Router path relative to the app root ('' is the home route). */
  path: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface PracticeArea {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  featured: boolean;
}

export interface Differentiator {
  icon: string;
  title: string;
  description: string;
}

export interface Job {
  title: string;
  firm: string;
  period: string;
  location: string;
  current: boolean;
  icon: string;
  description: string;
  achievements: string[];
}

export interface Degree {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  level: string;
  icon: string;
  highlight: boolean;
  details: string;
}

export interface Skill {
  name: string;
  percentage: number;
  icon: string;
  category: string;
}

export interface ContactChannel {
  icon: string;
  label: string;
  value: string;
  link: string;
  description: string;
}

export const FIRM: FirmInfo = {
  name: 'Bukhari Law Associates',
  shortName: 'Bukhari Law',
  tagline: 'Expert Legal Counsel',
  jurisdiction: 'Islamabad',
  principal: 'Arslan Bukhari',
  principalTitle: 'Founding Partner · Advocate High Court',
  phone: '+92 335 480 3060',
  phoneHref: 'tel:+923354803060',
  email: 'arslanbukhari.as@gmail.com',
  location: 'Islamabad, Pakistan',
  linkedin: 'https://linkedin.com/in/syed-arslan-sabir-bukhari-a660642a0/',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '' },
  { label: 'Practice Areas', path: 'practice-areas' },
  { label: 'About', path: 'about' },
  { label: 'Careers', path: 'careers' },
  { label: 'Contact', path: 'contact' },
];

export const STATS: Stat[] = [
  { value: '9+', label: 'Years Experience', icon: 'fas fa-briefcase' },
  { value: '40+', label: 'Cases Managed', icon: 'fas fa-gavel' },
  { value: '5+', label: 'Years Active Practice', icon: 'fas fa-balance-scale' },
  { value: 'High Court', label: 'Appearances', icon: 'fas fa-landmark' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'civil',
    icon: 'fas fa-gavel',
    title: 'Civil Law',
    subtitle: 'Primary Specialization',
    description:
      'Expert representation in civil disputes, property matters, contractual conflicts, and civil litigation before District Courts, Civil Courts, and High Courts across Pakistan.',
    services: [
      'Property Disputes',
      'Contract Breach Claims',
      'Civil Litigation',
      'Injunction Applications',
      'Recovery Suits',
      'Declaratory Suits',
    ],
    featured: true,
  },
  {
    id: 'corporate',
    icon: 'fas fa-building',
    title: 'Corporate & Commercial Law',
    subtitle: 'Corporate Specialization',
    description:
      'Comprehensive legal services for businesses including corporate structuring, mergers & acquisitions, contract negotiation, joint ventures, and regulatory compliance for companies operating in Pakistan.',
    services: [
      'Contract Drafting & Review',
      'Corporate Governance',
      'Mergers & Acquisitions',
      'Regulatory Compliance',
      'Joint Ventures & Partnerships',
      'Commercial Dispute Resolution',
    ],
    featured: false,
  },
  {
    id: 'criminal',
    icon: 'fas fa-shield-alt',
    title: 'Criminal Law',
    subtitle: 'Defense & Prosecution',
    description:
      'Dedicated criminal defense and prosecution support with thorough case preparation, bail applications, and skilled courtroom advocacy to protect your rights and interests.',
    services: [
      'Criminal Defense',
      'Bail Applications',
      'FIR Registration Assistance',
      'Appeal Representation',
      'Anticipatory Bail',
      'Trial Representation',
    ],
    featured: false,
  },
  {
    id: 'family',
    icon: 'fas fa-users',
    title: 'Family Law',
    subtitle: 'Personal & Domestic',
    description:
      'Sensitive and professional handling of family legal matters including divorce, child custody, guardianship, inheritance disputes, and matrimonial property issues with compassion and confidentiality.',
    services: [
      'Divorce Proceedings',
      'Child Custody',
      'Guardianship',
      'Inheritance & Succession',
      'Maintenance Claims',
      'Khula Petitions',
    ],
    featured: false,
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    icon: 'fas fa-shield-alt',
    title: 'Integrity',
    description:
      'Honest, transparent counsel you can trust. Every matter is handled with candor and an unwavering commitment to your best interests.',
  },
  {
    icon: 'fas fa-handshake',
    title: 'Client-First',
    description:
      'Direct access to your advocate and clear communication at every stage. You are never just a case number.',
  },
  {
    icon: 'fas fa-bullseye',
    title: 'Precision',
    description:
      'Meticulous legal documentation and research — a perfect record of zero missed deadlines across every submission.',
  },
  {
    icon: 'fas fa-lightbulb',
    title: 'Strategy',
    description:
      'Outcomes-driven legal strategy tailored to your goals, your risk, and the realities of the courtroom.',
  },
];

export const EXPERIENCE: Job[] = [
  {
    title: 'Founding Partner',
    firm: 'Bukhari Law Associates',
    period: 'Jan 2022 — Present',
    location: 'Islamabad, Pakistan',
    current: true,
    icon: 'fas fa-star',
    description:
      'Established and lead a full-service law firm in Islamabad, providing expert legal counsel across corporate, civil, criminal, and family law matters.',
    achievements: [
      'Handled 40+ cases before Civil Courts, Family Courts, District Courts, and High Courts',
      'Providing comprehensive Legal Advisory and Strategic Consultation to corporate and individual clients',
      'Contract Management — drafting, reviewing, and negotiating high-value commercial agreements',
      'Conducting thorough Risk Assessment and implementing proactive legal risk mitigation strategies',
      'Leading Client Consultation sessions with a focus on outcomes-driven legal strategy',
      'Managing complete Legal Documentation including pleadings, petitions, and affidavits',
    ],
  },
  {
    title: 'Associate Lawyer & Legal Consultant',
    firm: 'Bukhari And Dabb Law Associates',
    period: 'Aug 2020 — Jan 2022',
    location: 'Islamabad, Pakistan',
    current: false,
    icon: 'fas fa-briefcase',
    description:
      'Served as an Associate Lawyer handling diverse legal matters with a focus on corporate and commercial law, achieving favorable client outcomes consistently.',
    achievements: [
      'Drafted and filed pleadings that secured favorable verdicts for clients across multiple case types',
      'Maintained zero missed deadlines throughout entire tenure — perfect record on all submissions',
      'Drafted high-quality commercial contracts and legal instruments for corporate clients',
      'Built and maintained strong long-term client relationships resulting in repeat business and referrals',
      'Conducted in-depth legal research supporting complex litigation and advisory work',
    ],
  },
  {
    title: 'Law Intern & Associate',
    firm: 'Syed Law Associates',
    period: 'Apr 2015 — Aug 2020',
    location: 'Chiniot, Pakistan',
    current: false,
    icon: 'fas fa-graduation-cap',
    description:
      'Started my legal career with 5 years of foundational experience, developing core skills in legal research, court procedures, and document preparation.',
    achievements: [
      'Conducted comprehensive legal research and prepared detailed case summaries for senior advocates',
      'Drafted legal notices, affidavits, and commercial contracts under senior supervision',
      'Attended court hearings across various civil and criminal matters, gaining courtroom experience',
      'Maintained organized legal records and managed case files with strict confidentiality',
      'Assisted in client consultations and initial case assessments',
    ],
  },
];

export const EDUCATION: Degree[] = [
  {
    degree: 'LLM',
    field: 'International & Maritime Law',
    institution: 'Bahria University',
    location: 'Islamabad, Pakistan',
    period: '2023 — 2025',
    level: 'Postgraduate',
    icon: 'fas fa-graduation-cap',
    highlight: true,
    details:
      'Advanced specialization in International & Maritime Law, covering cross-border legal frameworks, international trade, and maritime regulations.',
  },
  {
    degree: 'LLB',
    field: "Honor's Degree",
    institution: 'G.C.U.F University',
    location: 'Faisalabad, Pakistan',
    period: '2015 — 2020',
    level: 'Undergraduate',
    icon: 'fas fa-university',
    highlight: false,
    details:
      'Comprehensive law degree covering constitutional, civil, criminal, corporate, and administrative law with honors distinction.',
  },
  {
    degree: 'Intermediate',
    field: 'Arts',
    institution: 'Punjab College',
    location: 'Lahore, Pakistan',
    period: '2013 — 2015',
    level: 'Intermediate',
    icon: 'fas fa-school',
    highlight: false,
    details:
      'Higher secondary education in Arts stream, building foundational knowledge in humanities and social sciences.',
  },
  {
    degree: 'Matriculation',
    field: 'Arts',
    institution: 'Misali Public School',
    location: 'Lahore, Pakistan',
    period: '2011 — 2013',
    level: 'Secondary',
    icon: 'fas fa-book',
    highlight: false,
    details:
      'Secondary school education providing a strong academic foundation for further studies in law and humanities.',
  },
];

export const SKILLS: Skill[] = [
  { name: 'Legal Advisory & Consultation', percentage: 97, icon: 'fas fa-comments', category: 'Core' },
  { name: 'Litigation & Court Representation', percentage: 92, icon: 'fas fa-gavel', category: 'Core' },
  { name: 'Contract Drafting & Negotiation', percentage: 95, icon: 'fas fa-file-contract', category: 'Core' },
  { name: 'Legal Research & Analysis', percentage: 94, icon: 'fas fa-search', category: 'Research' },
  { name: 'Corporate & Commercial Law', percentage: 96, icon: 'fas fa-building', category: 'Specialty' },
  { name: 'Risk Assessment & Compliance', percentage: 90, icon: 'fas fa-shield-alt', category: 'Specialty' },
  { name: 'Legal Documentation', percentage: 93, icon: 'fas fa-file-alt', category: 'Core' },
  { name: 'Client Relationship Management', percentage: 98, icon: 'fas fa-handshake', category: 'Soft Skills' },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    icon: 'fas fa-phone-alt',
    label: 'Phone',
    value: '+92 335 480 3060',
    link: 'tel:+923354803060',
    description: 'Available Mon–Sat, 9am–6pm',
  },
  {
    icon: 'fas fa-envelope',
    label: 'Email',
    value: 'arslanbukhari.as@gmail.com',
    link: 'mailto:arslanbukhari.as@gmail.com',
    description: 'Response within 24 hours',
  },
  {
    icon: 'fas fa-map-marker-alt',
    label: 'Location',
    value: 'Islamabad, Pakistan',
    link: 'https://maps.google.com/?q=Islamabad,Pakistan',
    description: 'Federal Capital Territory',
  },
  {
    icon: 'fab fa-linkedin',
    label: 'LinkedIn',
    value: 'syed-arslan-sabir-bukhari',
    link: 'https://linkedin.com/in/syed-arslan-sabir-bukhari-a660642a0/',
    description: 'Connect professionally',
  },
];

/** Careers page copy. There are no listed openings: applicants email a CV. */
export const CAREERS = {
  subtitle: `Interested in working with ${FIRM.name}? Send us your CV.`,
  heading: 'Build Your Legal Career With Us',
  intro:
    'We are always glad to hear from advocates, associates, legal interns, and support staff who share our commitment to integrity and careful, client-first work.',
  emailSubject: 'CV for Bukhari Law Associates',
  include: [
    'Your CV, attached as a PDF or Word file',
    'The kind of role you are interested in',
    'Your areas of legal interest or experience',
    'A phone number where we can reach you',
  ],
};

export const OFFICE_HOURS = [
  { day: 'Monday — Friday', time: '9:00 AM – 6:00 PM', closed: false },
  { day: 'Saturday', time: '10:00 AM – 2:00 PM', closed: false },
  { day: 'Sunday', time: 'By Appointment', closed: true },
];
