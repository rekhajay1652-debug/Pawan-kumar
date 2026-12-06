export type SectionId = 'home' | 'services' | 'portfolio' | 'about' | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  timeline: string;
  description: string;
  visualType: 'swatches' | 'photo' | 'flooring-tiles';
  image?: string;
  specs: string[];
  projectTypeOption: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  city: string;
  category: 'Corporate' | 'Bank Interior' | 'Workspace';
  image: string;
  area: string;
  duration: string;
  outcome: string;
  deliverables: string[];
}

export interface StatMetric {
  value: string;
  label: string;
  detail: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_commercial_interior_1796458220876.jpg';
export const STUDIO_IMAGE = '/src/assets/images/about_design_studio_1796458223074.jpg';

export const STATS: StatMetric[] = [
  {
    value: '15+',
    label: 'Years of Practice',
    detail: 'Established commercial fit-out specialists since 2011',
  },
  {
    value: '500+',
    label: 'Projects Delivered',
    detail: 'Corporate offices, bank branches & flagship lounges',
  },
  {
    value: '100+',
    label: 'Happy Clients',
    detail: 'Repeat institutional and enterprise mandates',
  },
  {
    value: '100%',
    label: 'On-Time Delivery',
    detail: 'Milestone-tracked handover with single-point supervision',
  },
];

export const PAINT_SWATCHES = [
  { code: 'L-01', name: 'Warm Alabaster', hex: '#ece9e1', darkText: true },
  { code: 'L-02', name: 'Travertine Stone', hex: '#aca492', darkText: true },
  { code: 'G-04', name: 'Brushed Brass', hex: '#d4b43a', darkText: true },
  { code: 'C-09', name: 'Obsidian Matte', hex: '#262626', darkText: false },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'paint-work',
    number: '01.',
    title: 'Paint Work',
    timeline: '7–14 days per 5,000 sq. ft.',
    description:
      'Low-VOC architectural coatings, textured mineral plasters, and precision PU wood finishes engineered for high-traffic lobbies and offices.',
    visualType: 'swatches',
    specs: [
      'Low-VOC matte & satin commercial emulsions',
      'Hand-troweled mineral lime & travertine textures',
      'Melamine and PU spray polish for timber trims',
      'Surface priming, crack-bridging putty & multi-coat QA',
    ],
    projectTypeOption: 'Commercial Building',
  },
  {
    id: 'plywood-panelling',
    number: '02.',
    title: 'Plywood & Panelling',
    timeline: '14–21 days fabrication & site fitment',
    description:
      'Marine-grade BWP plywood millwork, fluted veneer wall systems, and acoustic timber slats crafted with brushed brass inlays.',
    visualType: 'photo',
    image: '/src/assets/images/portfolio_corporate_office_1796458221565.jpg',
    specs: [
      'IS:710 BWP marine-grade plywood carcasses',
      'Natural teak & walnut book-matched veneers',
      'Fluted acoustic slat panels with felt backing',
      'Custom reception desks, storage & executive credenzas',
    ],
    projectTypeOption: 'Office Fit-out',
  },
  {
    id: 'false-ceiling',
    number: '03.',
    title: 'False Ceiling',
    timeline: '10–16 days framing & lighting cut-in',
    description:
      'Architectural coffered gypsum ceilings, suspended timber baffles, and recessed linear LED coves concealing HVAC and fire services.',
    visualType: 'photo',
    image: '/src/assets/images/portfolio_modern_workspace_1796458222777.jpg',
    specs: [
      'Moisture-resistant GI framing & gypsum board coves',
      'Suspended linear timber & acoustic mineral baffles',
      'Integrated linear LED profile channels & access hatches',
      'NRC 0.70+ acoustic absorption for boardrooms',
    ],
    projectTypeOption: 'Commercial Building',
  },
  {
    id: 'flooring',
    number: '04.',
    title: 'Flooring',
    timeline: '8–14 days levelling & stone laying',
    description:
      'Large-format Italian vitrified slabs, polished granite, brass floor dividers, and commercial engineered timber built for heavy footfall.',
    visualType: 'flooring-tiles',
    specs: [
      'Laser-levelled screed bed & epoxy grouting',
      'Large-format vitrified & honed marble-look slabs',
      'Brushed brass inlay transition strips',
      'Anti-skid commercial vinyl & engineered hardwood zones',
    ],
    projectTypeOption: 'Commercial Building',
  },
  {
    id: 'bank-interiors',
    number: '05.',
    title: 'Bank Interiors',
    timeline: '6–8 weeks turnkey branch handover',
    description:
      'Secure, brand-compliant bank branch fit-outs including marble teller counters, vault vestibule finishes, and acoustic customer lounges.',
    visualType: 'photo',
    image: '/src/assets/images/portfolio_bank_interior_1796458222194.jpg',
    specs: [
      'Custom teller & cash-handling counter stations',
      'Toughened glass & brass security partitions',
      'Branch manager cabins & customer lounge seating bays',
      'Strict adherence to banking security & MEP norms',
    ],
    projectTypeOption: 'Bank Interior',
  },
  {
    id: 'commercial-fitouts',
    number: '06.',
    title: 'Commercial Fit-outs',
    timeline: '8–12 weeks bare-shell to handover',
    description:
      'Complete bare-shell-to-turnkey corporate workspace contracting covering civil partitions, millwork, ceilings, electrical coordination, and finishes.',
    visualType: 'photo',
    image: HERO_IMAGE,
    specs: [
      'End-to-end civil, carpentry, ceiling & paint execution',
      'Double-glazed acoustic boardroom partitions',
      'Dedicated site engineer & weekly milestone reporting',
      'Single-point accountability from layout to handover',
    ],
    projectTypeOption: 'Office Fit-out',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'corporate-executive-floor',
    title: 'Meridian Capital Executive Floor',
    city: 'Gurugram, Cyber Hub',
    category: 'Corporate',
    image: '/src/assets/images/portfolio_corporate_office_1796458221565.jpg',
    area: '18,500 sq. ft.',
    duration: '11 Weeks',
    outcome:
      'Delivered 6 days ahead of lease commencement with 44 dB boardroom acoustic isolation',
    deliverables: [
      'Teak veneer wall panelling & fluted columns',
      'Recessed cove lighting false ceiling',
      'Double-glazed acoustic boardroom partitions',
      'Engineered timber & vitrified stone flooring',
    ],
  },
  {
    id: 'bank-branch-delhi',
    title: 'National Bank Flagship Branch',
    city: 'New Delhi, Connaught Place',
    category: 'Bank Interior',
    image: '/src/assets/images/portfolio_bank_interior_1796458222194.jpg',
    area: '6,200 sq. ft.',
    duration: '8 Weeks',
    outcome:
      'Completed turnkey branch fit-out with custom marble teller counters and brass detailing',
    deliverables: [
      'Custom marble & dark walnut teller counters',
      'Polished granite high-traffic branch flooring',
      'Brushed brass partition framing & signage',
      'Customer waiting lounge & manager cabins',
    ],
  },
  {
    id: 'vertex-workspace',
    title: 'Vertex Financial Advisory',
    city: 'Mumbai, BKC',
    category: 'Workspace',
    image: '/src/assets/images/portfolio_modern_workspace_1796458222777.jpg',
    area: '12,400 sq. ft.',
    duration: '9 Weeks',
    outcome:
      'Transformed bare shell into an acoustic timber-baffled workspace for 140 staff',
    deliverables: [
      'Suspended timber baffle acoustic ceiling',
      'Modular birch plywood workstation bays',
      'Matte charcoal architectural paint & LED strips',
      'Breakout lounge & collaborative zones',
    ],
  },
];

export const CONTACT_DETAILS = {
  company: 'Shree Shyam Designing Interiors',
  contactPerson: 'Pawan Kumar',
  address: 'Jaipur, Rajasthan 302006',
  phone: '+91 84325 47138',
  phoneHref: 'tel:+918432547138',
  email: 'rekhajay1652@gmail.com',
  hours: 'Monday – Saturday: 9:00 AM – 6:00 PM',
};
