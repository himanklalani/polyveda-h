export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface IndustrySpec {
  label: string;
  value: string;
}

export interface IndustrySector {
  slug: string;
  name: string;
  shortTitle: string;
  heroHeadline: string;
  subheadline: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  body1: string;
  body2: string;
  problemsSolved: string[];
  stat: string;
  statLabel: string;
  image: string;
  imageAlt: string;
  recommendedProducts: string[];
  specs: IndustrySpec[];
  faqs: IndustryFaq[];
}

export const industriesData: IndustrySector[] = [
  {
    slug: 'automotive',
    name: 'Automotive',
    shortTitle: 'Automotive & Auto Parts',
    heroHeadline: 'PP Packaging for Automotive Plants & Tier-1 Vendors',
    subheadline:
      'Keep heavy metal assemblies, machined brackets, and painted trim separated across 50+ vendor-to-line trips.',
    metaTitle: 'PP Packaging for Automotive & Auto Parts | Polyveda',
    metaDescription:
      'Heavy-duty twin-wall PP crates, CNC-cut trays, and foam-lined bins for automotive assemblies across India. Built for 50+ vendor trips.',
    overview:
      'Automotive suppliers ship dense castings, gearboxes, and surface-sensitive trim between stamping plants and final assembly lines every day. Single-use cardboard collapses under stacked pallets and holds ambient dampness against bare steel.',
    body1:
      'Engine mounts, gearboxes, and precision brackets are heavy and awkwardly shaped. Cardboard cartons crush under pallet stacks and soak up moisture that puts bare metal at risk of rust.',
    body2:
      'Our heavy-duty PP crates stack safely without sagging. Paired with CNC-cut dividers and foam inserts, they keep every machined part separated and scratch-free.',
    problemsSolved: [
      'Prevents rust spots caused by damp cardboard holding moisture against bare steel parts',
      'Stops painted bumpers, lenses, and fascia panels from rubbing together in transit',
      'Accepts drop-front doors and stackable steel or rigid plastic corner channels up to 500kg',
      'Eliminates cardboard dust near bearings, fuel assemblies, and gearbox housings',
    ],
    stat: '50+ trips',
    statLabel: 'Typical multi-trip service life per container',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417740/polyveda/industries/automotive.jpg',
    imageAlt: 'Automotive spare parts organized inside reusable Polyveda PP corrugated crates and dividers',
    recommendedProducts: ['pp-trunks-crates', 'custom-pp-trays', 'pp-corrugated-boxes'],
    specs: [
      { label: 'Sheet Thickness', value: '5mm to 12mm twin-wall PP' },
      { label: 'Crate Load Rating', value: 'Up to 500kg based on frame' },
      { label: 'Surface Padding', value: 'Custom CNC-cut EVA or EPE foam' },
      { label: 'Batch MOQ', value: '50+ units after trial box sign-off' },
    ],
    faqs: [
      {
        question: 'Can your crates replace wooden bins for heavy Tier-1 vendor shipments?',
        answer:
          'Yes. Reinforced twin-wall PP trunks with steel or rigid plastic corner bracing handle up to 500kg per container while avoiding timber splinters, nails, and excess dead weight.',
      },
      {
        question: 'How do you protect machined aluminum or painted auto parts from scratches?',
        answer:
          'We rout custom slot pockets into twin-wall polypropylene dividers and line contact edges with closed-cell EVA or EPE foam so individual parts never touch during road transport.',
      },
      {
        question: 'Can we order a single trial crate to test on our plant forklift and racks?',
        answer:
          'Yes. Before running a production batch of 50+ units, you can request a custom trial box built to your exact pallet footprint and part weight.',
      },
    ],
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce & Retail',
    shortTitle: 'E-Commerce & Fulfillment',
    heroHeadline: 'Foldable PP Totes for E-Commerce & Fulfillment Centers',
    subheadline:
      'Speed up picking, keep fulfillment shelves clear of paper dust, and fold empty totes flat for hub transfers.',
    metaTitle: 'Foldable PP Totes for E-Commerce Warehouses | Polyveda',
    metaDescription:
      'Stackable and fold-flat PP corrugated totes for e-commerce fulfillment, hub sorting, and store replenishment. Save up to 75% return space.',
    overview:
      'High-volume fulfillment hubs handle thousands of daily SKU movements between mother warehouses and dark stores. Paper cartons tear around taped handles and leave loose dust on racks and scanner lenses.',
    body1:
      'Cardboard storage bins sag quickly on busy packing belts and leave paper dust across shelves. Every wasted square foot of return space adds hidden freight cost.',
    body2:
      'Our fold-flat PP totes collapse quickly after unloading to save up to 75% of storage space and glide cleanly across warehouse rollers and racking.',
    problemsSolved: [
      'Collapses flat in seconds so empty hub backhauls fit in one fourth of the trailer space',
      'Glides smoothly on powered roller conveyors with heat-sealed flat bases',
      'Takes screen-printed barcodes, RFID sleeves, and color-coded sorting bands cleanly',
      'Withstands monsoon cross-docking without bottom flaps giving way under stock weight',
    ],
    stat: 'Up to 75%',
    statLabel: 'Space saved when empty containers fold flat',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417742/polyveda/industries/ecommerce.jpg',
    imageAlt: 'Warehouse order picking totes and reusable Polyveda PP boxes arranged on distribution shelving',
    recommendedProducts: ['pp-corrugated-boxes', 'signage-retail-displays', 'pp-trunks-crates'],
    specs: [
      { label: 'Sheet Thickness', value: '4mm to 8mm extruded PP' },
      { label: 'Collapsed Space Savings', value: 'Up to 75% volume reduction' },
      { label: 'Identification', value: 'Screen print, label holders, barcodes' },
      { label: 'Batch MOQ', value: '50+ totes per footprint size' },
    ],
    faqs: [
      {
        question: 'Do fold-flat PP totes work on powered conveyor rollers?',
        answer:
          'Yes. Heat-sealed twin-wall bases stay flat without bowed cardboard flaps, tracking smoothly across belt conveyors, diverters, and gravity flow racks.',
      },
      {
        question: 'Can we color-code zones or print store codes directly on the boxes?',
        answer:
          'Yes. Sheets are produced in standard blue, black, white, grey, yellow, or custom brand colors with durable UV or screen printing for bin numbers and barcodes.',
      },
    ],
  },
  {
    slug: 'electronics',
    name: 'Electronics & Semiconductor',
    shortTitle: 'Electronics Assembly',
    heroHeadline: 'Static-Safe PP Trays & Totes for Electronics Lines',
    subheadline:
      'Protect circuit boards, sensors, and cable harnesses with carbon-blended static-safe polypropylene.',
    metaTitle: 'Static-Safe PP Trays for Electronics | Polyveda',
    metaDescription:
      'CNC-cut static-safe twin-wall PP trays and totes in 10^4 to 10^8 ohms resistance. Zero paper dust for circuit boards and electronics assembly.',
    overview:
      'Printed circuit boards, SMT feeders, and automotive electronics demand dust-free storage with steady static discharge. Standard plastic bins build up thousands of volts during sliding, while corrugated cardboard sheds fine paper fibers across workbenches.',
    body1:
      'Cardboard boxes shed loose paper fibers that foul assembly benches, while standard plastic trays can build static charges that harm circuit boards and sensors.',
    body2:
      'Our carbon-blended static-safe PP bins and slotted trays drain static charge smoothly. Heat-sealed borders keep open flutes closed so zero paper dust reaches your components.',
    problemsSolved: [
      'Maintains 10^4 to 10^8 ohms surface resistance across trays, grid dividers, and lids',
      'Eliminates loose cellulose fibers from reaching optical sensors and solder joints',
      'Heat-sealed open flute edges stop moisture and shop dust from trapping inside wall cavities',
      'Custom CNC-routed slots hold odd-shaped boards upright for automated or manual picking',
    ],
    stat: '10^4 to 10^8 ohms',
    statLabel: 'Tested surface resistance range for static-safe sheets',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417756/polyveda/products/pp-trays.jpg',
    imageAlt: 'Black carbon-loaded static-safe PP slotted tray holding circuit board assemblies cleanly',
    recommendedProducts: ['custom-pp-trays', 'pp-corrugated-boxes'],
    specs: [
      { label: 'Surface Resistance', value: '10^4 to 10^8 ohms (conductive PP)' },
      { label: 'Divider Precision', value: 'CNC routed & die-cut interlocking grids' },
      { label: 'Edge Sealing', value: 'Thermal heat-sealed closed flute edges' },
      { label: 'Batch MOQ', value: '50+ trays or totes per size' },
    ],
    faqs: [
      {
        question: 'Does the static-safe property wear off when electronics trays are washed?',
        answer:
          'No. Carbon is blended directly into the polypropylene resin during sheet extrusion rather than sprayed on top, so surface resistance stays steady through wiping and repeated handling.',
      },
      {
        question: 'How fast can we adjust slot widths when a board revision changes?',
        answer:
          'Because Polyveda cuts slotted grids with flat-bed CNC routers and replaceable die plates, pocket widths can be adjusted without expensive injection mold tooling.',
      },
    ],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Pharma',
    shortTitle: 'Healthcare & Cold Chain',
    heroHeadline: 'Washable PP Packaging for Cold Storage & Medical Supply',
    subheadline:
      'Moisture-proof polypropylene boxes that stay tough from -20°C chill rooms to warm wash stations.',
    metaTitle: 'Washable Cold-Storage PP Boxes for Pharma | Polyveda',
    metaDescription:
      'Waterproof twin-wall PP boxes and custom divider trays built for -20°C to +80°C healthcare, diagnostic kit, and cold-room distribution.',
    overview:
      'Chilled supply lanes and hospital distribution rooms expose boxes to condensation, ice packs, and routine surface wiping. Paper cartons absorb moisture fast and lose stacking rigidity, while brittle rigid plastics crack under impact in cold rooms.',
    body1:
      'Rigid brittle plastics split in deep freezers, while paperboard absorbs condensation moisture and softens inside cold trucks.',
    body2:
      'Polyveda polypropylene stays tough from -20°C to +80°C. Containers tolerate damp cold storage and routine washdowns without flaking, peeling, or warping.',
    problemsSolved: [
      'Keeps stacking strength steady inside chilled vans and humid loading docks',
      'Wipes clean easily between deliveries without soaking up spilled liquids or sanitizers',
      'Custom partitioned grids keep vials, diagnostic kits, and bottles upright in transit',
      'Sheds zero paper lint on clean worktops and pharmacy storage shelves',
    ],
    stat: '-20°C to +80°C',
    statLabel: 'Working temperature range across cold and wash zones',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417744/polyveda/industries/healthcare.jpg',
    imageAlt: 'Clean waterproof twin-wall PP corrugated containers stacked inside a chilled distribution facility',
    recommendedProducts: ['pp-corrugated-boxes', 'custom-pp-trays'],
    specs: [
      { label: 'Temperature Range', value: '-20°C to +80°C operating stability' },
      { label: 'Moisture Absorption', value: 'Non-absorbent closed polymer skin' },
      { label: 'Internal Partitions', value: 'Washable PP cell dividers & lids' },
      { label: 'Batch MOQ', value: '50+ units after trial box check' },
    ],
    faqs: [
      {
        question: 'Can these boxes be wiped with alcohol or mild floor disinfectants?',
        answer:
          'Yes. Polypropylene naturally resists water, mild acids, alkalis, and common wipe-down cleaners without softening or peeling.',
      },
      {
        question: 'Do boxes crack if dropped inside a cold storage truck?',
        answer:
          'No. Copolymer polypropylene maintains impact resistance down to -20°C, unlike rigid general-purpose plastics that turn brittle in freezers.',
      },
    ],
  },
  {
    slug: 'construction',
    name: 'Construction',
    shortTitle: 'Construction & Fit-Outs',
    heroHeadline: 'Fluted PP Floor Protection Sheets for Construction Fit-Outs',
    subheadline:
      'Shield finished marble, granite, tile, and wood flooring from scaffolding, ladders, paint, and site traffic.',
    metaTitle: 'PP Floor Protection Sheets for Construction | Polyveda',
    metaDescription:
      'Waterproof, impact-cushioning twin-wall PP floor protection sheets for marble, tile, and hardwood during interior fit-outs across India.',
    overview:
      'Interior contractors and developers lose lakhs re-polishing scratched stone and replacing chipped tiles just weeks before handover. Thin polythene film punctures immediately, and kraft paper turns to pulp when wet plaster or paint spills.',
    body1:
      'Scaffolding feet, ladder legs, paint tins, and dropped hand tools scratch brand-new stone and wood flooring weeks before project handover.',
    body2:
      'Our fluted PP floor protection sheets absorb knocks, block wet paint and grout spills, and trim easily with a utility knife so teams reuse them across multiple sites.',
    problemsSolved: [
      'Cushions dropped hammers, spanners, and wheelbarrows across soft marble and Italian tile',
      'Blocks spilled wet primer, adhesive, and mortar from staining porous stone grout',
      'Lies flat right off the pallet without curling corners that trip site crews',
      'Lifts cleanly at handover and moves directly to the next project site',
    ],
    stat: '0 marks',
    statLabel: 'Non-staining protection tested on marble, tile, and hardwood',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417746/polyveda/industries/construction.jpg',
    imageAlt: 'Fluted Polyveda PP floor protection sheets guarding marble flooring during an active interior fit-out',
    recommendedProducts: ['floor-protection-sheets', 'signage-retail-displays'],
    specs: [
      { label: 'Standard Sheet Size', value: '2440mm x 1220mm (8ft x 4ft)' },
      { label: 'Sheet Thickness', value: '2mm to 5mm fluted PP' },
      { label: 'Cutting Tool', value: 'Standard utility knife on site' },
      { label: 'Batch MOQ', value: '50+ sheets per project order' },
    ],
    faqs: [
      {
        question: 'How thick should floor protection sheets be for heavy scaffolding or scissor lifts?',
        answer:
          'Light painting and foot traffic work well with 2mm to 3mm sheets, while heavy rolling carts, ladders, and scaffolding loads perform best with 4mm to 5mm high-GSM sheets.',
      },
      {
        question: 'Do printed inks or sheet pigments bleed onto white marble if water gets underneath?',
        answer:
          'No. Virgin and stabilized polypropylene pigments stay locked inside the polymer, leaving marble, granite, and light oak unstained when sheets are lifted.',
      },
    ],
  },
  {
    slug: 'logistics',
    name: 'Business Logistics',
    shortTitle: 'Closed-Loop Logistics',
    heroHeadline: 'Reusable PP Packaging Fleets for Repeat Logistics Routes',
    subheadline:
      'Replace ongoing weekly carton purchases with fold-flat PP boxes that cut total packaging spend by up to 84%.',
    metaTitle: 'Reusable PP Crates for Factory Logistics | Polyveda',
    metaDescription:
      'Cut packaging spend by up to 84% across repeat hub-and-spoke logistics lanes with collapsible twin-wall PP boxes and crates from Polyveda.',
    overview:
      'Repeat factory-to-hub routes burn cash every single month on disposable cartons, strapping, tape, and scrap baling labor. A reusable polypropylene container pays back its unit cost within its first few closed loops.',
    body1:
      'The real drain is buying new disposable cardboard every single week and baling torn cartons at the dock.',
    body2:
      'Switching repeat hub-and-spoke routes to foldable PP crates reduces packaging spend by up to 84% over 50 trips and supports printed barcodes for clean box tracking.',
    problemsSolved: [
      'Cuts ongoing carton spend by up to 84% over 50+ closed-loop trips',
      'Folds flat on empty return runs so 4x more containers travel in every backhaul truck',
      'Stops taped cardboard lids from popping open in rainy open-body truck transfers',
      'Removes scrap cardboard baling, bin storage, and daily box erection labor',
    ],
    stat: 'Up to 84%',
    statLabel: 'Cost savings modeled across 50 factory trips',
    image: 'https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417758/polyveda/products/pp-trunks.jpg',
    imageAlt: 'Heavy-duty reusable Polyveda PP crates loaded neatly for multi-trip warehouse transport',
    recommendedProducts: ['pp-corrugated-boxes', 'pp-trunks-crates', 'custom-pp-trays'],
    specs: [
      { label: 'Service Horizon', value: '50+ documented closed-loop trips' },
      { label: 'Return Space Ratio', value: '4:1 folded empty footprint' },
      { label: 'Route Tracking', value: 'Printed IDs, barcodes & color lids' },
      { label: 'Batch MOQ', value: '50+ units per box size' },
    ],
    faqs: [
      {
        question: 'How many trips does it take for a PP box to pay back compared to cardboard?',
        answer:
          'Most repeat factory routes reach break-even between 4 and 8 round trips once tape, wet-damage losses, and carton disposal are counted, with the remaining 40+ trips running at near-zero container cost.',
      },
      {
        question: 'Can Polyveda match our current cardboard dimensions so racks stay unchanged?',
        answer:
          'Yes. Every production batch can be custom die-cut and heat-welded to match your existing pallet base, shelf height, or carton inner dimensions.',
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustrySector | undefined {
  return industriesData.find((sector) => sector.slug === slug);
}
