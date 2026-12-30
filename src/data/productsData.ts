import { IMAGES } from './imageRegistry';

export type ProductCategorySlug =
  | 'corrugated'
  | 'printed'
  | 'premium'
  | 'specialised';

export interface ProductCategoryMeta {
  slug: ProductCategorySlug;
  code: string;
  name: string;
  shortName: string;
  description: string;
  heroImage: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  shortLabel: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  tagline: string;
  introduction: string;
  description: string[];
  applications: string[];
  materials: string[];
  construction: string[];
  finishing: string[];
  benefits: string[];
  image: string;
  secondaryImage: string;
  detailImage: string;
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    slug: 'corrugated',
    code: '01',
    name: 'Corrugated Packaging',
    shortName: 'Corrugated',
    description:
      'Structural kraft boxes and multi-wall fibre containers engineered for industrial stacking, warehousing, and secure logistics across South India.',
    heroImage: IMAGES.products.corrugated3Ply,
  },
  {
    slug: 'printed',
    code: '02',
    name: 'Printed Packaging',
    shortName: 'Printed',
    description:
      'Offset-printed duplex cartons, E-flute retail packs, carry bags, and commercial print collateral uniting structural protection with brand clarity.',
    heroImage: IMAGES.products.printedDuplex,
  },
  {
    slug: 'premium',
    code: '03',
    name: 'Premium Packaging',
    shortName: 'Premium',
    description:
      'Rigid board presentation boxes, watch boxes, gift structures, and pasted partition trays finished with tactile precision and crisp edges.',
    heroImage: IMAGES.products.rigidBoard,
  },
  {
    slug: 'specialised',
    code: '04',
    name: 'Specialised Packaging',
    shortName: 'Specialised',
    description:
      'Application-specific cartons for cold-chain food, batteries, and heavy components paired with EPE, XLPE, PU foam, and air bubble cushioning.',
    heroImage: IMAGES.products.bulkCartons,
  },
];

export const PRODUCTS: ProductItem[] = [
  // A. Corrugated Packaging (7)
  {
    slug: '3-ply-corrugated-boxes',
    name: '3-Ply Corrugated Boxes',
    shortLabel: '3-Ply Single Wall',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Lightweight single-wall structural cartons for everyday dispatch and retail packing.',
    introduction:
      'Built from one fluted medium bonded between two kraft liners, 3-ply corrugated boxes deliver clean fold geometry and dependable cushioning for lightweight commercial and industrial loads.',
    description: [
      'Designed for high-volume shipping, e-commerce dispatch, garments, and secondary FMCG packs, our 3-ply boxes balance low tare weight with reliable edge strength during palletised handling.',
      'Available in regular slotted container (RSC) and die-cut configurations tailored to your product footprint, helping reduce void fill and streamline manual or automated packing lines.',
    ],
    applications: ['FMCG secondary cartons', 'Garment & textile dispatch', 'Lightweight engineering spares', 'Consumer goods & retail replenishment'],
    materials: ['Kraft linerboard', 'Fluted corrugating medium', 'Starch-based corrugated adhesive'],
    construction: ['Single-wall 3-ply (liner + flute + liner)', 'RSC, half-slotted, or die-cut styles', 'Glued, stitched, or lock-bottom closure options'],
    finishing: ['Unprinted natural kraft', 'Single or two-colour flexographic printing', 'Custom die-cut hand holes or ventilation slots'],
    benefits: ['Efficient stacking and storage footprint', 'Lower freight weight for high-volume shipments', 'Recyclable paperboard substrate'],
    image: IMAGES.products.corrugated3Ply,
    secondaryImage: IMAGES.products.eFlute,
    detailImage: IMAGES.home.hero,
    seoTitle: '3-Ply Corrugated Box Manufacturer in Hosur | GNG Cartons',
    seoDescription: 'Custom 3-ply single-wall corrugated boxes manufactured by GNG Cartons Private Limited in Hosur for FMCG, textile, and light industrial shipping.',
  },
  {
    slug: '5-ply-corrugated-boxes',
    name: '5-Ply Corrugated Boxes',
    shortLabel: '5-Ply Double Wall',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Double-wall corrugated cartons produced on our 5-ply automatic plant for demanding transit.',
    introduction:
      'Featuring two fluted layers separated by three linerboards, 5-ply corrugated boxes provide enhanced vertical compression resistance, puncture durability, and consistent board flatness for industrial freight.',
    description: [
      'Manufactured through our automatic 5-ply plant line, double-wall boards hold dimensional accuracy across long production runs — critical for high-speed case erectors and uniform pallet stacking.',
      'Widely selected for automotive components, industrial lubricants, packaged foods, and bulk consumer goods moving across regional and interstate distribution networks.',
    ],
    applications: ['Automotive & engineering parts', 'Lubricant & oil bottle master cartons', 'Food & dairy bulk shipping', 'Industrial hardware & exports'],
    materials: ['High-strength kraft outer & inner liners', 'Dual fluted corrugating mediums', 'Industrial-grade bonding starch'],
    construction: ['Double-wall 5-ply board construction', 'Heavy-duty RSC or die-cut industrial formats', 'Reinforced stitched or glued side seams'],
    finishing: ['Two-colour lead-edge flexo printing', 'Optional laminated printed outer wrap', 'Moisture-resistant barrier coating on request'],
    benefits: ['High box compression strength for tall stacks', 'Superior shock absorption against transit impacts', 'Consistent flute geometry from automatic corrugation'],
    image: IMAGES.home.hero,
    secondaryImage: IMAGES.products.corrugated3Ply,
    detailImage: IMAGES.products.eFlute,
    featured: true,
    seoTitle: '5-Ply Corrugated Box Manufacturer in Tamil Nadu | GNG Cartons',
    seoDescription: 'Heavy-duty 5-ply double-wall corrugated cartons manufactured on an automatic 5-ply plant in Hosur, Tamil Nadu by GNG Cartons Private Limited.',
  },
  {
    slug: '7-ply-corrugated-boxes',
    name: '7-Ply Corrugated Boxes',
    shortLabel: '7-Ply Triple Wall',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Triple-wall engineered strength for heavy industrial assemblies and export loads.',
    introduction:
      'Constructed with three fluted mediums and four linerboards, 7-ply corrugated boxes replace heavier timber crates in select heavy-duty industrial and export applications while simplifying handling.',
    description: [
      'When products involve dense weight, sharp metal geometries, or multi-stage sea and road transit, triple-wall construction resists wall buckling, corner crushing, and sustained static loads.',
      'Each carton is tailored to exact internal clearances and can be paired with internal corrugated pads, corner protectors, or technical foam cushioning.',
    ],
    applications: ['Heavy engineering assemblies', 'Metal, steel & hardware exports', 'Large appliance components', 'Pallet-mounted bulk industrial cargo'],
    materials: ['High-GSM kraft linerboards', 'Triple-layer fluted medium combination', 'Heavy-duty structural adhesive'],
    construction: ['Triple-wall 7-ply board', 'Stitched heavy-duty seams', 'Optional palletized sleeve-and-cap design'],
    finishing: ['Handling & shipping stencil printing', 'External strapping reinforcement guides', 'Moisture protection treatments as required'],
    benefits: ['Exceptionally high load-bearing performance', 'Lighter and easier to assemble than wooden crating', 'Reduced risk of transit damage for dense goods'],
    image: IMAGES.products.corrugated7Ply,
    secondaryImage: IMAGES.products.corrugated3Ply,
    detailImage: IMAGES.products.eFlute,
    seoTitle: '7-Ply Corrugated Box Suppliers in Hosur | GNG Cartons',
    seoDescription: 'Heavy-duty 7-ply triple-wall corrugated cartons for dense industrial machinery, automotive parts, and export shipping from GNG Cartons Private Limited.',
  },
  {
    slug: 'e-flute-corrugated-boxes',
    name: 'E-Flute Corrugated Boxes',
    shortLabel: 'E-Flute Board',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Thin, fine-flute corrugated board uniting crisp fold lines with structural resilience.',
    introduction:
      'Produced on our automatic E-flute board plant, E-flute offers a slim profile with densely spaced flutes that give retail-ready strength without the bulk of thicker shipping walls.',
    description: [
      'Its remarkably flat surface makes E-flute ideal for sharp die-cutting, clean creasing, and high-resolution offset sheet lamination — bridging the gap between folding cartons and heavy shipping boxes.',
      'Often chosen for direct-to-consumer mailers, electronics kits, apparel, personal care, and branded shelf-ready displays.',
    ],
    applications: ['Retail & D2C mailer cartons', 'Electronics & accessory packaging', 'Apparel & footwear boxes', 'Point-of-sale counter trays'],
    materials: ['Fine E-flute corrugating medium', 'White-top, duplex, or natural kraft liners', 'Precision sheet lamination adhesives'],
    construction: ['Single-wall fine E-flute profile', 'Self-locking mailers, crash-lock bottoms, or tuck-end cartons', 'Exact die-cut tolerances'],
    finishing: ['Multi-colour offset printed top sheet', 'Matte or gloss lamination', 'Spot UV, drip-off, embossing, or foiling'],
    benefits: ['Superior print flatness compared to coarse flutes', 'Compact storage before assembly', 'Strong crush resistance relative to board thickness'],
    image: IMAGES.products.eFlute,
    secondaryImage: IMAGES.products.printedDuplex,
    detailImage: IMAGES.products.carryBags,
    seoTitle: 'E-Flute Corrugated Box Manufacturer | GNG Cartons Hosur',
    seoDescription: 'Precision E-flute corrugated boxes and automatic plant board from GNG Cartons Private Limited in Hosur.',
  },
  {
    slug: 'laminated-corrugated-boxes',
    name: 'Laminated Corrugated Boxes',
    shortLabel: 'Litho-Laminated',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Offset-printed paperboard fused onto corrugated flutes for retail shelf impact and protection.',
    introduction:
      'Laminated corrugated boxes pair the visual richness of multi-colour offset printing with the structural cushioning of corrugated board, serving both branding and transit protection in one structure.',
    description: [
      'After the outer sheet is printed and optionally coated, foiled, or laminated, it is bonded directly onto E-flute, narrow-flute, or double-wall backing board before precision die-cutting and folding.',
      'Ideal for consumer durables, kitchen appliances, automotive retail packs, footwear, and boxed food products that move directly from warehouse to retail shelf.',
    ],
    applications: ['Consumer electronics & appliances', 'Branded FMCG & food cartons', 'Automotive aftermarket retail packs', 'Hardware & home utility goods'],
    materials: ['Offset-printed duplex or coated art top sheet', 'E-flute, narrow-flute, or multi-ply backing board', 'Protective surface lamination film'],
    construction: ['Litho-laminated corrugated structure', 'Auto-lock bottom, tuck-end, or carry-handle formats', 'Precision die-cut windows or internal dividers'],
    finishing: ['BOPP matte or gloss lamination', 'UV coating & drip-off texture effects', 'Hot foil stamping & blind embossing'],
    benefits: ['Sharp photographic print fidelity on strong cartons', 'Eliminates separate outer sleeve printing', 'Enhanced scuff and moisture resistance during handling'],
    image: IMAGES.products.laminatedCorrugated,
    secondaryImage: IMAGES.manufacturing.printerSlotter,
    detailImage: IMAGES.products.eFlute,
    featured: true,
    seoTitle: 'Laminated Corrugated Box Manufacturer | GNG Cartons',
    seoDescription: 'Custom litho-laminated corrugated boxes combining multi-colour offset printing with corrugated structural protection, manufactured in Hosur.',
  },
  {
    slug: 'bulk-carton-boxes',
    name: 'Bulk Carton Boxes',
    shortLabel: 'Bulk Cartons',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Large-format industrial master cartons designed for efficient palletisation and bulk movement.',
    introduction:
      'Built for consolidated factory output and warehouse transfers, our bulk carton boxes accommodate high unit counts or oversized parts while maintaining clean handling geometry.',
    description: [
      'Supplied in custom dimensions matched to standard or client-specific pallets, bulk cartons help streamline forklift handling, reduce individual wrapping time, and keep factory lines moving smoothly.',
      'Options include telescopic lid-and-base formats, heavy stitched side seams, and optional internal dividers or layer pads.',
    ],
    applications: ['Automotive component transfer', 'Plastic moulded part consolidation', 'Bulk textile & yarn movement', 'Warehouse storage & export master packs'],
    materials: ['Multi-ply kraft corrugated board', 'Reinforced inner sleeves & layer pads', 'Heavy-duty stitching wire or industrial glue'],
    construction: ['Large-footprint RSC or sleeve-and-cap design', 'Multi-wall structural configurations', 'Optional pallet-base integration'],
    finishing: ['Clean industrial flexo markings', 'Batch/handling symbol printing', 'Moisture-barrier exterior options'],
    benefits: ['Optimises container and truck cubic utilisation', 'Reduces secondary packaging waste per unit', 'Simplifies repetitive warehouse loading'],
    image: IMAGES.products.bulkCartons,
    secondaryImage: IMAGES.about.hero,
    detailImage: IMAGES.products.corrugated3Ply,
    seoTitle: 'Bulk Carton Box Manufacturer in Hosur | GNG Cartons',
    seoDescription: 'Large-format bulk corrugated carton boxes and master packs engineered for industrial palletisation and manufacturing logistics.',
  },
  {
    slug: 'corrugated-fibre-containers',
    name: 'Corrugated Fibre Containers',
    shortLabel: 'CFC Containers',
    category: 'corrugated',
    categoryLabel: 'Corrugated Packaging',
    tagline: 'Structured corrugated fibreboard containers (CFC) built for uniform industrial supply chains.',
    introduction:
      'Corrugated Fibre Containers provide standardized, recyclable containment engineered around transit load cycles, automated stacking patterns, and consistent dimensional repeatability.',
    description: [
      'From FMCG distribution centres to precision engineering plants, CFCs protect packed goods from vibration, compression, and abrasion throughout multi-leg freight journeys.',
      'Every container is manufactured with attention to board flatness, clean slotting, and dependable joint integrity.',
    ],
    applications: ['Industrial parts & spares distribution', 'Beverage & packaged food logistics', 'Pharmaceutical secondary transport', 'Contract manufacturing supply chains'],
    materials: ['Kraft linerboards in project-specific grades', 'Single or multi-wall corrugated flutes', 'Industrial starch adhesive'],
    construction: ['Standardized CFC geometry', 'Glued, stitched, or velcro-stitched assemblies', 'Custom partition grids available'],
    finishing: ['Crisp two-colour flexo identification', 'Barcode/logistics print zones', 'Protective coating options'],
    benefits: ['Consistent repeatable sizing for pallet plans', 'Strong edge-crush performance', '100% recyclable fibreboard construction'],
    image: IMAGES.products.cfc,
    secondaryImage: IMAGES.products.bulkCartons,
    detailImage: IMAGES.products.eFlute,
    seoTitle: 'Corrugated Fibre Containers (CFC) | GNG Cartons Hosur',
    seoDescription: 'Industrial corrugated fibre containers (CFC) manufactured by GNG Cartons Private Limited in Hosur, Tamil Nadu.',
  },

  // B. Printed Packaging (6)
  {
    slug: 'printed-duplex-boxes',
    name: 'Printed Duplex Boxes',
    shortLabel: 'Duplex Cartons',
    category: 'printed',
    categoryLabel: 'Printed Packaging',
    tagline: 'High-clarity multi-colour offset printed folding cartons tailored for retail presence.',
    introduction:
      'Printed duplex boxes combine crisp graphic reproduction with smooth die-cut creasing, giving consumer, food, textile, and industrial brands polished shelf presentation.',
    description: [
      'Produced using multi-colour offset printing paired with lamination, UV coating, drip-off, embossing, or foiling, duplex cartons communicate product identity clearly while protecting the contents inside.',
      'Available in tuck-end, lock-bottom, hanging-tab, and window-patched configurations to match automated or manual filling lines.',
    ],
    applications: ['FMCG & packaged food cartons', 'Pharmaceutical outer cartons', 'Apparel & innerwear boxes', 'Consumer electronics accessories'],
    materials: ['Grey-back and white-back duplex boards', 'High-whiteness coated folding box board', 'Food-conscious inks & coatings where required'],
    construction: ['Straight or reverse tuck-end', 'Crash-lock bottom / pasted lock bottom', 'Custom die-cut inserts and windows'],
    finishing: ['Multi-colour offset printing', 'Matte/gloss lamination', 'UV coating, drip-off, foiling & embossing'],
    benefits: ['Vibrant brand reproduction and fine typography', 'Flat-packed delivery reduces warehouse space', 'Fast, clean folding on packing lines'],
    image: IMAGES.products.printedDuplex,
    secondaryImage: IMAGES.manufacturing.printerSlotter,
    detailImage: IMAGES.products.carryBags,
    featured: true,
    seoTitle: 'Printed Duplex Box Manufacturer in Hosur | GNG Cartons',
    seoDescription: 'Multi-colour offset printed duplex boxes with lamination, UV coating, drip-off, foiling, and embossing by GNG Cartons Private Limited.',
  },
  {
    slug: 'printed-e-flute-boxes',
    name: 'Printed E-Flute Boxes',
    shortLabel: 'Printed E-Flute',
    category: 'printed',
    categoryLabel: 'Printed Packaging',
    tagline: 'Vibrant offset graphics mounted onto protective E-flute corrugated board.',
    introduction:
      'When plain duplex board lacks structural rigidity for heavier retail items, printed E-flute boxes deliver both sharp commercial graphics and dependable fluted cushioning.',
    description: [
      'Offset-printed top sheets are precisely laminated onto fine E-flute board produced in-house, then die-cut, creased, and folder-glued to exact dimensional tolerances.',
      'Widely trusted for small appliances, footwear, gift packs, industrial tools, and boxed food products requiring strong shelf appeal.',
    ],
    applications: ['Small domestic appliances', 'Branded retail kits & gift packs', 'Automotive retail spares', 'Electronics & lifestyle goods'],
    materials: ['Printed duplex/art paper top liner', 'E-flute corrugated backing board', 'Protective surface film or varnish'],
    construction: ['Self-locking mailer boxes', 'Lock-bottom retail cartons', 'Carry-handle presentation packs'],
    finishing: ['Offset multi-colour printing', 'Spot UV & drip-off finishes', 'Hot foil stamping & embossing'],
    benefits: ['Resists corner denting in retail transit', 'Crisp printed branding across all panels', 'Strong yet compact board profile'],
    image: IMAGES.products.printedEFlute,
    secondaryImage: IMAGES.products.eFlute,
    detailImage: IMAGES.products.printedDuplex,
    seoTitle: 'Printed E-Flute Box Manufacturer | GNG Cartons Tamil Nadu',
    seoDescription: 'Custom printed E-flute corrugated boxes combining retail offset graphics with fine-flute strength from GNG Cartons Private Limited.',
  },
  {
    slug: 'printed-paper-carry-bags',
    name: 'Printed Paper Carry Bags',
    shortLabel: 'Paper Carry Bags',
    category: 'printed',
    categoryLabel: 'Printed Packaging',
    tagline: 'Structured brand-ready paper carry bags with reinforced bases and clean handle finishes.',
    introduction:
      'Our printed paper carry bags transform everyday retail handoffs into tactile brand touchpoints, built with reinforced turnover tops, gusseted sides, and sturdy bottom boards.',
    description: [
      'Produced from coated art paper, duplex board, or natural kraft stocks with options for lamination, foiling, embossing, and colour-matched handles.',
      'Ideal for apparel boutiques, corporate events, lifestyle retail, jewellery, and gifting programs.',
    ],
    applications: ['Apparel & textile retail', 'Corporate gifting & exhibitions', 'Lifestyle & luxury retail', 'Product launch kits'],
    materials: ['Coated art paper, ivory card, or kraft paper', 'Reinforced cardboard base & top turnover', 'Twisted paper, cotton cord, or ribbon handles'],
    construction: ['Hand-finished gusseted carry bag', 'Reinforced load-bearing base', 'Eyelet or folded-handle anchoring'],
    finishing: ['Matte or gloss lamination', 'Metallic foil branding', 'Embossing & spot UV accents'],
    benefits: ['Durable reusable presentation', 'Elevates retail unboxing experience', 'Customizable proportions for any box or garment'],
    image: IMAGES.products.carryBags,
    secondaryImage: IMAGES.products.rigidBoard,
    detailImage: IMAGES.products.printedDuplex,
    seoTitle: 'Printed Paper Carry Bag Manufacturer | GNG Cartons',
    seoDescription: 'Custom printed paper carry bags for retail, apparel, and corporate gifting manufactured by GNG Cartons Private Limited in Hosur.',
  },
  {
    slug: 'printed-packaging-materials',
    name: 'Printed Packaging Materials',
    shortLabel: 'Print Collateral',
    category: 'printed',
    categoryLabel: 'Printed Packaging',
    tagline: 'Complementary printed sleeves, inserts, headers, and industrial wrap materials.',
    introduction:
      'Beyond finished cartons, GNG Cartons manufactures coordinated printed packaging components that keep visual branding consistent across every layer of a product pack.',
    description: [
      'From die-cut sleeves and belly bands to blister cards, instruction inserts, and printed top sheets, every component is colour-managed alongside the primary carton.',
      'Consolidating cartons and auxiliary print materials under one manufacturing partner simplifies procurement and keeps colour accuracy aligned.',
    ],
    applications: ['Box sleeves & belly bands', 'Inner product cards & dividers', 'Header cards & hang tags', 'Retail packaging accessories'],
    materials: ['Duplex, kraft, and coated art papers', 'Specialty textured cover stocks'],
    construction: ['Die-cut flat or pre-folded formats', 'Custom scored wraparound sleeves'],
    finishing: ['Multi-colour offset printing', 'Aqueous, UV, or drip-off coating', 'Lamination, foiling & embossing'],
    benefits: ['Single-vendor colour consistency', 'Streamlined production scheduling', 'Flexible batch coordination with cartons'],
    image: IMAGES.products.printedMaterials,
    secondaryImage: IMAGES.products.printedDuplex,
    detailImage: IMAGES.products.carryBags,
    seoTitle: 'Printed Packaging Materials | GNG Cartons Private Limited',
    seoDescription: 'Coordinated printed packaging sleeves, inserts, cards, and components manufactured alongside custom cartons in Hosur.',
  },
  {
    slug: 'advertisement-posters',
    name: 'Advertisement Posters',
    shortLabel: 'Posters',
    category: 'printed',
    categoryLabel: 'Printed Packaging',
    tagline: 'Crisp offset-printed commercial posters for retail displays and industrial communication.',
    introduction:
      'High-definition multi-colour offset posters supporting product launches, retail point-of-sale visibility, and corporate awareness campaigns.',
    description: [
      'Printed on smooth coated paper stocks with rich ink density, sharp fine text, and optional matte or gloss surface protection to minimize glare under store lighting.',
      'Available in custom sheet dimensions suited to framed displays, dealer showrooms, and retail counters.',
    ],
    applications: ['Retail POS displays', 'Dealer & showroom signage', 'Product launch visuals', 'Industrial safety & floor communication'],
    materials: ['Coated art paper stocks', 'Matte or gloss finishes'],
    construction: ['Flat trimmed sheets', 'Optional lamination for extended durability'],
    finishing: ['Multi-colour offset printing', 'Matte or gloss lamination', 'Protective varnish coating'],
    benefits: ['Consistent vibrant colour across large runs', 'Sharp photographic and typographic clarity', 'Coordinated with product packaging artwork'],
    image: IMAGES.products.posters,
    secondaryImage: IMAGES.products.printedDuplex,
    detailImage: IMAGES.products.carryBags,
    seoTitle: 'Advertisement Poster Printing | GNG Cartons Hosur',
    seoDescription: 'Commercial offset-printed advertisement posters for retail, dealers, and brand launches from GNG Cartons Private Limited.',
  },
  {
    slug: 'printed-catalogues',
    name: 'Printed Catalogues',
    shortLabel: 'Catalogues',
    category: 'printed',
    categoryLabel: 'Printed Packaging',
    tagline: 'Editorial product catalogues and corporate brochures built with refined paper stocks.',
    introduction:
      'Tactile multi-page catalogues engineered for trade shows, industrial sales teams, and retail distribution where material weight and print sharpness reinforce brand trust.',
    description: [
      'Produced with calibrated offset colour, clean folding, and crisp binding finishes — giving B2B buyers and end consumers an authoritative overview of your product line.',
      'Covers can be elevated with matte lamination, spot UV, drip-off texture, or metallic foil accents.',
    ],
    applications: ['Industrial product manuals & catalogues', 'Trade exhibition brochures', 'Retail seasonal lookbooks', 'Corporate profile publications'],
    materials: ['Coated matte/gloss art papers', 'Heavy card cover stocks'],
    construction: ['Precision folded and trimmed signatures', 'Clean saddle-stitch or bound formats'],
    finishing: ['Offset multi-colour printing', 'Lamination, spot UV & drip-off', 'Foiling & embossing on covers'],
    benefits: ['Tactile presentation for B2B sales conversations', 'Sharp technical diagram & photo reproduction', 'Cohesive with packaging brand language'],
    image: IMAGES.products.catalogues,
    secondaryImage: IMAGES.manufacturing.printerSlotter,
    detailImage: IMAGES.products.rigidBoard,
    seoTitle: 'Printed Catalogues & Brochures | GNG Cartons Private Limited',
    seoDescription: 'Offset-printed product catalogues and corporate brochures crafted for industrial and commercial brands by GNG Cartons.',
  },

  // C. Premium Packaging (4)
  {
    slug: 'rigid-board-boxes',
    name: 'Rigid Board Boxes',
    shortLabel: 'Rigid Boxes',
    category: 'premium',
    categoryLabel: 'Premium Packaging',
    tagline: 'Architectural set-up boxes crafted from dense greyboard wrapped in refined papers.',
    introduction:
      'Rigid board boxes hold their sculptural form permanently, delivering unmistakable weight, crisp 90-degree corners, and elevated tactile appeal for flagship products.',
    description: [
      'Engineered by grooving and wrapping high-density rigid board with printed or specialty textured outer papers, these boxes frame luxury watches, electronics, cosmetics, and corporate gift sets.',
      'Interior structures can be customized with pasted rigid partition trays, fabric-lined cradles, or precision die-cut foam cavities.',
    ],
    applications: ['Luxury consumer goods', 'Flagship electronics & devices', 'Corporate & festive gift sets', 'Premium retail display packs'],
    materials: ['High-density rigid greyboard', 'Textured, metallic, or printed wrap papers', 'Specialty inner lining papers'],
    construction: ['Two-piece telescopic lid & base', 'Shoulder-neck rigid structures', 'Hinged or magnetic-closure formats'],
    finishing: ['Hot foil stamping', 'Blind or registered embossing', 'Soft-touch matte lamination & spot UV'],
    benefits: ['Unmatched tactile solidity and unboxing presence', 'Reusable keepsake-grade construction', 'Custom internal cavities keep fragile items secure'],
    image: IMAGES.products.rigidBoard,
    secondaryImage: IMAGES.products.carryBags,
    detailImage: IMAGES.products.printedDuplex,
    featured: true,
    seoTitle: 'Rigid Board Box Manufacturer in Hosur | GNG Cartons',
    seoDescription: 'Premium rigid board set-up boxes with custom wraps, foiling, embossing, and internal partition trays from GNG Cartons Private Limited.',
  },
  {
    slug: 'watch-boxes',
    name: 'Watch Boxes',
    shortLabel: 'Watch Boxes',
    category: 'premium',
    categoryLabel: 'Premium Packaging',
    tagline: 'Precision-fit presentation boxes designed for horology and fine lifestyle accessories.',
    introduction:
      'Watch packaging demands exact hinge geometry, clean inner clearances, and refined material surfaces that elevate the timepiece at the moment of reveal.',
    description: [
      'Drawing on rigid board engineering, our watch box solutions integrate snug collar fits, smooth exterior wraps, and protective inner cushions or rigid trays tailored to individual dial and strap profiles.',
      'Designed for retail showroom longevity as well as secure transit from assembly floor to customer.',
    ],
    applications: ['Wristwatch retail presentation', 'Limited-edition collector packs', 'Smartwatch & wearable boxes', 'Jewellery & fine accessory cases'],
    materials: ['Rigid greyboard core', 'Fine textured or matte-laminated outer wraps', 'Protective interior trays & linings'],
    construction: ['Precision-fitted lid & base or clamshell structures', 'Clean mitered corners and edge wraps', 'Integrated accessory & warranty card slots'],
    finishing: ['Subtle metallic foil logos', 'Embossing & tactile coatings', 'Coordinated outer protective sleeves'],
    benefits: ['Crisp, rattle-free product protection', 'High perceived retail value', 'Consistent dimensional tolerance across large runs'],
    image: IMAGES.products.watchBoxes,
    secondaryImage: IMAGES.products.printedDuplex,
    detailImage: IMAGES.products.carryBags,
    seoTitle: 'Watch Box Packaging Manufacturer | GNG Cartons Hosur',
    seoDescription: 'Precision rigid board watch boxes and lifestyle presentation packaging crafted by GNG Cartons Private Limited in Hosur.',
  },
  {
    slug: 'premium-gift-boxes',
    name: 'Premium Gift Boxes',
    shortLabel: 'Gift Boxes',
    category: 'premium',
    categoryLabel: 'Premium Packaging',
    tagline: 'Bespoke rigid and laminated gift structures tailored for brand campaigns and celebrations.',
    introduction:
      'Created for corporate milestones, festive assortments, and retail gifting, our premium gift boxes pair architectural proportion with tactile surface finishing.',
    description: [
      'Each box is conceived around the weight and silhouette of the enclosed items, combining layered trays, ribbon pulls, or magnetic closures with durable protective outer sleeves.',
      'Finishing techniques including foiling, embossing, UV coating, and drip-off create understated visual depth.',
    ],
    applications: ['Corporate gifting kits', 'Festive food & confectionery assortments', 'Apparel & fragrance presentation sets', 'VIP product launch mailers'],
    materials: ['Rigid greyboard or laminated E-flute board', 'Specialty dyed & coated wrap papers', 'Protective inner inserts'],
    construction: ['Book-style magnetic, drawer, or telescopic formats', 'Multi-tier pasted internal compartments'],
    finishing: ['Metallic foil stamping', 'Embossing & debossing', 'Matte lamination & spot UV highlights'],
    benefits: ['Memorable tactile unboxing experience', 'Secure presentation for multi-piece sets', 'Customizable structure from prototype to production'],
    image: IMAGES.products.giftBoxes,
    secondaryImage: IMAGES.products.rigidBoard,
    detailImage: IMAGES.products.printedDuplex,
    seoTitle: 'Premium Gift Box Manufacturer | GNG Cartons Tamil Nadu',
    seoDescription: 'Custom premium rigid gift boxes and festive presentation packaging manufactured by GNG Cartons Private Limited.',
  },
  {
    slug: 'partition-trays',
    name: 'Partition Trays',
    shortLabel: 'Partition Trays',
    category: 'premium',
    categoryLabel: 'Premium Packaging',
    tagline: 'Pasted rigid and corrugated internal partition trays preventing contact and transit damage.',
    introduction:
      'Even the strongest outer box fails if delicate items collide inside. Our pasted rigid partition trays and interlocking dividers isolate every unit cleanly.',
    description: [
      'Engineered to match exact product contours and outer carton dimensions, partition trays accelerate line packing while protecting glass, electronics, watches, bottles, and precision components.',
      'Available in rigid pasted board, kraft corrugated slots, or combined with protective foam liners.',
    ],
    applications: ['Glassware & bottle separation', 'Precision engineering component trays', 'Watch & jewellery kit interiors', 'Electronics & fragile consumer goods'],
    materials: ['Rigid pasted board', 'Corrugated fluted divider sheets', 'Optional lined or laminated finishes'],
    construction: ['Interlocking grid partitions', 'Pasted rigid cell trays', 'Stepped multi-depth cavities'],
    finishing: ['Natural kraft, white, or wrapped surfaces', 'Precision die-cut finger notches'],
    benefits: ['Eliminates product-to-product abrasion', 'Speeds up visual inventory checks', 'Custom-matched to existing master cartons'],
    image: IMAGES.products.partitionTrays,
    secondaryImage: IMAGES.products.eFlute,
    detailImage: IMAGES.products.corrugated3Ply,
    seoTitle: 'Pasted Rigid Partition Trays | GNG Cartons Private Limited',
    seoDescription: 'Custom pasted rigid partition trays and corrugated dividers for fragile industrial, glass, and luxury products from GNG Cartons.',
  },

  // D. Specialised Packaging (6 — EPE, XLPE, PU split into dedicated pages)
  {
    slug: 'ice-cream-boxes',
    name: 'Ice Cream Boxes',
    shortLabel: 'Ice Cream Boxes',
    category: 'specialised',
    categoryLabel: 'Specialised Packaging',
    tagline: 'Cold-chain ready cartons engineered for dairy, frozen desserts, and bulk food transport.',
    introduction:
      'Frozen food distribution places intense demands on cartons: condensation, deep-freeze temperatures, and heavy stacked pallets. Our ice cream boxes are built to hold integrity through the cold chain.',
    description: [
      'Manufactured in corrugated bulk shipper and printed retail-facing formats, these cartons protect tubs, cups, cones, and bulk food packs from plant freezer to retail cabinet.',
      'Crisp external flexo or offset printing ensures clear product flavor identification, batch tracking, and brand consistency in low-light storage rooms.',
    ],
    applications: ['Ice cream cups, cones & tubs', 'Bulk dairy & cooking butter cartons', 'Frozen food distribution', 'Cold-chain retail replenishment'],
    materials: ['Kraft corrugated board', 'Duplex or laminated outer print liners', 'Cold-storage conscious adhesives'],
    construction: ['Die-cut ventilated or solid shippers', 'Lock-bottom retail cartons', 'Reinforced stacking walls'],
    finishing: ['Clean multi-colour identification printing', 'Moisture-resistant film or coating options'],
    benefits: ['Maintains stack stability in humid & cold environments', 'Quick flavour & SKU visual sorting', 'Tailored to automated dairy filling lines'],
    image: IMAGES.products.iceCreamBoxes,
    secondaryImage: IMAGES.products.corrugated3Ply,
    detailImage: IMAGES.products.printedDuplex,
    seoTitle: 'Ice Cream Box Manufacturer in Tamil Nadu | GNG Cartons',
    seoDescription: 'Corrugated and printed ice cream boxes and bulk dairy cartons manufactured in Hosur by GNG Cartons Private Limited.',
  },
  {
    slug: 'battery-boxes',
    name: 'Battery Boxes',
    shortLabel: 'Battery Boxes',
    category: 'specialised',
    categoryLabel: 'Specialised Packaging',
    tagline: 'High-strength corrugated cartons engineered for dense automotive and industrial batteries.',
    introduction:
      'Batteries are exceptionally heavy for their compact footprint and sensitive to corner shock. Our battery boxes combine reinforced multi-wall board with tight internal fitment.',
    description: [
      'Constructed with heavy-duty corrugated board and secure seams, battery cartons keep dense power units stable across forklift handling, warehouse stacking, and dealer transport.',
      'Clear two-colour exterior printing provides unmistakable safety symbols, handling arrows, and SKU labeling.',
    ],
    applications: ['Automotive starter batteries', 'Inverter & UPS power units', 'Industrial backup batteries', 'Heavy electrical equipment'],
    materials: ['Heavy-duty 5-ply / 7-ply corrugated board', 'Reinforced kraft liners', 'Heavy-duty stitched or glued joints'],
    construction: ['Tight-fit RSC or die-cut heavy cartons', 'Optional internal corrugated pads & corner buffers', 'Integrated carry slots where required'],
    finishing: ['High-contrast industrial flexo printing', 'Safety & orientation iconography'],
    benefits: ['Engineered against bottom blow-out on dense loads', 'Dependable vertical stack resistance', 'Clear dealer & warehouse identification'],
    image: IMAGES.products.batteryBoxes,
    secondaryImage: IMAGES.products.corrugated3Ply,
    detailImage: IMAGES.home.hero,
    seoTitle: 'Battery Box Packaging Manufacturer | GNG Cartons Hosur',
    seoDescription: 'Heavy-duty corrugated battery boxes engineered for dense automotive, inverter, and industrial batteries by GNG Cartons Private Limited.',
  },
  {
    slug: 'epe-foam-packaging',
    name: 'EPE Foam Packaging',
    shortLabel: 'EPE Foam',
    category: 'specialised',
    categoryLabel: 'Specialised Packaging',
    tagline: 'Resilient Expanded Polyethylene foam pads, rolls, and custom inserts for impact absorption.',
    introduction:
      'EPE (Expanded Polyethylene) foam delivers lightweight, closed-cell cushioning that rebounds after repeated shocks — ideal for fragile industrial, electronic, and painted components.',
    description: [
      'Supplied as sheets, rolls, corner buffers, and fabricated die-cut inserts matched directly to outer corrugated boxes, EPE foam isolates delicate assemblies during road and export transit.',
      'Its clean, non-dusting surface prevents scuff marks on polished metals, appliances, and precision instruments.',
    ],
    applications: ['Electronics & home appliances', 'Automotive body & lamp parts', 'Furniture & glass edge protection', 'Export machinery kits'],
    materials: ['Closed-cell Expanded Polyethylene (EPE) foam'],
    construction: ['Custom die-cut inserts, planks, tubes & rolls', 'Integrated carton + foam kit supply'],
    finishing: ['Smooth protective contact faces', 'Paired directly with 3/5/7-ply boxes'],
    benefits: ['Lightweight shock & vibration damping', 'Moisture-resistant closed-cell structure', 'Reusable cushioning performance'],
    image: IMAGES.products.epeFoam,
    secondaryImage: IMAGES.products.corrugated3Ply,
    detailImage: IMAGES.products.eFlute,
    seoTitle: 'EPE Foam Packaging Supplier in Hosur | GNG Cartons',
    seoDescription: 'Custom EPE foam packaging inserts, pads, and rolls paired with corrugated boxes from GNG Cartons Private Limited.',
  },
  {
    slug: 'xlpe-foam-packaging',
    name: 'XLPE Foam Packaging',
    shortLabel: 'XLPE Foam',
    category: 'specialised',
    categoryLabel: 'Specialised Packaging',
    tagline: 'High-density Cross-Linked Polyethylene foam engineered for crisp CNC/die-cut cavities.',
    introduction:
      'XLPE (Cross-Linked Polyethylene) offers a fine, smooth cell structure that cuts with razor-sharp precision — making it the preferred choice for high-value tools, optics, and luxury kits.',
    description: [
      'Compared to standard cushioning foams, XLPE maintains tighter dimensional stability, clean aesthetic edges, and non-abrasive contact against sensitive metallic or coated surfaces.',
      'Often combined with rigid board presentation boxes or heavy-duty corrugated export cases.',
    ],
    applications: ['Precision metrology & engineering tools', 'Medical & diagnostic instruments', 'High-value automotive assemblies', 'Luxury hardware & watch kits'],
    materials: ['Fine-cell Cross-Linked Polyethylene (XLPE) foam'],
    construction: ['Precision layered & cavity-cut inserts', 'Rigid box or corrugated tray fitments'],
    finishing: ['Uniform smooth matte surface finish', 'Clean stepped cavities for multi-piece kits'],
    benefits: ['Zero flaking or surface abrasion', 'Exact hold for dense precision parts', 'Elevated visual presentation inside cases'],
    image: IMAGES.products.xlpeFoam,
    secondaryImage: IMAGES.products.rigidBoard,
    detailImage: IMAGES.products.bulkCartons,
    seoTitle: 'XLPE Foam Packaging Inserts | GNG Cartons Private Limited',
    seoDescription: 'Precision-cut XLPE foam protective inserts for engineering, electronics, and luxury packaging from GNG Cartons in Hosur.',
  },
  {
    slug: 'pu-foam-packaging',
    name: 'PU Foam Packaging',
    shortLabel: 'PU Foam',
    category: 'specialised',
    categoryLabel: 'Specialised Packaging',
    tagline: 'Soft, open-cell Polyurethane foam cradling delicate instruments and optical components.',
    introduction:
      'PU (Polyurethane) foam conforms gently around irregular contours, dampening fine vibrations and impact energy for lightweight, highly sensitive equipment.',
    description: [
      'Frequently specified inside electronics cartons, calibration instrument boxes, and delicate gift packs, PU foam pads provide snug compression cushioning without exerting rigid pressure.',
      'Delivered cut-to-size to integrate seamlessly with GNG Cartons corrugated and rigid boxes.',
    ],
    applications: ['Electronic sensors & PCB modules', 'Optical & calibration instruments', 'Fragile giftware & accessories', 'Convoluted lid cushioning pads'],
    materials: ['Flexible Polyurethane (PU) foam'],
    construction: ['Flat pads, cut cavities & lid inserts', 'Paired with outer rigid or E-flute boxes'],
    finishing: ['Soft conforming cushioning profile', 'Clean die-cut sizing'],
    benefits: ['Gentle protection for ultra-fragile surfaces', 'Excellent fine-vibration absorption', 'Light weight for courier shipments'],
    image: IMAGES.products.puFoam,
    secondaryImage: IMAGES.products.rigidBoard,
    detailImage: IMAGES.products.corrugated3Ply,
    seoTitle: 'PU Foam Packaging Supplier | GNG Cartons Hosur',
    seoDescription: 'Custom Polyurethane (PU) foam inserts and protective pads supplied alongside cartons by GNG Cartons Private Limited.',
  },
  {
    slug: 'air-bubble-packaging',
    name: 'Air Bubble Packaging',
    shortLabel: 'Air Bubble Rolls',
    category: 'specialised',
    categoryLabel: 'Specialised Packaging',
    tagline: 'Protective air bubble covers, pouches, and rolls for surface shielding in transit.',
    introduction:
      'Air bubble covers and rolls deliver lightweight cushioning around irregular shapes, fragile glass, painted parts, and electronic assemblies prior to carton packing.',
    description: [
      'Supplied in roll form or converted into protective covers and sleeves, air bubble materials reduce surface abrasion and absorb incidental handling impacts without adding freight weight.',
      'Easily integrated alongside our corrugated shipping cartons and foam inserts as part of a complete packaging kit.',
    ],
    applications: ['Glassware, granite & polished surfaces', 'Electronic modules & appliances', 'Painted automotive trims', 'General industrial void-fill & wrapping'],
    materials: ['Multi-layer polyethylene air bubble film'],
    construction: ['Full rolls, slit sheets & custom covers/pouches'],
    finishing: ['Uniform bubble retention for transit protection'],
    benefits: ['Flexible wrapping for irregular geometries', 'Minimal weight penalty on shipments', 'Readily paired with GNG corrugated master cartons'],
    image: IMAGES.products.airBubble,
    secondaryImage: IMAGES.products.bulkCartons,
    detailImage: IMAGES.products.eFlute,
    seoTitle: 'Air Bubble Cover & Roll Supplier | GNG Cartons Hosur',
    seoDescription: 'Industrial air bubble covers and protective rolls supplied alongside custom corrugated packaging by GNG Cartons Private Limited.',
  },
];

export const getProductBySlug = (slug: string): ProductItem | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const getRelatedProducts = (product: ProductItem, limit = 3): ProductItem[] => {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  return [...sameCategory, ...others].slice(0, limit);
};
