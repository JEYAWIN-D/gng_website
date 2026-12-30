/**
 * Central Image Asset Register — GNG Cartons Private Limited
 * Organised by page folder under /assets/images/<section>/.
 * When additional bespoke images are generated (or real plant photography
 * is supplied), replace the corresponding slot here without editing components.
 */

export const IMAGES = {
  home: {
    hero: '/assets/images/home/hero-facility.jpg',
    introFactory: '/assets/images/about/factory-exterior.jpg',
    introPackaging: '/assets/images/products/corrugated-5ply.jpg',
    introDetail: '/assets/images/products/e-flute-macro.jpg',
    manufacturingLead: '/assets/images/manufacturing/offset-press.jpg',
    qualityLead: '/assets/images/quality/compression-tester.jpg',
    closingCta: '/assets/images/products/rigid-board.jpg',
  },
  about: {
    hero: '/assets/images/about/factory-exterior.jpg',
    whoPrimary: '/assets/images/home/hero-facility.jpg',
    whoSecondary: '/assets/images/products/printed-duplex.jpg',
    philosophyMaterial: '/assets/images/products/e-flute-macro.jpg',
    philosophyManufacturing: '/assets/images/manufacturing/offset-press.jpg',
    philosophyPrinting: '/assets/images/products/paper-carry-bags.jpg',
    philosophyFinished: '/assets/images/products/rigid-board.jpg',
  },
  products: {
    corrugated3Ply: '/assets/images/products/corrugated-5ply.jpg',
    corrugated5Ply: '/assets/images/products/e-flute-macro.jpg',
    corrugated7Ply: '/assets/images/products/bulk-containers.jpg',
    eFlute: '/assets/images/products/e-flute-macro.jpg',
    laminatedCorrugated: '/assets/images/products/printed-duplex.jpg',
    bulkCartons: '/assets/images/products/bulk-containers.jpg',
    cfc: '/assets/images/products/corrugated-5ply.jpg',
    printedDuplex: '/assets/images/products/printed-duplex.jpg',
    printedEFlute: '/assets/images/products/paper-carry-bags.jpg',
    carryBags: '/assets/images/products/paper-carry-bags.jpg',
    printedMaterials: '/assets/images/manufacturing/offset-press.jpg',
    posters: '/assets/images/manufacturing/offset-press.jpg',
    catalogues: '/assets/images/products/printed-duplex.jpg',
    rigidBoard: '/assets/images/products/rigid-board.jpg',
    watchBoxes: '/assets/images/products/rigid-board.jpg',
    giftBoxes: '/assets/images/products/paper-carry-bags.jpg',
    partitionTrays: '/assets/images/products/rigid-board.jpg',
    iceCreamBoxes: '/assets/images/products/ice-cream-boxes.jpg',
    batteryBoxes: '/assets/images/products/battery-boxes.jpg',
    epeFoam: '/assets/images/products/bulk-containers.jpg',
    xlpeFoam: '/assets/images/products/e-flute-macro.jpg',
    puFoam: '/assets/images/products/bulk-containers.jpg',
    airBubble: '/assets/images/products/air-bubble.jpg',
  },
  services: {
    customPackaging: '/assets/images/products/e-flute-macro.jpg',
    corrugatedMfg: '/assets/images/home/hero-facility.jpg',
    offsetPrinting: '/assets/images/manufacturing/offset-press.jpg',
    multiColour: '/assets/images/products/printed-duplex.jpg',
    lamination: '/assets/images/products/paper-carry-bags.jpg',
    foiling: '/assets/images/products/rigid-board.jpg',
    embossing: '/assets/images/products/rigid-board.jpg',
    uvCoating: '/assets/images/products/printed-duplex.jpg',
    folderGluing: '/assets/images/products/corrugated-5ply.jpg',
    pasting: '/assets/images/products/paper-carry-bags.jpg',
    stitching: '/assets/images/products/bulk-containers.jpg',
    lineDesign: '/assets/images/quality/compression-tester.jpg',
    lineAutomation: '/assets/images/home/hero-facility.jpg',
    turnkey: '/assets/images/about/factory-exterior.jpg',
  },
  manufacturing: {
    overview: '/assets/images/home/hero-facility.jpg',
    corrugation5Ply: '/assets/images/home/hero-facility.jpg',
    eFlutePlant: '/assets/images/products/e-flute-macro.jpg',
    printerSlotter: '/assets/images/manufacturing/offset-press.jpg',
    autoPunching: '/assets/images/products/printed-duplex.jpg',
    folderGluer: '/assets/images/products/corrugated-5ply.jpg',
    semiNarrowFlute: '/assets/images/products/e-flute-macro.jpg',
    semiEFlute: '/assets/images/products/paper-carry-bags.jpg',
    lamination: '/assets/images/products/printed-duplex.jpg',
    punching: '/assets/images/products/rigid-board.jpg',
    foiling: '/assets/images/products/rigid-board.jpg',
    lockBottom: '/assets/images/products/paper-carry-bags.jpg',
    stitching: '/assets/images/products/bulk-containers.jpg',
    finishedGoods: '/assets/images/about/factory-exterior.jpg',
  },
  quality: {
    hero: '/assets/images/quality/compression-tester.jpg',
    bct: '/assets/images/quality/compression-tester.jpg',
    burst: '/assets/images/products/e-flute-macro.jpg',
    moisture: '/assets/images/products/corrugated-5ply.jpg',
    cobb: '/assets/images/products/bulk-containers.jpg',
    gsm: '/assets/images/products/printed-duplex.jpg',
    ect: '/assets/images/products/e-flute-macro.jpg',
    rct: '/assets/images/manufacturing/offset-press.jpg',
    scales: '/assets/images/quality/compression-tester.jpg',
  },
  gallery: {
    /**
     * Independent slot keys reserved for exclusive Gallery photography.
     * Note: When image-generation quota resets, populate /public/assets/images/gallery/*.jpg
     * so every Gallery plate is 100% independent from other pages.
     */
    plates: [
      { id: 'gl-01', src: '/assets/images/home/hero-facility.jpg', label: 'Corrugation Floor Perspective' },
      { id: 'gl-02', src: '/assets/images/products/e-flute-macro.jpg', label: 'Flute Arch Geometry' },
      { id: 'gl-03', src: '/assets/images/products/rigid-board.jpg', label: 'Mitered Rigid Board Craft' },
      { id: 'gl-04', src: '/assets/images/manufacturing/offset-press.jpg', label: 'Sheet-Fed Offset Press' },
      { id: 'gl-05', src: '/assets/images/products/printed-duplex.jpg', label: 'Laminated Duplex Palette' },
      { id: 'gl-06', src: '/assets/images/quality/compression-tester.jpg', label: 'Compression Test Bench' },
      { id: 'gl-07', src: '/assets/images/products/bulk-containers.jpg', label: 'Bulk Industrial Cartons' },
      { id: 'gl-08', src: '/assets/images/products/corrugated-5ply.jpg', label: 'Multi-Wall Kraft Stack' },
      { id: 'gl-09', src: '/assets/images/products/paper-carry-bags.jpg', label: 'Carry Bag & Mailer Study' },
      { id: 'gl-10', src: '/assets/images/about/factory-exterior.jpg', label: 'Industrial Plant Exterior' },
    ],
  },
};
