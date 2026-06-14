/**
 * Central content + type definitions for the firm site.
 *
 * Everything the marketing pages render lives here so non-developers can swap
 * in real copy without touching component logic. Icons are inline SVG path
 * data (24x24, currentColor) so they inherit text color and need no assets.
 */

export interface FirmInfo {
  name: string;
  shortName: string;
  tagline: string;
  jurisdiction: string;
  phone: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    zip: string;
  };
  hours: string;
}

export interface NavLink {
  label: string;
  /** Router path relative to the app root ('' is the home route). */
  path: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  /** SVG path(s) for a 24x24 `viewBox="0 0 24 24"` stroke icon. */
  icon: string;
}

export interface Attorney {
  id: string;
  name: string;
  title: string;
  barAdmission: string;
  /** Practice-area ids this attorney concentrates in (used for filtering). */
  practiceAreas: string[];
  bio: string;
  image: string;
}

export interface Differentiator {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  /** Attribution kept anonymized where client confidentiality applies. */
  attribution: string;
  matter: string;
  /** Optional headline outcome, e.g. "$4.2M recovered". */
  result?: string;
}

export const FIRM: FirmInfo = {
  name: 'Calloway & Hart LLP',
  shortName: 'Calloway & Hart',
  tagline: 'Experienced Legal Representation',
  jurisdiction: 'New York',
  phone: '(212) 555-0148',
  email: 'inquiries@callowayhart.com',
  address: {
    line1: 'One Liberty Plaza',
    line2: '42nd Floor',
    city: 'New York',
    state: 'NY',
    zip: '10006',
  },
  hours: 'Mon–Fri, 8:30 AM – 6:00 PM',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '' },
  { label: 'Practice Areas', path: 'practice-areas' },
  { label: 'About', path: 'about' },
  { label: 'Team', path: 'team' },
  { label: 'Contact', path: 'contact' },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'corporate',
    title: 'Corporate & Business Law',
    description:
      'Formation, governance, financing, and mergers & acquisitions guidance for companies at every stage of growth.',
    icon: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-3M9 9h.01M9 12h.01M9 15h.01M9 18h.01',
  },
  {
    id: 'litigation',
    title: 'Civil Litigation',
    description:
      'Strategic, trial-ready advocacy in commercial disputes, contract claims, and complex multi-party litigation.',
    icon: 'M3 6l9-3 9 3M5 10v8m14-8v8M3 18h18M12 7v11M9 10l3-1 3 1',
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    description:
      'Acquisitions, leasing, development, and financing for commercial and residential property transactions.',
    icon: 'M3 10l9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9z M9 21v-6h6v6',
  },
  {
    id: 'family',
    title: 'Family Law',
    description:
      'Compassionate counsel in divorce, custody, support, and prenuptial agreements with discretion and care.',
    icon: 'M12 21s-6.5-4.35-9-8.5A5 5 0 0 1 12 6a5 5 0 0 1 9 6.5C18.5 16.65 12 21 12 21z',
  },
  {
    id: 'employment',
    title: 'Employment Law',
    description:
      'Representation for employers and executives in contracts, compliance, discrimination, and wrongful termination.',
    icon: 'M20 7H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2',
  },
  {
    id: 'estate',
    title: 'Estate Planning',
    description:
      'Wills, trusts, probate, and wealth-transfer strategies that protect your legacy and your family.',
    icon: 'M12 3l8 4v5c0 4.4-3.4 8.3-8 9-4.6-.7-8-4.6-8-9V7l8-4z M9 12l2 2 4-4',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: 'Four Decades of Experience',
    description:
      'Our partners bring 40+ combined years before state and federal courts, with a track record built case by case.',
    icon: 'M12 8v4l3 3M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0z',
  },
  {
    title: 'Proven Results',
    description:
      'Hundreds of matters resolved through favorable settlements and verdicts that protect what matters most to clients.',
    icon: 'M5 21V8m7 13V3m7 18v-9',
  },
  {
    title: 'Client-First Service',
    description:
      'Direct partner access, transparent communication, and clear strategy — you are never just a case number.',
    icon: 'M17 20h5v-2a4 4 0 0 0-3-3.87M9 20H4v-2a4 4 0 0 1 3-3.87m5-1.13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  },
  {
    title: 'Tailored Strategy',
    description:
      'Every engagement starts by understanding your goals, then building a plan calibrated to your risk and budget.',
    icon: 'M12 2l2.4 7.4H22l-6 4.6 2.3 7.4L12 17l-6.3 4.4L8 14 2 9.4h7.6L12 2z',
  },
];

export const ATTORNEYS: Attorney[] = [
  {
    id: 'm-calloway',
    name: 'Margaret Calloway',
    title: 'Founding Partner',
    barAdmission: 'Admitted: New York (1998), U.S. District Court S.D.N.Y.',
    practiceAreas: ['corporate', 'litigation'],
    bio: 'Margaret leads the firm’s corporate and commercial litigation practice, advising founders and boards through high-stakes transactions and disputes.',
    image: 'https://i.pravatar.cc/480?img=47',
  },
  {
    id: 'd-hart',
    name: 'Daniel Hart',
    title: 'Founding Partner',
    barAdmission: 'Admitted: New York (2001), U.S. Court of Appeals 2nd Cir.',
    practiceAreas: ['litigation', 'employment'],
    bio: 'A seasoned trial lawyer, Daniel has tried more than 60 cases to verdict and chairs the firm’s employment and civil litigation groups.',
    image: 'https://i.pravatar.cc/480?img=12',
  },
  {
    id: 'p-nguyen',
    name: 'Priya Nguyen',
    title: 'Partner',
    barAdmission: 'Admitted: New York (2006), New Jersey (2007)',
    practiceAreas: ['real-estate', 'corporate'],
    bio: 'Priya guides developers and investors through complex acquisitions, leasing, and financing across the tri-state market.',
    image: 'https://i.pravatar.cc/480?img=45',
  },
  {
    id: 'j-okafor',
    name: 'James Okafor',
    title: 'Partner',
    barAdmission: 'Admitted: New York (2009)',
    practiceAreas: ['family', 'estate'],
    bio: 'James helps families navigate divorce, custody, and estate matters with a measured, discreet, and solution-focused approach.',
    image: 'https://i.pravatar.cc/480?img=33',
  },
  {
    id: 'r-bennett',
    name: 'Rachel Bennett',
    title: 'Senior Associate',
    barAdmission: 'Admitted: New York (2014)',
    practiceAreas: ['estate', 'corporate'],
    bio: 'Rachel designs estate and wealth-transfer plans for high-net-worth individuals, closely held businesses, and their families.',
    image: 'https://i.pravatar.cc/480?img=26',
  },
  {
    id: 's-alvarez',
    name: 'Sofia Alvarez',
    title: 'Associate',
    barAdmission: 'Admitted: New York (2018)',
    practiceAreas: ['employment', 'litigation'],
    bio: 'Sofia represents employers and executives in workplace disputes, compliance reviews, and severance negotiations.',
    image: 'https://i.pravatar.cc/480?img=20',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Calloway & Hart guided our company through a contentious acquisition with steady hands and sharp strategy. They protected our interests at every turn.',
    attribution: 'Chief Executive, Technology Company',
    matter: 'Corporate M&A',
    result: 'Transaction closed on favorable terms',
  },
  {
    id: 't2',
    quote:
      'After a year of stalled negotiations, their litigation team resolved our commercial dispute in a single mediation. The result exceeded what we thought possible.',
    attribution: 'Confidential Client',
    matter: 'Commercial Litigation',
    result: '$4.2M recovered',
  },
  {
    id: 't3',
    quote:
      'They handled my divorce with professionalism and genuine compassion. I always understood my options and never felt rushed into a decision.',
    attribution: 'Family Law Client',
    matter: 'Divorce & Custody',
  },
  {
    id: 't4',
    quote:
      'Priya’s command of the deal was remarkable. Our multi-property closing went off without a single surprise — exactly what you want in real estate counsel.',
    attribution: 'Managing Partner, Real Estate Fund',
    matter: 'Commercial Real Estate',
    result: '12-property portfolio acquired',
  },
];
