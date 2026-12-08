import {
  BadgeDefinition,
  PlayerProgress,
  StageConfig,
  WasteCategory,
  WasteCategoryId,
  WasteItem,
} from '../types/game';

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'recyclables',
    name: 'Recyclables',
    shortName: 'Recycle',
    shortcut: '1',
    tagline: 'Clean paper, rigid #1/#2 plastics, metal cans, glass bottles',
    accentHex: '#1D4ED8',
    lightBgClass: 'bg-blue-50/80',
    borderClass: 'border-blue-200',
    activeBorderClass: 'border-blue-600 ring-2 ring-blue-500/25',
    textClass: 'text-blue-800',
    lidColorHex: '#2563EB',
    acceptedRules: [
      'Clean cardboard, office paper, and newspapers',
      'Rinsed aluminum soda cans and steel tin food cans',
      'Glass beverage bottles and food jars (no Pyrex or ceramics)',
      'Rigid plastic bottles (#1 PET and #2 HDPE) with caps on',
    ],
    commonTraps: [
      'Greasy cardboard or food-soaked paper ruins whole paper bales',
      'Plastic bags and bubble wrap jam sorting rollers at recycling facilities',
      'Thermal store receipts contain BPA/BPS coatings that contaminate pulp',
    ],
    grade10ImpactFact:
      'Recycling one aluminum can saves enough energy to run a laptop for ~3 hours, using 95% less energy than refining raw bauxite ore.',
  },
  {
    id: 'organics',
    name: 'Organics & Compost',
    shortName: 'Compost',
    shortcut: '2',
    tagline: 'Food scraps, coffee grounds, yard trimmings, food-soiled paper',
    accentHex: '#047857',
    lightBgClass: 'bg-emerald-50/80',
    borderClass: 'border-emerald-200',
    activeBorderClass: 'border-emerald-600 ring-2 ring-emerald-500/25',
    textClass: 'text-emerald-800',
    lidColorHex: '#059669',
    acceptedRules: [
      'Fruit peels, cores, vegetable trimmings, and stale bread',
      'Coffee grounds, unbleached paper filters, and staple-free tea bags',
      'Eggshells, nutshells, and untreated yard clippings or dry leaves',
      'Grease-stained pizza boxes and unbleached paper napkins',
    ],
    commonTraps: [
      'Poly-coated paper coffee cups look like paper but contain a plastic liner',
      'Plastic produce stickers and nylon tea bags do not biodegrade',
      'Pet waste or glossy coated magazines belong out of standard compost',
    ],
    grade10ImpactFact:
      'In oxygen-starved landfills, food scraps undergo anaerobic decomposition and emit methane (CH₄), a greenhouse gas ~28× more potent than CO₂ over 100 years.',
  },
  {
    id: 'ewaste',
    name: 'E-Waste',
    shortName: 'E-Waste',
    shortcut: '3',
    tagline: 'Electronics, circuit boards, charging cables, drives & devices',
    accentHex: '#0F766E',
    lightBgClass: 'bg-teal-50/80',
    borderClass: 'border-teal-200',
    activeBorderClass: 'border-teal-600 ring-2 ring-teal-500/25',
    textClass: 'text-teal-800',
    lidColorHex: '#0D9488',
    acceptedRules: [
      'Smartphones, laptops, tablets, and wearable electronics',
      'USB flash drives, charging cords, power adapters, and Ethernet cables',
      'Printed circuit boards (PCBs), RAM sticks, and keyboards',
      'Broken headphones, mice, and small desktop peripherals',
    ],
    commonTraps: [
      'Never toss electronics into regular blue plastic/metal recycling bins',
      'Devices contain recoverable gold, copper, and rare-earth elements',
      'Swollen lithium batteries inside old devices require careful intake',
    ],
    grade10ImpactFact:
      'One metric ton of circuit boards contains up to 40–800× more gold than one metric ton of mined gold ore—urban mining drastically cuts habitat loss.',
  },
  {
    id: 'hazardous',
    name: 'Hazardous Waste',
    shortName: 'HazMat',
    shortcut: '4',
    tagline: 'Batteries, CFL bulbs, chemicals, aerosols, expired meds',
    accentHex: '#C2410C',
    lightBgClass: 'bg-amber-50/80',
    borderClass: 'border-amber-200',
    activeBorderClass: 'border-amber-600 ring-2 ring-amber-500/25',
    textClass: 'text-amber-900',
    lidColorHex: '#D97706',
    acceptedRules: [
      'Alkaline, lithium-ion, and button-cell batteries',
      'Compact fluorescent lamps (CFLs) and fluorescent tubes',
      'Pressurized aerosol spray cans, solvents, nail polish, and oil paints',
      'Used motor oil and expired prescription or over-the-counter medications',
    ],
    commonTraps: [
      'Lithium batteries crushed in garbage trucks cause severe thermal runaway fires',
      'CFL bulbs contain small amounts of mercury vapor that must be captured',
      'Flushing expired medicine pollutes rivers because treatment plants cannot filter all compounds',
    ],
    grade10ImpactFact:
      'A single button-cell battery or improperly dumped motor oil slick can contaminate thousands of liters of groundwater with heavy metals and hydrocarbons.',
  },
  {
    id: 'landfill',
    name: 'Landfill / Residual',
    shortName: 'Landfill',
    shortcut: '5',
    tagline: 'Multi-layer foil packs, styrofoam, ceramics, film plastics',
    accentHex: '#334155',
    lightBgClass: 'bg-slate-100/90',
    borderClass: 'border-slate-300',
    activeBorderClass: 'border-slate-700 ring-2 ring-slate-600/25',
    textClass: 'text-slate-800',
    lidColorHex: '#475569',
    acceptedRules: [
      'Multi-layer foil-lined chip bags, candy wrappers, and juice pouches',
      'Expanded polystyrene (Styrofoam) trays and packing peanuts',
      'Broken ceramic mugs, porcelain plates, and borosilicate lab glass (Pyrex)',
      'Plastic film, bubble wrap, thermal receipts, and plastic-lined paper cups',
    ],
    commonTraps: [
      'Ceramics and Pyrex melt at different temperatures than soda-lime bottle glass',
      'Foil chip bags fuse aluminum and plastic polymers—impossible to separate at standard MRFs',
      'Disposable poly-lined coffee cups look recyclable but contaminate paper pulp',
    ],
    grade10ImpactFact:
      'Minimizing landfill waste starts upstream (Reduce & Reuse): laminated composites and polystyrene can persist for 400–1,000+ years without biodegrading.',
  },
];

export const STAGE_CONFIGS: StageConfig[] = [
  {
    stage: 1,
    title: 'Stage 1: Campus Basics',
    subtitle: '10 Everyday Cafeteria & Classroom Items',
    description:
      'Build sorting speed with common school waste streams—cans, food scraps, chip bags, batteries, and cords.',
    timeLimitSeconds: 90,
    basePoints: 100,
  },
  {
    stage: 2,
    title: 'Stage 2: Contamination & Edge Cases',
    subtitle: '12 Tricky Look-Alikes',
    description:
      'Spot "wish-cycling" traps like thermal receipts, plastic-lined coffee cups, bubble wrap, and CFL bulbs.',
    timeLimitSeconds: 105,
    basePoints: 125,
  },
  {
    stage: 3,
    title: 'Stage 3: Science Lab & Circularity',
    subtitle: '14 Advanced Environmental Cases',
    description:
      'Master Grade 10 material chemistry—borosilicate lab glass, circuit boards, lithium cells, and solvents.',
    timeLimitSeconds: 110,
    basePoints: 150,
  },
];

export const WASTE_ITEMS: WasteItem[] = [
  // STAGE 1: Campus Basics (10 items)
  {
    id: 'soda_can',
    name: 'Aluminum Soda Can',
    materialHint: 'Empty & rinsed metal beverage can',
    category: 'recyclables',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'Aluminum is infinitely recyclable without losing atomic strength, saving 95% of smelting energy.',
    decompositionNote: '200–500 years in a landfill if not recycled',
  },
  {
    id: 'banana_peel',
    name: 'Banana Peel',
    materialHint: 'Fresh fruit scrap from lunch',
    category: 'organics',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'Aerobic composting turns nitrogen-rich peels into nutrient-dense humus instead of landfill methane.',
    decompositionNote: '2–5 weeks in active compost',
  },
  {
    id: 'notebook_paper',
    name: 'Clean Notebook Paper',
    materialHint: 'Dry, unsoiled loose-leaf sheets',
    category: 'recyclables',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'Dry cellulose fibers can be pulped and pressed into new paper 5–7 times before fibers shorten.',
    decompositionNote: '2–6 weeks, though recycling preserves forests',
  },
  {
    id: 'chip_bag',
    name: 'Foil-Lined Chip Bag',
    materialHint: 'Shiny metallized multi-layer snack pouch',
    category: 'landfill',
    stage: 1,
    difficulty: 'Tricky',
    scienceNote:
      'Metallized film bonds aluminum vapor to polypropylene plastic—standard recycling mills cannot delaminate them.',
    decompositionNote: '80+ years as persistent microplastic film',
  },
  {
    id: 'aa_battery',
    name: 'AA Alkaline Battery',
    materialHint: 'Single-use household power cell',
    category: 'hazardous',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'Spent batteries contain corrosive electrolytes and metals like zinc and manganese that leach if landfilled.',
    decompositionNote: '100+ years; casing corrodes and leaks chemicals',
  },
  {
    id: 'glass_bottle',
    name: 'Clear Glass Juice Bottle',
    materialHint: 'Rinsed soda-lime beverage bottle',
    category: 'recyclables',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'Soda-lime container glass melts cleanly into cullet and can be remolded indefinitely with zero quality loss.',
    decompositionNote: '1 million+ years (virtually permanent)',
  },
  {
    id: 'greasy_pizza_box',
    name: 'Grease-Soaked Pizza Box',
    materialHint: 'Cardboard saturated with cheese & oil',
    category: 'organics',
    stage: 1,
    difficulty: 'Tricky',
    scienceNote:
      'Oil prevents paper fibers from bonding during pulping, so greasy cardboard belongs in compost—not blue recycling.',
    decompositionNote: '2–3 months in commercial compost',
  },
  {
    id: 'ceramic_mug',
    name: 'Broken Ceramic Mug',
    materialHint: 'Shattered fired clay & glaze',
    category: 'landfill',
    stage: 1,
    difficulty: 'Tricky',
    scienceNote:
      'Fired ceramics have a much higher melting point than bottle glass; even small shards ruin entire glass furnace batches.',
    decompositionNote: 'Indefinite (inert mineral ceramic)',
  },
  {
    id: 'pet_bottle',
    name: 'Plastic #1 Water Bottle',
    materialHint: 'Empty PET bottle with cap twisted on',
    category: 'recyclables',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'PET (#1) is crushed, shredded into flakes, and spun into polyester fleece or new bottles.',
    decompositionNote: '450+ years in landfills or oceans',
  },
  {
    id: 'phone_charger',
    name: 'Frayed USB Charging Cable',
    materialHint: 'Copper-core electronics cord',
    category: 'ewaste',
    stage: 1,
    difficulty: 'Core',
    scienceNote:
      'E-waste processors shred cables to recover high-purity copper wiring and prevent PVC jacket burning.',
    decompositionNote: 'Hundreds of years; tangled cords also jam MRF sorting',
  },

  // STAGE 2: Contamination & Edge Cases (12 items)
  {
    id: 'thermal_receipt',
    name: 'Store Thermal Receipt',
    materialHint: 'Glossy heat-printed register slip',
    category: 'landfill',
    stage: 2,
    difficulty: 'Tricky',
    scienceNote:
      'Thermal paper is coated with BPA or BPS developer dyes that contaminate recycled paper pulp and compost.',
    decompositionNote: 'Chemical coating persists in recycled paper loops',
  },
  {
    id: 'coffee_cup',
    name: 'Paper Coffee Cup (Lined)',
    materialHint: 'Takeout cup with waterproof polyethylene film',
    category: 'landfill',
    stage: 2,
    difficulty: 'Tricky',
    scienceNote:
      'To hold hot liquids, paper cups are fused to an inner plastic film that standard paper pulpers reject.',
    decompositionNote: '20–30+ years due to inner plastic lining',
  },
  {
    id: 'pb_jar',
    name: 'Rinsed Peanut Butter Jar',
    materialHint: 'Clean #1/#2 rigid plastic jar',
    category: 'recyclables',
    stage: 2,
    difficulty: 'Core',
    scienceNote:
      'Once rinsed free of oils and residue, rigid food-grade plastic jars are high-value recyclable feedstock.',
    decompositionNote: '450+ years if landfilled',
  },
  {
    id: 'shipping_box',
    name: 'Flattened Cardboard Box',
    materialHint: 'Dry corrugated shipping carton',
    category: 'recyclables',
    stage: 2,
    difficulty: 'Core',
    scienceNote:
      'Long kraft fibers in corrugated cardboard make it one of the most profitable, widely recovered recyclables.',
    decompositionNote: '2 months, but recycling saves trees & water',
  },
  {
    id: 'coffee_grounds',
    name: 'Coffee Grounds & Paper Filter',
    materialHint: 'Brewed organic grounds in unbleached filter',
    category: 'organics',
    stage: 2,
    difficulty: 'Core',
    scienceNote:
      'Coffee grounds add ~2% nitrogen by volume to compost piles, fueling microbial decomposition.',
    decompositionNote: '3–6 weeks in compost',
  },
  {
    id: 'cfl_bulb',
    name: 'Compact Fluorescent Bulb (CFL)',
    materialHint: 'Spiral glass tube light bulb',
    category: 'hazardous',
    stage: 2,
    difficulty: 'Tricky',
    scienceNote:
      'CFLs contain trace mercury vapor inside the phosphor tube; crushing them releases toxic neurotoxins.',
    decompositionNote: 'Mercury persists indefinitely in ecosystems',
  },
  {
    id: 'old_smartphone',
    name: 'Cracked Old Smartphone',
    materialHint: 'Broken mobile handset with circuit board',
    category: 'ewaste',
    stage: 2,
    difficulty: 'Core',
    scienceNote:
      'Smartphones pack over 60 elements—including gold, cobalt, and neodymium—that can be safely refined via e-waste.',
    decompositionNote: 'Heavy metals leach into soil if landfilled',
  },
  {
    id: 'styrofoam_tray',
    name: 'Styrofoam Takeout Tray',
    materialHint: 'Expanded polystyrene (#6 EPS) foam',
    category: 'landfill',
    stage: 2,
    difficulty: 'Core',
    scienceNote:
      'EPS foam is 95% air and crumbles into microplastics; almost no curbside MRF programs accept food-tainted foam.',
    decompositionNote: '500+ years; breaks into persistent micro-beads',
  },
  {
    id: 'clean_foil',
    name: 'Clean Balled Aluminum Foil',
    materialHint: 'Food-free foil rolled into a golf-ball size',
    category: 'recyclables',
    stage: 2,
    difficulty: 'Tricky',
    scienceNote:
      'Clean foil balled to at least 5 cm diameter won’t slip through MRF screens and melts right alongside soda cans.',
    decompositionNote: '400+ years if sent to landfill',
  },
  {
    id: 'moldy_bread',
    name: 'Stale Moldy Bread',
    materialHint: 'Spoiled bakery leftovers',
    category: 'organics',
    stage: 2,
    difficulty: 'Core',
    scienceNote:
      'Fungi and bacteria already decomposing stale bread continue breaking down carbohydrates safely in compost.',
    decompositionNote: '1–3 weeks in compost',
  },
  {
    id: 'bubble_wrap',
    name: 'Plastic Bubble Wrap',
    materialHint: 'Flexible LDPE #4 shipping film',
    category: 'landfill',
    stage: 2,
    difficulty: 'Tricky',
    scienceNote:
      'Flexible film plastics wrap around spinning disc screens at recycling plants, forcing costly shutdowns.',
    decompositionNote: '300–500 years in landfill (take to store drop-off if clean)',
  },
  {
    id: 'nail_polish',
    name: 'Half-Full Nail Polish Bottle',
    materialHint: 'Flammable solvent & synthetic resin',
    category: 'hazardous',
    stage: 2,
    difficulty: 'Tricky',
    scienceNote:
      'Nail polish contains volatile organic solvents (ethyl acetate, toluene) classified as household hazardous waste.',
    decompositionNote: 'Volatile chemicals contaminate soil & air',
  },

  // STAGE 3: Environmental Science Lab & Circularity (14 items)
  {
    id: 'pyrex_beaker',
    name: 'Broken Lab Beaker (Pyrex)',
    materialHint: 'Shattered borosilicate chemistry glass',
    category: 'landfill',
    stage: 3,
    difficulty: 'Lab Edge Case',
    scienceNote:
      'Borosilicate glass contains boron trioxide and melts at ~820°C vs ~600°C for bottle glass, creating flaws in recycled glass.',
    decompositionNote: 'Inert mineral glass; never mix with bottle recycling',
  },
  {
    id: 'lithium_powerbank',
    name: 'Swollen Lithium Power Bank',
    materialHint: 'Puffed rechargeable Li-ion battery pack',
    category: 'hazardous',
    stage: 3,
    difficulty: 'Lab Edge Case',
    scienceNote:
      'Swollen Li-ion cells indicate internal gas buildup and extreme fire risk; they require dedicated hazardous battery handling.',
    decompositionNote: 'Thermal runaway hazard in compaction trucks',
  },
  {
    id: 'circuit_board',
    name: 'Printed Circuit Board (PCB)',
    materialHint: 'Scrap motherboard with soldered chips',
    category: 'ewaste',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'PCBs hold concentrated copper traces, silver, gold, and palladium alongside lead solder that must stay out of landfills.',
    decompositionNote: 'Lead & brominated flame retardants leach into groundwater',
  },
  {
    id: 'aerosol_paint',
    name: 'Pressurized Spray Paint Can',
    materialHint: 'Aerosol canister with leftover paint',
    category: 'hazardous',
    stage: 3,
    difficulty: 'Tricky',
    scienceNote:
      'Pressurized hydrocarbon propellants and flammable pigments can explode inside balers or waste compactors.',
    decompositionNote: 'Pressurized canister hazard',
  },
  {
    id: 'tin_soup_can',
    name: 'Rinsed Steel Soup Can',
    materialHint: 'Clean magnetic tin-plated steel can',
    category: 'recyclables',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'MRFs pull steel cans effortlessly from mixed streams using powerful overhead electromagnets.',
    decompositionNote: '50–100 years to rust away if landfilled',
  },
  {
    id: 'usb_drive',
    name: 'Broken USB Flash Drive',
    materialHint: 'Solid-state NAND memory stick',
    category: 'ewaste',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'Even tiny flash drives contain gold-plated contacts and silicon microchips suited for electronics recovery.',
    decompositionNote: '400+ years for casing; recoverable metals inside',
  },
  {
    id: 'yard_leaves',
    name: 'Dry Autumn Leaves & Twigs',
    materialHint: 'Carbon-rich campus yard trimmings',
    category: 'organics',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'Dry leaves are "browns" (high carbon) that balance wet nitrogen "greens" to hit an ideal 30:1 compost C:N ratio.',
    decompositionNote: '2–6 months when shredded and composted',
  },
  {
    id: 'waxed_butcher_paper',
    name: 'Paraffin-Waxed Butcher Paper',
    materialHint: 'Deli wrap coated in petroleum wax',
    category: 'landfill',
    stage: 3,
    difficulty: 'Lab Edge Case',
    scienceNote:
      'Petroleum paraffin wax repels water in pulping vats and resists microbial breakdown in standard compost piles.',
    decompositionNote: 'Petroleum wax residue persists in soil',
  },
  {
    id: 'expired_meds',
    name: 'Expired Painkiller Tablets',
    materialHint: 'Unused pharmaceutical blister/bottle',
    category: 'hazardous',
    stage: 3,
    difficulty: 'Lab Edge Case',
    scienceNote:
      'Active pharmaceutical compounds disrupt aquatic hormone systems if flushed or leached from landfills.',
    decompositionNote: 'Bioactive persistence in watersheds',
  },
  {
    id: 'ethernet_cable',
    name: 'Cat6 Ethernet Patch Cable',
    materialHint: 'Twisted-pair copper network cord',
    category: 'ewaste',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'Eight strands of solid copper inside Cat6 cable make it valuable e-waste feedstock for wire granulators.',
    decompositionNote: 'PVC insulation persists centuries if dumped',
  },
  {
    id: 'hdpe_milk_jug',
    name: 'Rinsed #2 HDPE Detergent Jug',
    materialHint: 'Thick translucent plastic jug',
    category: 'recyclables',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'High-density polyethylene (#2 HDPE) melts cleanly into durable plastic lumber, pipes, and new jugs.',
    decompositionNote: '450+ years in landfill',
  },
  {
    id: 'eggshells',
    name: 'Crushed Eggshells',
    materialHint: 'Calcium carbonate kitchen scraps',
    category: 'organics',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'Eggshells are ~95% calcium carbonate (CaCO₃), which buffers compost pH and enriches garden soil.',
    decompositionNote: '1–3 months when crushed in compost',
  },
  {
    id: 'disposable_mask',
    name: 'Disposable Surgical Mask',
    materialHint: 'Melt-blown polypropylene non-woven fabric',
    category: 'landfill',
    stage: 3,
    difficulty: 'Tricky',
    scienceNote:
      'Surgical masks fuse multiple spun-bonded plastics and metal nose strips—hygienic and composite rules require landfilling.',
    decompositionNote: '450 years as microplastic fibers',
  },
  {
    id: 'dead_laptop',
    name: 'Decommissioned School Laptop',
    materialHint: 'Outdated computer hardware',
    category: 'ewaste',
    stage: 3,
    difficulty: 'Core',
    scienceNote:
      'Certified e-waste recyclers wipe data, harvest aluminum chassis, and safely separate LCD panels and motherboards.',
    decompositionNote: 'Contains recoverable metals and trace toxins',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_sort',
    name: 'First Sort',
    categoryLabel: 'Milestone',
    description: 'Correctly sort your first waste item in SortLab.',
    targetCount: 1,
    getProgress: (s) => Math.min(1, s.totalCorrect),
  },
  {
    id: 'streak_5',
    name: 'Streak Apprentice',
    categoryLabel: 'Precision',
    description: 'Land 5 consecutive correct sorts without a mistake.',
    targetCount: 5,
    getProgress: (s) => Math.min(5, s.bestStreak),
  },
  {
    id: 'streak_10',
    name: 'Unstoppable Streak',
    categoryLabel: 'Precision',
    description: 'Achieve a 10x streak of consecutive accurate sorts.',
    targetCount: 10,
    getProgress: (s) => Math.min(10, s.bestStreak),
  },
  {
    id: 'zero_contamination',
    name: 'Zero Contamination',
    categoryLabel: 'Accuracy',
    description: 'Finish any stage with 100% sorting accuracy.',
    targetCount: 1,
    getProgress: (s) => Math.min(1, s.perfectStages.length),
  },
  {
    id: 'circular_economist',
    name: 'Circular Economist',
    categoryLabel: 'Recyclables',
    description: 'Correctly sort 10 Recyclables items cleanly.',
    targetCount: 10,
    getProgress: (s) => Math.min(10, s.correctByCategory.recyclables),
  },
  {
    id: 'compost_chemist',
    name: 'Compost Chemist',
    categoryLabel: 'Organics',
    description: 'Divert 6 Organics items from methane-producing landfills.',
    targetCount: 6,
    getProgress: (s) => Math.min(6, s.correctByCategory.organics),
  },
  {
    id: 'circuit_savior',
    name: 'Circuit Savior',
    categoryLabel: 'E-Waste',
    description: 'Recover 6 E-Waste items for urban metal mining.',
    targetCount: 6,
    getProgress: (s) => Math.min(6, s.correctByCategory.ewaste),
  },
  {
    id: 'hazmat_specialist',
    name: 'HazMat Specialist',
    categoryLabel: 'Hazardous',
    description: 'Safely isolate 6 Hazardous items out of groundwater.',
    targetCount: 6,
    getProgress: (s) => Math.min(6, s.correctByCategory.hazardous),
  },
  {
    id: 'speed_sorter',
    name: 'Lab Rush Champion',
    categoryLabel: 'Speed',
    description: 'Clear Stage 3 in Timed Mode with 20+ seconds left.',
    targetCount: 1,
    getProgress: (s) => (s.fastStage3Clear ? 1 : 0),
  },
  {
    id: 'eco_master',
    name: 'Grade 10 Eco-Master',
    categoryLabel: 'Mastery',
    description: 'Complete all 3 curriculum stages and reach 2,500 points.',
    targetCount: 4,
    getProgress: (s) => {
      const stagesDone = Math.min(3, s.completedStages.length);
      const scoreReady = s.totalScore >= 2500 ? 1 : 0;
      return stagesDone + scoreReady;
    },
  },
];

export const INITIAL_PROGRESS: PlayerProgress = {
  totalSorted: 0,
  totalCorrect: 0,
  bestStreak: 0,
  totalScore: 0,
  completedStages: [],
  perfectStages: [],
  stageHighScores: {},
  correctByCategory: {
    recyclables: 0,
    organics: 0,
    ewaste: 0,
    hazardous: 0,
    landfill: 0,
  },
  unlockedBadgeIds: [],
  fastStage3Clear: false,
};

export function evaluateUnlockedBadges(progress: PlayerProgress): string[] {
  const newlyUnlocked: string[] = [];
  for (const badge of BADGES) {
    if (
      !progress.unlockedBadgeIds.includes(badge.id) &&
      badge.getProgress(progress) >= badge.targetCount
    ) {
      newlyUnlocked.push(badge.id);
    }
  }
  return newlyUnlocked;
}

export function getCategoryById(id: WasteCategoryId): WasteCategory {
  return WASTE_CATEGORIES.find((c) => c.id === id) ?? WASTE_CATEGORIES[0];
}
