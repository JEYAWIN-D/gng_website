import { IMAGES } from './imageRegistry';

export interface ServiceItem {
  slug: string;
  code: string;
  name: string;
  category: 'Core Manufacturing' | 'Print & Surface Finishing' | 'Line & Contract Solutions';
  verification: 'verified' | 'confirm';
  summary: string;
  howItSupports: string;
  applications: string[];
  image: string;
  relatedProductSlugs: string[];
}

// All 14 individual services per specification
export const SERVICES: ServiceItem[] = [
  {
    slug: 'custom-packaging-development',
    code: '01',
    name: 'Custom Packaging Development',
    category: 'Line & Contract Solutions',
    verification: 'verified',
    summary: 'Collaborative structural design adapting box geometry, flute grade, and internal protection directly to product weight and transit demands.',
    howItSupports: 'Reduces transit damage and excess void fill by matching board construction and internal partitions to real handling cycles before full production.',
    applications: ['New product launches', 'Transit damage reduction', 'Material optimisation'],
    image: IMAGES.services.customPackaging,
    relatedProductSlugs: ['partition-trays', 'epe-foam-packaging', 'battery-boxes'],
  },
  {
    slug: 'corrugated-packaging-manufacturing',
    code: '02',
    name: 'Corrugated Packaging Manufacturing',
    category: 'Core Manufacturing',
    verification: 'verified',
    summary: 'In-house production of single-wall, 5-ply double-wall, 7-ply, and E-flute corrugated boards and finished shipping cartons.',
    howItSupports: 'Delivers uniform board flatness, consistent caliper thickness, and repeatable stacking strength across recurring industrial orders.',
    applications: ['Master shipping cartons', 'Bulk industrial containers', 'Auto-erected line cartons'],
    image: IMAGES.services.corrugatedMfg,
    relatedProductSlugs: ['3-ply-corrugated-boxes', '5-ply-corrugated-boxes', '7-ply-corrugated-boxes'],
  },
  {
    slug: 'offset-printing',
    code: '03',
    name: 'Offset Printing',
    category: 'Print & Surface Finishing',
    verification: 'verified',
    summary: 'Precision sheet-fed offset printing engineered for sharp typography, clean halftones, and brand-accurate retail carton graphics.',
    howItSupports: 'Provides photographic clarity and colour consistency across duplex cartons, litho-laminated top sheets, posters, and catalogues.',
    applications: ['Printed duplex boxes', 'Litho-laminated E-flute packs', 'Product catalogues'],
    image: IMAGES.services.offsetPrinting,
    relatedProductSlugs: ['printed-duplex-boxes', 'printed-catalogues', 'advertisement-posters'],
  },
  {
    slug: 'multi-colour-printing',
    code: '04',
    name: 'Multi-Colour Printing',
    category: 'Print & Surface Finishing',
    verification: 'verified',
    summary: 'Coordinated multi-colour ink runs uniting complex brand artwork with accurate registration across cartons and collateral.',
    howItSupports: 'Keeps product families visually uniform across retail shelves, point-of-sale displays, and dealer packaging.',
    applications: ['Retail FMCG packaging', 'Apparel & food boxes', 'Branded carry bags'],
    image: IMAGES.services.multiColour,
    relatedProductSlugs: ['printed-duplex-boxes', 'printed-e-flute-boxes', 'laminated-corrugated-boxes'],
  },
  {
    slug: 'lamination',
    code: '05',
    name: 'Lamination',
    category: 'Print & Surface Finishing',
    verification: 'verified',
    summary: 'Protective surface film lamination and litho sheet-to-flute bonding uniting durability with elevated visual polish.',
    howItSupports: 'Shields printed artwork against scuffing, fingerprints, and ambient moisture while strengthening retail corrugated boards.',
    applications: ['Litho-laminated cartons', 'Printed carry bags', 'Rigid box wrap sheets'],
    image: IMAGES.services.lamination,
    relatedProductSlugs: ['laminated-corrugated-boxes', 'printed-e-flute-boxes', 'printed-paper-carry-bags'],
  },
  {
    slug: 'foiling',
    code: '06',
    name: 'Foiling',
    category: 'Print & Surface Finishing',
    verification: 'verified',
    summary: 'Heat-transferred metallic foil stamping imparting crisp silver, gold, or subtle tonal highlights to premium cartons.',
    howItSupports: 'Creates unmistakable tactile refinement and visual hierarchy on flagship retail and gifting structures.',
    applications: ['Watch & jewellery boxes', 'Luxury gift packaging', 'Brand marks on duplex cartons'],
    image: IMAGES.services.foiling,
    relatedProductSlugs: ['rigid-board-boxes', 'watch-boxes', 'premium-gift-boxes'],
  },
  {
    slug: 'embossing',
    code: '07',
    name: 'Embossing',
    category: 'Print & Surface Finishing',
    verification: 'verified',
    summary: 'Precision sculpted relief raising logos, emblems, or architectural patterns physically from the paperboard surface.',
    howItSupports: 'Adds tactile sophistication without heavy ink coverage, elevating unboxing perception across premium lines.',
    applications: ['Rigid presentation boxes', 'High-end retail cartons', 'Corporate gifting covers'],
    image: IMAGES.services.embossing,
    relatedProductSlugs: ['rigid-board-boxes', 'watch-boxes', 'printed-paper-carry-bags'],
  },
  {
    slug: 'uv-coating-and-drip-off',
    code: '08',
    name: 'UV Coating & Drip-Off',
    category: 'Print & Surface Finishing',
    verification: 'verified',
    summary: 'Selective high-gloss UV highlights and contrasting matte-gloss drip-off texture finishes applied inline or offline.',
    howItSupports: 'Draws visual attention to key brand elements while protecting printed paperboard against surface wear.',
    applications: ['Consumer product cartons', 'Printed duplex retail packs', 'Catalogue covers'],
    image: IMAGES.services.uvCoating,
    relatedProductSlugs: ['printed-duplex-boxes', 'printed-e-flute-boxes', 'printed-catalogues'],
  },
  {
    slug: 'folder-gluing',
    code: '09',
    name: 'Folder Gluing',
    category: 'Core Manufacturing',
    verification: 'verified',
    summary: 'Automated folding and precision side-seam gluing with auto-bundling for square, line-ready carton stacks.',
    howItSupports: 'Eliminates misalignment on customer filling lines and speeds up high-volume packing handover.',
    applications: ['High-volume duplex cartons', 'Printed E-flute mailers', 'Retail folding boxes'],
    image: IMAGES.services.folderGluing,
    relatedProductSlugs: ['printed-duplex-boxes', '3-ply-corrugated-boxes', '5-ply-corrugated-boxes'],
  },
  {
    slug: 'pasting',
    code: '10',
    name: 'Pasting',
    category: 'Core Manufacturing',
    verification: 'verified',
    summary: 'Dedicated lock-bottom pasting and structural tray lamination producing quick-erect, load-bearing bases.',
    howItSupports: 'Cuts manual taping and assembly time at customer plants while securing heavier product weights cleanly.',
    applications: ['Crash-lock bottom boxes', 'Pasted rigid partition trays', 'Heavy retail cartons'],
    image: IMAGES.services.pasting,
    relatedProductSlugs: ['partition-trays', 'printed-e-flute-boxes', 'printed-duplex-boxes'],
  },
  {
    slug: 'stitching',
    code: '11',
    name: 'Stitching',
    category: 'Core Manufacturing',
    verification: 'verified',
    summary: 'Semi-automatic heavy-duty wire stitching and Velcro-stitched closures engineered for dense industrial cargo.',
    howItSupports: 'Delivers mechanical seam reliability for heavy, humid, or export-bound cartons where standard glue may be stressed.',
    applications: ['Battery & auto master cartons', '7-ply export boxes', 'Velcro-stitched reusable packs'],
    image: IMAGES.services.stitching,
    relatedProductSlugs: ['7-ply-corrugated-boxes', 'battery-boxes', 'bulk-carton-boxes'],
  },
  {
    slug: 'packaging-line-design-and-development',
    code: '12',
    name: 'Packaging Line Design & Development',
    category: 'Line & Contract Solutions',
    verification: 'confirm',
    summary: 'Advisory workflow evaluation supporting carton standardisation, packing ergonomics, and line throughput planning.',
    howItSupports: 'Referenced in the company profile to help align carton formats with smoother factory packing sequences. Scope confirmed per project.',
    applications: ['Packing floor layout reviews', 'Carton SKU consolidation', 'Throughput planning'],
    image: IMAGES.services.lineDesign,
    relatedProductSlugs: ['corrugated-fibre-containers', 'bulk-carton-boxes', '5-ply-corrugated-boxes'],
  },
  {
    slug: 'packaging-line-automation',
    code: '13',
    name: 'Packaging Line Automation',
    category: 'Line & Contract Solutions',
    verification: 'confirm',
    summary: 'Support for integrating consistent carton geometry with automated erection, sealing, and palletisation workflows.',
    howItSupports: 'Referenced in company profile services; engineering scope, hardware partners, and timelines are confirmed on inquiry.',
    applications: ['High-volume factory lines', 'Uniform auto-erect cartons', 'End-of-line productivity'],
    image: IMAGES.services.lineAutomation,
    relatedProductSlugs: ['5-ply-corrugated-boxes', '3-ply-corrugated-boxes', 'corrugated-fibre-containers'],
  },
  {
    slug: 'turnkey-packaging-contract-execution',
    code: '14',
    name: 'Turnkey Packaging Contract Execution',
    category: 'Line & Contract Solutions',
    verification: 'verified',
    summary: 'End-to-end execution of packaging supply contracts consolidating cartons, printed collateral, and protective materials.',
    howItSupports: 'Provides one accountable manufacturing partner covering structural planning, raw material scheduling, production, testing, and dispatch.',
    applications: ['Multi-SKU industrial contracts', 'JIT regional factory supply', 'Complete box + foam kits'],
    image: IMAGES.services.turnkey,
    relatedProductSlugs: ['bulk-carton-boxes', '5-ply-corrugated-boxes', 'epe-foam-packaging'],
  },
];

export interface IndustryItem {
  slug: string;
  code: string;
  name: string;
  summary: string;
  requirements: string[];
  applications: string[];
  productSlugs: string[];
  image: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'automobile',
    code: '01',
    name: 'Automobile',
    summary: 'Robust corrugated, stitched, and foam-assisted packaging engineered for automotive components, aftermarket spares, and lubricants.',
    requirements: ['High compression resistance for palletised plant transfers', 'Vibration and surface-scratch isolation for precision parts', 'Clear SKU & orientation printing for assembly floors'],
    applications: ['Engine & mechanical sub-assemblies', 'Lubricant & oil master cartons', 'Battery boxes & heavy spares'],
    productSlugs: ['5-ply-corrugated-boxes', '7-ply-corrugated-boxes', 'battery-boxes', 'epe-foam-packaging'],
    image: IMAGES.products.batteryBoxes,
  },
  {
    slug: 'engineering',
    code: '02',
    name: 'Engineering',
    summary: 'Heavy-duty multi-wall cartons and custom interior bracing supporting machined components, tools, and industrial assemblies.',
    requirements: ['Heavy point-load bottom strength', 'Accurate internal tolerances preventing shift', 'Clean industrial stencil identification'],
    applications: ['Machined rings, bearings & shafts', 'Industrial valves & hardware', 'Export sub-assembly master packs'],
    productSlugs: ['7-ply-corrugated-boxes', 'bulk-carton-boxes', 'xlpe-foam-packaging'],
    image: IMAGES.home.hero,
  },
  {
    slug: 'fmcg',
    code: '03',
    name: 'FMCG',
    summary: 'High-consistency retail cartons and corrugated master shippers built to keep fast-moving consumer goods shelf-ready.',
    requirements: ['Repeatable die-cut dimensions for fast packing lines', 'Vibrant multi-colour brand clarity', 'Balanced stacking strength vs. board cost'],
    applications: ['Printed retail cartons', 'Case-packed transit shippers', 'Point-of-sale promotional packs'],
    productSlugs: ['printed-duplex-boxes', '3-ply-corrugated-boxes', '5-ply-corrugated-boxes'],
    image: IMAGES.products.printedDuplex,
  },
  {
    slug: 'food-products',
    code: '04',
    name: 'Food Products',
    summary: 'Clean, moisture-conscious outer cartons and printed retail packs serving dairy, frozen desserts, spices, and dry foods.',
    requirements: ['Cold-chain and humidity resilience', 'Clear batch, expiry & flavour visual coding', 'Odour-conscious board and clean handling'],
    applications: ['Ice cream & frozen dairy shippers', 'Spice & dry grocery duplex cartons', 'Bulk butter & ingredient boxes'],
    productSlugs: ['ice-cream-boxes', 'printed-duplex-boxes', 'laminated-corrugated-boxes'],
    image: IMAGES.products.corrugated3Ply,
  },
  {
    slug: 'pharmaceutical',
    code: '05',
    name: 'Pharmaceutical',
    summary: 'Crisp, legible printed outer cartons and disciplined secondary corrugated shippers supporting regulated healthcare supply chains.',
    requirements: ['Sharp fine-print legibility on outer cartons', 'Clean, consistent board flatness & crease precision', 'Reliable protective stacking during distribution'],
    applications: ['Secondary folding cartons', 'Bulk transit corrugated shippers', 'Printed informational inserts'],
    productSlugs: ['printed-duplex-boxes', 'corrugated-fibre-containers', 'printed-packaging-materials'],
    image: IMAGES.quality.hero,
  },
  {
    slug: 'electronics',
    code: '06',
    name: 'Electronics',
    summary: 'E-flute, rigid, and foam-lined packaging combining crisp unboxing geometry with impact protection for delicate devices.',
    requirements: ['Shock & vibration damping', 'Clean anti-scuff inner surfaces', 'Precision cavity fit for cables & accessories'],
    applications: ['Consumer devices & wearables', 'Power & electrical modules', 'Instrument protective kits'],
    productSlugs: ['e-flute-corrugated-boxes', 'rigid-board-boxes', 'pu-foam-packaging'],
    image: IMAGES.products.rigidBoard,
  },
  {
    slug: 'textile',
    code: '07',
    name: 'Textile',
    summary: 'Crisp duplex boxes, printed carry bags, and clean bulk cartons protecting garments, cotton wear, and export apparel.',
    requirements: ['Smooth interior liners protecting delicate fabrics', 'Clean branding presentation for retail shelves', 'Stack-efficient flat-packed storage'],
    applications: ['Apparel & innerwear retail boxes', 'Printed boutique carry bags', 'Export garment master cartons'],
    productSlugs: ['printed-paper-carry-bags', 'printed-duplex-boxes', '3-ply-corrugated-boxes'],
    image: IMAGES.products.carryBags,
  },
  {
    slug: 'granite',
    code: '08',
    name: 'Granite',
    summary: 'Edge protection, cushioning wraps, and heavy-duty corrugated separators reducing chipping and abrasion on stone surfaces.',
    requirements: ['Surface scratch shielding for polished faces', 'Corner and edge impact buffering', 'Heavy-load separator stability'],
    applications: ['Sample display boxes', 'Protective air bubble & foam layers', 'Heavy stone accessory shippers'],
    productSlugs: ['7-ply-corrugated-boxes', 'air-bubble-packaging', 'epe-foam-packaging'],
    image: IMAGES.products.eFlute,
  },
  {
    slug: 'steel',
    code: '09',
    name: 'Steel',
    summary: 'High-GSM multi-wall corrugated boards and corner cushioning built for dense metal hardware and fabricated parts.',
    requirements: ['Resistance to sharp edge puncture', 'High vertical & bottom load strength', 'Secure stitched seams'],
    applications: ['Metal fasteners & fittings', 'Precision steel components', 'Industrial export cartons'],
    productSlugs: ['7-ply-corrugated-boxes', 'bulk-carton-boxes', 'corrugated-fibre-containers'],
    image: IMAGES.products.bulkCartons,
  },
  {
    slug: 'glass',
    code: '10',
    name: 'Glass',
    summary: 'Partitioned cartons, rigid dividers, and cushioned wraps preventing glass-to-glass contact across every mile of transit.',
    requirements: ['Cell separation eliminating direct impact', 'Shock-absorbing flute & foam buffers', 'Clear fragile handling markings'],
    applications: ['Bottles & beverage containers', 'Architectural & decorative glass', 'Laboratory glassware'],
    productSlugs: ['partition-trays', 'air-bubble-packaging', '5-ply-corrugated-boxes'],
    image: IMAGES.products.partitionTrays,
  },
  {
    slug: 'paper',
    code: '11',
    name: 'Paper',
    summary: 'Rigid flat-lay cartons and moisture-conscious wrappers protecting reams, printed collateral, and specialty stationery.',
    requirements: ['Corner crush resistance', 'Moisture barrier wrapping options', 'Crisp stacking alignment'],
    applications: ['Printed catalogue & collateral shippers', 'Commercial stationery packs', 'Specialty paper ream boxes'],
    productSlugs: ['3-ply-corrugated-boxes', 'printed-catalogues', 'bulk-carton-boxes'],
    image: IMAGES.manufacturing.printerSlotter,
  },
  {
    slug: 'consumer-products',
    code: '12',
    name: 'Consumer Products',
    summary: 'Lifestyle, horology, homeware, and gift packaging blending enduring shelf elegance with practical transit protection.',
    requirements: ['Refined tactile surface finishes', 'Cohesive unboxing choreography', 'Versatile retail & e-commerce readiness'],
    applications: ['Watches & lifestyle accessories', 'Home & personal care sets', 'Festive & corporate gift boxes'],
    productSlugs: ['watch-boxes', 'premium-gift-boxes', 'laminated-corrugated-boxes'],
    image: IMAGES.products.watchBoxes,
  },
];

export interface MachineItem {
  code: string;
  name: string;
  stage: string;
  role: string;
  impact: string;
  image: string;
}

export const MACHINERY: MachineItem[] = [
  { code: 'M-01', name: '5-Ply Automatic Plant', stage: 'Board Production', role: 'Primary continuous production line converting kraft paper master rolls into flat, double-wall 5-ply corrugated board.', impact: 'Uniform flute adhesion, consistent caliper thickness, and repeatable volume output for industrial cartons.', image: IMAGES.manufacturing.corrugation5Ply },
  { code: 'M-02', name: 'Automatic Plant E-Flute Board', stage: 'Board Production', role: 'Dedicated automatic corrugation line producing fine, densely fluted E-flute sheets with smooth liner surfaces.', impact: 'Creates the flat, crisp substrate required for litho-laminated retail cartons and die-cut mailers.', image: IMAGES.manufacturing.eFlutePlant },
  { code: 'M-03', name: '2-Colour Lead Edge Type Printer & Slotter', stage: 'Printing & Slotting', role: 'Precision sheet feeding with two-colour flexographic printing, slotting, and creasing in a synchronized pass.', impact: 'Delivers sharp SKU identification, handling graphics, and accurate slot geometry for shipping cartons.', image: IMAGES.manufacturing.printerSlotter },
  { code: 'M-04', name: 'Fully Automatic Punching Machine', stage: 'Die-Cutting', role: 'High-accuracy die-cutting of printed and corrugated sheets into custom mailers, lock-bottom blanks, and partitions.', impact: 'Ensures crisp folding creases, exact tab locks, and minimal edge fuzz across long production runs.', image: IMAGES.manufacturing.autoPunching },
  { code: 'M-05', name: 'Fully Automatic Folder Gluer with Auto Bundling', stage: 'Converting & Packing', role: 'Folds, applies adhesive, seals carton seams, and automatically bundles finished flats for dispatch.', impact: 'Improves dimensional squareness and speeds up packing-line handover for customers.', image: IMAGES.manufacturing.folderGluer },
  { code: 'M-06', name: 'Semi Narrow-Flute Corrugation Machine', stage: 'Board Production', role: 'Flexible corrugation line producing narrow-flute single-wall board tailored to short runs and specialized formats.', impact: 'Provides agile turnaround for custom-sized orders alongside high-volume automatic lines.', image: IMAGES.manufacturing.semiNarrowFlute },
  { code: 'M-07', name: 'Semi E-Flute Corrugation Machine', stage: 'Board Production', role: 'Dedicated semi-automatic line supporting specialty E-flute board runs and prototype development.', impact: 'Bridges custom sampling and batch production without interrupting continuous plant lines.', image: IMAGES.manufacturing.semiEFlute },
  { code: 'M-08', name: 'Lamination Machines', stage: 'Surface & Sheet Bonding', role: 'Applies protective surface films and bonds offset-printed top sheets cleanly onto corrugated flute liners.', impact: 'Produces scuff-resistant, visually rich litho-laminated retail packaging.', image: IMAGES.manufacturing.lamination },
  { code: 'M-09', name: 'Punching Machines', stage: 'Die-Cutting', role: 'Versatile platen die-cutting units handling varied sheet gauges, specialty boards, and custom partition geometries.', impact: 'Supports rapid die changeovers for diverse multi-SKU packaging requirements.', image: IMAGES.manufacturing.punching },
  { code: 'M-10', name: 'Foiling Machine', stage: 'Finishing', role: 'Applies heat-transferred metallic foil accents for refined brand marks on premium and retail cartons.', impact: 'Elevates tactile sophistication on watch boxes, gift structures, and flagship retail packaging.', image: IMAGES.manufacturing.foiling },
  { code: 'M-11', name: 'Lock Bottom Pasting Machine', stage: 'Converting', role: 'Pre-glues crash-lock carton bases so boxes pop open instantly into rigid square form on filling lines.', impact: 'Reduces manual packing time and increases base load security.', image: IMAGES.manufacturing.lockBottom },
  { code: 'M-12', name: 'Semi-Automatic Stitching Machine', stage: 'Heavy Joining', role: 'Drives heavy-duty wire staples along carton manufacturer joints for dense, industrial, and export boxes.', impact: 'Provides mechanical seam strength critical for battery boxes, bulk cartons, and moisture-prone transit.', image: IMAGES.manufacturing.stitching },
];

export interface LabEquipmentItem {
  code: string;
  name: string;
  parameter: string;
  measures: string;
  whyItMatters: string;
  relevance: string;
  image: string;
}

export const LAB_EQUIPMENT: LabEquipmentItem[] = [
  { code: 'QA-01', name: 'Compression Strength Tester', parameter: 'Box Compression (BCT)', measures: 'Maximum vertical compressive load a finished carton can withstand before structural collapse.', whyItMatters: 'Verifies safe warehouse stacking heights and long-distance pallet stability.', relevance: 'Essential for evaluating multi-wall industrial and export shippers under load.', image: IMAGES.quality.bct },
  { code: 'QA-02', name: 'Bursting Strength Tester', parameter: 'Mullen Burst', measures: 'Hydrostatic pressure required to rupture kraft paper or corrugated board.', whyItMatters: 'Indicates resistance to rough handling, internal product pressure, and external puncture forces.', relevance: 'Supports raw material acceptance and comparative board grade selection.', image: IMAGES.quality.burst },
  { code: 'QA-03', name: 'Moisture Meter', parameter: 'Moisture Content', measures: 'Percentage of moisture retained inside paper rolls, corrugated sheets, and finished boxes.', whyItMatters: 'Excess moisture weakens flute bonding and lowers stacking strength during humid or cold-chain storage.', relevance: 'Helps maintain consistent converting conditions across seasonal climates.', image: IMAGES.quality.moisture },
  { code: 'QA-04', name: 'COBB Tester', parameter: 'Water Absorption', measures: 'Mass of water absorbed by a defined surface area of paperboard over a fixed interval.', whyItMatters: 'Assesses surface sizing and suitability for damp, refrigerated, or coastal shipping routes.', relevance: 'Critical when specifying liners for dairy, food, and export logistics.', image: IMAGES.quality.cobb },
  { code: 'QA-05', name: 'GSM Tester', parameter: 'Grammage (g/m²)', measures: 'Basis weight per square metre of incoming kraft liners, duplex boards, and corrugating mediums.', whyItMatters: 'Confirms incoming raw material weight matches specified board construction.', relevance: 'Establishes the baseline physical identity of every paperboard roll.', image: IMAGES.quality.gsm },
  { code: 'QA-06', name: 'Edge Crushing Tester', parameter: 'Edge Crush (ECT)', measures: 'Force required to crush a corrugated board specimen standing vertically on its fluted edge.', whyItMatters: 'Core predictor of top-to-bottom carton stacking strength in corrugated packaging.', relevance: 'Links flute integrity directly to finished warehouse stacking capability.', image: IMAGES.quality.ect },
  { code: 'QA-07', name: 'Ring Crushing Tester', parameter: 'Ring Crush (RCT)', measures: 'Edgewise compression resistance of flat linerboard and corrugating medium strips formed into a ring.', whyItMatters: 'Evaluates raw paper strength before it is corrugated into finished board.', relevance: 'Enables upstream assessment of kraft and medium supply consistency.', image: IMAGES.quality.rct },
  { code: 'QA-08', name: 'Calibrated Weighing Equipment', parameter: 'Mass Verification', measures: 'Reference mass verification of paper samples, glue consumption checks, and finished bundle weights.', whyItMatters: 'Maintains measurement accuracy across daily laboratory checks and material audits.', relevance: 'Anchors repeatability across every other physical test in the lab.', image: IMAGES.quality.scales },
];

export interface GalleryEntry {
  id: string;
  title: string;
  category:
    | 'Manufacturing Moments'
    | 'Factory Environment'
    | 'Corrugated Packaging'
    | 'Printed Cartons'
    | 'Premium Packaging'
    | 'Specialised Packaging'
    | 'Industrial Machinery'
    | 'Production Processes'
    | 'Quality Inspection'
    | 'Finished Products';
  caption: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
}

export const GALLERY_ITEMS: GalleryEntry[] = [
  { id: 'gl-01', title: 'Automated Corrugation Floor', category: 'Manufacturing Moments', caption: 'Wide architectural study of kraft master rolls feeding an automated corrugation line. Illustrative industrial photography.', image: IMAGES.gallery.plates[0].src, aspect: 'wide' },
  { id: 'gl-02', title: 'Flute Arch Geometry', category: 'Corrugated Packaging', caption: 'Macro cross-section highlighting single-wall, E-flute, and multi-wall fluted paperboard arches.', image: IMAGES.gallery.plates[1].src, aspect: 'tall' },
  { id: 'gl-03', title: 'Mitered Rigid Board Craft', category: 'Premium Packaging', caption: 'Tactile mocha presentation boxes demonstrating crisp 90-degree edges and die-cut charcoal trays.', image: IMAGES.gallery.plates[2].src, aspect: 'square' },
  { id: 'gl-04', title: 'Sheet-Fed Offset Press', category: 'Industrial Machinery', caption: 'High-clarity commercial offset printing cylinders and aligned paperboard pallet stacks.', image: IMAGES.gallery.plates[3].src, aspect: 'square' },
  { id: 'gl-05', title: 'Laminated Duplex Palette', category: 'Printed Cartons', caption: 'Matte warm-white, deep espresso, and silver-accented folding cartons staged on architectural plinths.', image: IMAGES.gallery.plates[4].src, aspect: 'wide' },
  { id: 'gl-06', title: 'Compression Test Bench', category: 'Quality Inspection', caption: 'Representative packaging testing laboratory evaluating vertical carton compression loads.', image: IMAGES.gallery.plates[5].src, aspect: 'tall' },
  { id: 'gl-07', title: 'Bulk Industrial Cartons', category: 'Specialised Packaging', caption: 'Heavy-duty corrugated shipping containers paired with protective charcoal foam inserts.', image: IMAGES.gallery.plates[6].src, aspect: 'wide' },
  { id: 'gl-08', title: 'Multi-Wall Kraft Stack', category: 'Finished Products', caption: 'Unprinted structural shipping boxes displaying crisp creasing and uniform kraft edges.', image: IMAGES.gallery.plates[7].src, aspect: 'square' },
  { id: 'gl-09', title: 'Carry Bag & Mailer Study', category: 'Production Processes', caption: 'Reinforced retail paper carry bags arranged alongside laminated E-flute mailers and trays.', image: IMAGES.gallery.plates[8].src, aspect: 'square' },
  { id: 'gl-10', title: 'Industrial Plant Exterior', category: 'Factory Environment', caption: 'Representative minimalist industrial warehouse façade and palletised loading apron in golden light.', image: IMAGES.gallery.plates[9].src, aspect: 'wide' },
];
