export const COMPANY = {
  name: 'GNG CARTONS PRIVATE LIMITED',
  shortName: 'GNG Cartons',
  cin: 'U21095TZ2017PTC029813',
  incorporationDate: '26 December 2017',
  roc: 'Coimbatore, Tamil Nadu',
  status: 'Active (subject to latest official verification)',
  gstin: '33AAHCG1263D1Z3',
  email: 'gngcartons@gmail.com',
  website: 'https://www.gngcartons.in',
  websiteDisplay: 'www.gngcartons.in',
  positioning: 'Packaging Expertise. Manufacturing Precision. Industrial Commitment.',
  tagline: 'We lead... Others follow...',
  primaryPhone: '9366634455',
  primaryPhoneFormatted: '+91 93666 34455',
  additionalPhones: ['8668091608', '8668091616', '8668091607'],
  allPhonesFormatted: [
    '+91 93666 34455',
    '+91 86680 91608',
    '+91 86680 91616',
    '+91 86680 91607',
  ],
  whatsappUrl: 'https://wa.me/919366634455',
  registeredOffice: {
    label: 'Registered Office',
    lines: [
      'D No. 3/188, Gandhi Nagar,',
      'Thorapalli Agraharam (Pennamadam),',
      'Hosur, Krishnagiri, Tamil Nadu – 635109',
    ],
    full: 'D No. 3/188, Gandhi Nagar, Thorapalli Agraharam (Pennamadam), Hosur, Krishnagiri, Tamil Nadu – 635109',
  },
  manufacturingUnit: {
    label: 'Manufacturing Facility (Company Profile)',
    lines: [
      'SF No. 927/4 & 930/4A, Bairamangalam Village,',
      'Kelamangalam Road, Denkanikotta Tk.,',
      'Krishnagiri Dt., Hosur, Tamil Nadu – 635113',
    ],
    full: 'SF No. 927/4 & 930/4A, Bairamangalam Village, Kelamangalam Road, Denkanikotta Tk., Krishnagiri Dt., Tamil Nadu – 635113',
    note: 'Company profile PDF lists S.No. 927, Bairamangalam Village, PIN 635113. Verify exact survey subdivision against latest company documentation if required for dispatch or statutory records.',
  },
  historyNote:
    'The company profile describes over two decades of manufacturing experience (referencing 2002 as the origin of operations). The present corporate entity, GNG CARTONS PRIVATE LIMITED, was legally incorporated on 26 December 2017.',
  capacityNote:
    'Company requirement documentation references an approximate 1.5 lakh sq. ft. facility footprint and approximately 1,00,000 boxes/day production capacity. These figures are subject to formal company confirmation prior to contractual specification.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Bairamangalam+Kelamangalam+Road+Hosur+Tamil+Nadu+635113',
  registeredOfficeMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Thorapalli+Agraharam+Hosur+Tamil+Nadu+635109',
};

export interface NavItem {
  label: string;
  to: string;
  hasDropdown?: 'products' | 'services';
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products', hasDropdown: 'products' },
  { label: 'Services', to: '/services', hasDropdown: 'services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Quality', to: '/quality' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
];

export interface ClientReference {
  id: string;
  name: string;
  brandNote?: string;
  location: string;
  sector: string;
  monogram: string;
}

export const CLIENTS: ClientReference[] = [
  {
    id: 'titan',
    name: 'Titan Company Ltd.',
    location: 'Hosur / Bengaluru',
    sector: 'Watches, Jewellery & Lifestyle',
    monogram: 'TC',
  },
  {
    id: 'tvs-motor',
    name: 'TVS Motor Company Ltd.',
    location: 'India',
    sector: 'Automobile & Mobility',
    monogram: 'TV',
  },
  {
    id: 'veedol',
    name: 'Veedol Corporation Ltd.',
    brandNote: 'Formerly Tide Water Oil Co. (India) Ltd.',
    location: 'Chennai',
    sector: 'Automotive Lubricants',
    monogram: 'VC',
  },
  {
    id: 'hatsun',
    name: 'Hatsun Agro Products Ltd.',
    brandNote: 'Arun Ice-Cream',
    location: 'Chennai',
    sector: 'Dairy & Frozen Food',
    monogram: 'HA',
  },
  {
    id: 'apex-labs',
    name: 'Apex Laboratories Pvt. Ltd.',
    location: 'India',
    sector: 'Pharmaceutical & Healthcare',
    monogram: 'AL',
  },
  {
    id: 'medimix',
    name: 'Medimix',
    location: 'India',
    sector: 'Personal Care & Consumer Products',
    monogram: 'MX',
  },
  {
    id: 'tampcol',
    name: 'TAMPCOL',
    location: 'Tamil Nadu',
    sector: 'Pharmaceutical & Herbal Products',
    monogram: 'TM',
  },
  {
    id: 'skm-siddha',
    name: 'SKM Siddha and Ayurvedha Company Ltd.',
    location: 'India',
    sector: 'Ayurveda & Healthcare',
    monogram: 'SS',
  },
  {
    id: 'ramraj',
    name: 'Ramraj Cottons',
    location: 'Tirupur',
    sector: 'Apparel & Textiles',
    monogram: 'RC',
  },
  {
    id: 'aachi',
    name: 'Aachi Masala',
    location: 'Chennai',
    sector: 'Food Products & FMCG',
    monogram: 'AM',
  },
  {
    id: 'skm-egg',
    name: 'SKM Egg Products Export (India) Ltd.',
    location: 'India',
    sector: 'Food Products & Exports',
    monogram: 'SE',
  },
  {
    id: 'ovobel',
    name: 'OVOBEL Foods Ltd.',
    location: 'India',
    sector: 'Food Processing & Exports',
    monogram: 'OF',
  },
  {
    id: 'neo-foods',
    name: 'Neo Foods Pvt. Ltd.',
    location: 'India',
    sector: 'Food Products',
    monogram: 'NF',
  },
  {
    id: 'flex-foods',
    name: 'Flex Foods Ltd.',
    location: 'India',
    sector: 'Food Processing & Exports',
    monogram: 'FF',
  },
  {
    id: 'iqf-foods',
    name: 'IQF Foods Pvt. Ltd.',
    location: 'India',
    sector: 'Frozen Food Products',
    monogram: 'IQ',
  },
  {
    id: 'kuppanna-poultry',
    name: 'Kuppanna Poultry Farm',
    location: 'India',
    sector: 'Agro & Poultry',
    monogram: 'KP',
  },
  {
    id: 'apa-engineering',
    name: 'APA Engineering Pvt. Ltd.',
    location: 'India',
    sector: 'Engineering & Manufacturing',
    monogram: 'AE',
  },
  {
    id: 'techno-rings',
    name: 'Techno Rings Pvt. Ltd.',
    location: 'Mysore',
    sector: 'Precision Engineering',
    monogram: 'TR',
  },
  {
    id: 'ssf-plastic',
    name: 'SSF Plastic India Ltd.',
    location: 'India',
    sector: 'Industrial Plastics',
    monogram: 'SP',
  },
  {
    id: 'avon',
    name: 'Avon Plastic Industries Pvt. Ltd.',
    location: 'Jigani Ind. Area, Bengaluru',
    sector: 'Industrial Plastics',
    monogram: 'AP',
  },
  {
    id: 'first-steps',
    name: 'First Steps Baby Wear',
    location: 'Hosur',
    sector: 'Garments & Consumer Goods',
    monogram: 'FS',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const AEO_FAQS: FaqItem[] = [
  {
    question: 'What is corrugated packaging?',
    answer:
      'Corrugated packaging consists of a fluted (wavy) kraft paper medium bonded between one or more flat linerboards. The arched flute structure creates a lightweight yet rigid board capable of cushioning impacts, resisting vertical stacking loads, and protecting products through warehousing and long-distance transit.',
  },
  {
    question: 'What is the difference between 3-ply and 5-ply corrugated boxes?',
    answer:
      'A 3-ply (single-wall) box contains one fluted medium sandwiched between two linerboards and is suited for lighter retail, consumer, and inner shipping loads. A 5-ply (double-wall) box alternates three linerboards with two fluted layers, providing substantially higher stacking resistance, edge crush strength, and puncture protection for heavier industrial or export goods.',
  },
  {
    question: 'What is E-flute packaging?',
    answer:
      'E-flute is a fine, thin corrugated profile with closely spaced flutes. Its flat, smooth exterior liner supports crisp multi-colour offset printing and lamination while remaining stronger than plain folding paperboard. It is widely used for printed retail cartons, electronics accessories, garments, and presentation boxes.',
  },
  {
    question: 'What are rigid board boxes?',
    answer:
      'Rigid board boxes (often called set-up boxes) are constructed from thick, high-density paperboard wrapped in printed or textured cover papers. Unlike folding cartons, they do not collapse flat and offer crisp 90-degree edges, tactile durability, and premium presentation suited to watches, luxury goods, and corporate gifting.',
  },
  {
    question: 'How is packaging strength tested?',
    answer:
      'Paperboard and finished boxes are evaluated using dedicated laboratory instruments including Compression Strength Testers (BCT) for stacking loads, Bursting Strength Testers for puncture resistance, Edge Crush Testers (ECT) and Ring Crush Testers (RCT) for flute and paperboard rigidity, COBB Testers for surface water absorption, Moisture Meters, and GSM Testers.',
  },
  {
    question: 'How do businesses select suitable industrial packaging?',
    answer:
      'Selection depends on product weight, fragility, stacking height in storage, transit mode, moisture exposure, and branding needs. Combining the right board construction (3-ply, 5-ply, 7-ply, E-flute, or rigid board) with internal cushioning such as partitions or EPE/XLPE/PU foam ensures reliable protection without unnecessary material waste.',
  },
];
