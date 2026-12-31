export type ClientCategory =
  | 'Automotive & Mobility'
  | 'Pharmaceuticals & Healthcare'
  | 'Food & Beverages'
  | 'Dairy & Agro'
  | 'Consumer & Apparel'
  | 'Industrial & Plastics';

export interface ClientProfile {
  id: string;
  seq: string;
  name: string;
  brandNote?: string;
  category: ClientCategory;
  sector: string;
  location: string;
  logoUrl?: string; // Place verified official PNG/SVG/WebP under public/assets/logos/
  image: string;
  description: string;
  packagingContext: string;
  featured?: boolean;
  accentTone?: string;
}

export const CLIENT_CATEGORIES: ClientCategory[] = [
  'Automotive & Mobility',
  'Pharmaceuticals & Healthcare',
  'Food & Beverages',
  'Dairy & Agro',
  'Consumer & Apparel',
  'Industrial & Plastics',
];

/**
 * Complete verified client directory (21 corporate references)
 * compiled strictly from the supplied GNG Cartons company profile PDF
 * and client spreadsheet. Zero fabricated logos, testimonials, or contract figures.
 */
export const CLIENT_PROFILES: ClientProfile[] = [
  {
    id: 'titan',
    seq: '01',
    name: 'Titan Company Ltd.',
    category: 'Consumer & Apparel',
    sector: 'Watches, Jewellery & Lifestyle',
    location: 'Hosur / Bengaluru',
    image: '/assets/images/clients/titan-lifestyle.jpg',
    description:
      'Leading Indian watch, jewellery, and lifestyle manufacturer with major operations in the Hosur industrial region.',
    packagingContext:
      'Precision presentation packaging, rigid board structures, and protective retail cartons aligned with fine lifestyle standards.',
    featured: true,
    accentTone: '#765747',
  },
  {
    id: 'tvs-motor',
    seq: '02',
    name: 'TVS Motor Company Ltd.',
    category: 'Automotive & Mobility',
    sector: 'Two-Wheelers & Mobility Manufacturing',
    location: 'Hosur / India',
    image: '/assets/images/clients/automotive-parts.jpg',
    description:
      'Major Indian manufacturer of motorcycles, scooters, and mobility components serving domestic and global markets.',
    packagingContext:
      'Heavy-duty corrugated cartons, multi-wall transit shippers, and structured industrial packaging for automotive assemblies and spares.',
    featured: true,
    accentTone: '#46352D',
  },
  {
    id: 'veedol',
    seq: '03',
    name: 'Veedol Corporation Ltd.',
    brandNote: 'Formerly Tide Water Oil Co. (India) Ltd.',
    category: 'Automotive & Mobility',
    sector: 'Automotive & Industrial Lubricants',
    location: 'Chennai',
    image: '/assets/images/products/battery-boxes.jpg',
    description:
      'Established lubricant manufacturer supplying automotive engine oils and industrial fluids nationwide.',
    packagingContext:
      'Printed corrugated master cartons designed to carry dense bottle configurations safely across regional and interstate distribution.',
    featured: false,
    accentTone: '#8C4F2B',
  },
  {
    id: 'hatsun',
    seq: '04',
    name: 'Hatsun Agro Products Ltd.',
    brandNote: 'Arun Ice-Cream',
    category: 'Dairy & Agro',
    sector: 'Dairy & Frozen Food Products',
    location: 'Chennai',
    image: '/assets/images/products/ice-cream-boxes.jpg',
    description:
      'Prominent Indian dairy enterprise known for ice cream, cooking butter, and chilled dairy brands across South India.',
    packagingContext:
      'Cold-chain conscious corrugated shippers and printed cartons engineered for frozen desserts and bulk dairy transport.',
    featured: true,
    accentTone: '#6B5B53',
  },
  {
    id: 'apex-labs',
    seq: '05',
    name: 'Apex Laboratories Pvt. Ltd.',
    category: 'Pharmaceuticals & Healthcare',
    sector: 'Pharmaceutical & Healthcare Formulations',
    location: 'India',
    image: '/assets/images/clients/pharma-lab.jpg',
    description:
      'Established pharmaceutical company developing and manufacturing healthcare formulations for clinical and retail markets.',
    packagingContext:
      'Clean, legible printed outer cartons and disciplined secondary corrugated shippers supporting regulated healthcare distribution.',
    featured: true,
    accentTone: '#524944',
  },
  {
    id: 'medimix',
    seq: '06',
    name: 'Medimix',
    category: 'Consumer & Apparel',
    sector: 'Personal Care & Ayurvedic Wellness',
    location: 'India',
    image: '/assets/images/clients/ayurveda-herbal.jpg',
    description:
      'Recognised heritage personal care brand rooted in Ayurvedic formulations and everyday skin wellness.',
    packagingContext:
      'Printed retail cartons, duplex boxes, and durable outer corrugated shippers balancing shelf presence with safe transit.',
    accentTone: '#685948',
  },
  {
    id: 'tampcol',
    seq: '07',
    name: 'TAMPCOL',
    category: 'Pharmaceuticals & Healthcare',
    sector: 'Herbal & Traditional Medicines',
    location: 'Tamil Nadu',
    image: '/assets/images/clients/ayurveda-herbal.jpg',
    description:
      'Tamil Nadu Medicinal Plant Farms and Herbal Medicine Corporation specialising in traditional healthcare products.',
    packagingContext:
      'Corrugated bulk shipping cartons and printed outer packs supporting institutional and retail herbal medicine supply.',
    accentTone: '#5D534A',
  },
  {
    id: 'skm-siddha',
    seq: '08',
    name: 'SKM Siddha and Ayurvedha Company Ltd.',
    category: 'Pharmaceuticals & Healthcare',
    sector: 'Siddha & Ayurvedic Healthcare',
    location: 'India',
    image: '/assets/images/clients/ayurveda-herbal.jpg',
    description:
      'Traditional Siddha and Ayurvedic medicine producer delivering natural formulations across clinics and consumer channels.',
    packagingContext:
      'Structured corrugated shippers and printed secondary cartons protecting glass bottles, jars, and wellness packs.',
    accentTone: '#6D5443',
  },
  {
    id: 'ramraj',
    seq: '09',
    name: 'Ramraj Cottons',
    category: 'Consumer & Apparel',
    sector: 'Apparel & Cotton Textiles',
    location: 'Tirupur',
    image: '/assets/images/products/paper-carry-bags.jpg',
    description:
      'Leading South Indian cotton apparel and textile brand recognised for heritage garments and retail presence.',
    packagingContext:
      'Printed duplex apparel boxes, brand-ready paper carry bags, and clean garment master cartons.',
    accentTone: '#765747',
  },
  {
    id: 'aachi',
    seq: '10',
    name: 'Aachi Masala',
    category: 'Food & Beverages',
    sector: 'Spices, Masalas & Packaged Foods',
    location: 'Chennai',
    image: '/assets/images/products/printed-duplex.jpg',
    description:
      'Major Indian spice and packaged food brand serving retail households and international food markets.',
    packagingContext:
      'High-clarity printed cartons and multi-wall corrugated cases designed for rapid FMCG replenishment.',
    accentTone: '#8C4F2B',
  },
  {
    id: 'skm-egg',
    seq: '11',
    name: 'SKM Egg Products Export (India) Ltd.',
    category: 'Dairy & Agro',
    sector: 'Processed Egg Products & Exports',
    location: 'India',
    image: '/assets/images/products/corrugated-5ply.jpg',
    description:
      'Export-oriented processed egg products manufacturer serving international food and bakery industries.',
    packagingContext:
      'Sturdy multi-wall corrugated export cartons supporting stacked palletisation and hygienic food logistics.',
    accentTone: '#5A4A40',
  },
  {
    id: 'ovobel',
    seq: '12',
    name: 'OVOBEL Foods Ltd.',
    category: 'Food & Beverages',
    sector: 'Food Ingredients & Exports',
    location: 'India',
    image: '/assets/images/products/corrugated-5ply.jpg',
    description:
      'Specialised food ingredient manufacturer supplying domestic and global commercial food processors.',
    packagingContext:
      'Reliable corrugated outer containers built for uniform stacking and long-distance food ingredient transport.',
    accentTone: '#6B5647',
  },
  {
    id: 'neo-foods',
    seq: '13',
    name: 'Neo Foods Pvt. Ltd.',
    category: 'Food & Beverages',
    sector: 'Preserved & Packaged Food Products',
    location: 'India',
    image: '/assets/images/products/printed-duplex.jpg',
    description:
      'Packaged food manufacturer delivering culinary ingredients and preserved foods across retail and foodservice.',
    packagingContext:
      'Partitioned corrugated shippers and printed cartons protecting glass jars and retail packs in transit.',
    accentTone: '#725B4A',
  },
  {
    id: 'flex-foods',
    seq: '14',
    name: 'Flex Foods Ltd.',
    category: 'Food & Beverages',
    sector: 'Freeze-Dried & Dehydrated Foods',
    location: 'India',
    image: '/assets/images/products/bulk-containers.jpg',
    description:
      'Manufacturer and exporter of freeze-dried, air-dried, and specialty food products.',
    packagingContext:
      'Protective multi-ply corrugated shipping cartons built for lightweight yet crush-sensitive export loads.',
    accentTone: '#5E4F45',
  },
  {
    id: 'iqf-foods',
    seq: '15',
    name: 'IQF Foods Pvt. Ltd.',
    category: 'Food & Beverages',
    sector: 'Individually Quick Frozen Foods',
    location: 'India',
    image: '/assets/images/products/ice-cream-boxes.jpg',
    description:
      'Frozen food processor supplying Individually Quick Frozen vegetables and food products.',
    packagingContext:
      'Moisture-conscious cold-chain corrugated cartons supporting freezer storage and refrigerated distribution.',
    accentTone: '#5C5855',
  },
  {
    id: 'kuppanna-poultry',
    seq: '16',
    name: 'Kuppanna Poultry Farm',
    category: 'Dairy & Agro',
    sector: 'Agro & Poultry Operations',
    location: 'India',
    image: '/assets/images/products/corrugated-5ply.jpg',
    description:
      'Established poultry and agro-business operation serving regional food supply chains.',
    packagingContext:
      'Practical ventilated and heavy-duty corrugated transport cartons engineered for agro-distribution.',
    accentTone: '#6B5749',
  },
  {
    id: 'apa-engineering',
    seq: '17',
    name: 'APA Engineering Pvt. Ltd.',
    category: 'Industrial & Plastics',
    sector: 'Engineering & Global Sourcing',
    location: 'India',
    image: '/assets/images/home/hero-facility.jpg',
    description:
      'Precision engineering and industrial manufacturing solutions partner supporting global OEM supply chains.',
    packagingContext:
      'Heavy-duty corrugated master packs and protective internal cushioning for machined metal components.',
    accentTone: '#46352D',
  },
  {
    id: 'techno-rings',
    seq: '18',
    name: 'Techno Rings Pvt. Ltd.',
    category: 'Industrial & Plastics',
    sector: 'Precision Rings & Engineering',
    location: 'Mysore',
    image: '/assets/images/home/hero-facility.jpg',
    description:
      'Specialised precision engineering manufacturer supplying rings and machined components from Mysore.',
    packagingContext:
      'High-strength corrugated cartons and anti-abrasion internal separators protecting precision-turned steel parts.',
    accentTone: '#4E4641',
  },
  {
    id: 'ssf-plastic',
    seq: '19',
    name: 'SSF Plastic India Ltd.',
    category: 'Industrial & Plastics',
    sector: 'Industrial Plastics & Moulding',
    location: 'India',
    image: '/assets/images/products/bulk-containers.jpg',
    description:
      'Industrial plastics manufacturer supplying moulded components and packaging-grade plastic products.',
    packagingContext:
      'Large-format bulk corrugated cartons streamlining factory transfers and warehouse pallet stacking.',
    accentTone: '#5B504A',
  },
  {
    id: 'avon',
    seq: '20',
    name: 'Avon Plastic Industries Pvt. Ltd.',
    category: 'Industrial & Plastics',
    sector: 'Industrial Plastics',
    location: 'Jigani Ind. Area, Bengaluru',
    image: '/assets/images/products/bulk-containers.jpg',
    description:
      'Industrial plastics manufacturing operation located in the Jigani Industrial Area near Bengaluru.',
    packagingContext:
      'Bulk corrugated shipping containers and multi-wall cartons built for consolidated industrial dispatch.',
    accentTone: '#524943',
  },
  {
    id: 'first-steps',
    seq: '21',
    name: 'First Steps Baby Wear',
    category: 'Consumer & Apparel',
    sector: 'Infant Apparel & Consumer Goods',
    location: 'Hosur',
    image: '/assets/images/products/paper-carry-bags.jpg',
    description:
      'Hosur-based baby wear and infant apparel manufacturer serving domestic and export retail markets.',
    packagingContext:
      'Clean retail duplex boxes, smooth-liner inner cartons, and export-ready corrugated shipping packs.',
    accentTone: '#7B6456',
  },
];
