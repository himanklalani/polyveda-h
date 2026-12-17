export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  buyingSpecs: { label: string; value: string }[];
  features: string[];
  faqs: ProductFaq[];
  relatedProducts: string[];
  industries: string[];
  metaTitle: string;
  metaDescription: string;
}

export const productsData: Product[] = [
  {
    id: 'pp-corrugated-boxes',
    slug: 'pp-corrugated-boxes',
    name: 'PP Corrugated Boxes',
    category: 'Reusable Boxes',
    tagline: 'Built to last 50+ factory trips without tearing or soaking.',
    description:
      'Custom-sized twin-wall polypropylene boxes that block water, grease, and rough handling while folding flat for empty return runs.',
    longDescription:
      'Polyveda PP Corrugated Boxes replace fragile paper cartons on repeat factory and warehouse routes. Unlike cardboard, twin-wall polypropylene keeps out rain, spilled oil, and washdown water, and it does not shed paper dust onto packed goods. Heat-sealed edges and optional divider inserts let each box complete 50+ trips and save up to 84% in packaging spend over single-use cartons.',
    image:
      'https://res.cloudinary.com/kouanazg/image/upload/f_auto,q_auto/v1782977439/Polypropylene_corrugated_boxes_yrxmtc.jpg',
    imageAlt: 'Blue twin-wall PP corrugated reusable boxes stacked for factory shuttle delivery',
    metaTitle: 'PP Corrugated Boxes | Reusable Boxes India | Polyveda',
    metaDescription:
      'Waterproof twin-wall PP corrugated boxes built for 50+ factory trips, custom dimensions, fold-flat empty returns, and 50+ unit batch runs across India.',
    specs: [
      { label: 'Sheet Thickness', value: '2mm to 20mm twin-wall PP' },
      { label: 'Service Life', value: '50+ factory trips' },
      { label: 'Water & Washdown', value: '100% waterproof and wipeable' },
      { label: 'End of Life', value: '100% recyclable polypropylene' },
    ],
    buyingSpecs: [
      { label: 'Production MOQ', value: '50+ boxes per footprint size' },
      { label: 'Trial Orders', value: 'Request a custom trial box built to your dimensions' },
      { label: 'Sizing & Colors', value: 'Custom outer dims in blue, black, grey, white, or yellow' },
      { label: 'Branding & IDs', value: 'Screen print, UV print, barcode windows, document pouches' },
    ],
    features: [
      'Folds flat after unloading to save up to 75% of return truck space',
      'Custom printing for company logos, barcodes, and route labels',
      'Heat-sealed and welded seams with no loose staples inside',
      'Optional static-safe sheet grades for sensitive electronics',
    ],
    faqs: [
      {
        question: 'Can Polyveda match the exact size of our current 5-ply cardboard cartons?',
        answer:
          'Yes. We die-cut and heat-seal PP corrugated boxes to your current length, width, and height so pallet patterns and storage racks stay unchanged.',
      },
      {
        question: 'What is the minimum order quantity for PP corrugated boxes?',
        answer:
          'Production runs begin at 50+ boxes per size. Before placing a production run, you can request a custom trial box to test fit and stacking on your floor.',
      },
      {
        question: 'How do boxes fold flat for empty backhaul trucks?',
        answer:
          'Creased twin-wall hinge lines and removable bottom pads let workers collapse empty boxes flat after unloading, reducing return space by up to 75%.',
      },
    ],
    relatedProducts: ['custom-pp-trays', 'pp-trunks-crates'],
    industries: ['ecommerce', 'healthcare', 'logistics'],
  },
  {
    id: 'custom-pp-trays',
    slug: 'custom-pp-trays',
    name: 'Custom PP Trays',
    category: 'Custom Trays',
    tagline: 'Every part stays separated and scratch-free.',
    description:
      'CNC-cut twin-wall polypropylene trays with shaped slots that hold parts steady on conveyors and pallets. Available in static-safe grades.',
    longDescription:
      'Polyveda Custom PP Trays hold high-value or fragile components in individual pockets so parts never knock or rub against each other in transit. We cut exact slot shapes using CNC routers and add soft foam backing where painted or polished surfaces need extra cushion. Trays stack neatly on standard pallets and work smoothly with automated packing lines.',
    image:
      'https://res.cloudinary.com/kouanazg/image/upload/f_auto,q_auto/v1782977438/Polypropylene_corrugated_trays_xmchgg.jpg',
    imageAlt: 'Custom CNC-cut black twin-wall PP tray with individual pockets for factory components',
    metaTitle: 'Custom PP Trays | Static-Safe Part Trays | Polyveda',
    metaDescription:
      'Custom CNC-cut twin-wall PP trays for auto parts, electronics, and medical kits. Stackable, dust-free, and available in static-safe grades.',
    specs: [
      { label: 'Cutting Method', value: 'Precision CNC routing and die-cutting' },
      { label: 'Static Protection', value: 'Standard or static-safe (10^4 to 10^8 ohms)' },
      { label: 'Handling', value: 'Stackable frames with cut hand grips' },
      { label: 'Line Fit', value: 'Sized for pallets and robotic pickers' },
    ],
    buyingSpecs: [
      { label: 'Production MOQ', value: '50+ trays per slot layout' },
      { label: 'Trial Samples', value: 'Request a custom trial tray from your CAD file or physical part' },
      { label: 'Pocket Padding', value: 'Plain PP flutes, closed edges, or soft EVA foam lamination' },
      { label: 'Material Grades', value: 'Standard copolymer PP or carbon-loaded static-safe black' },
    ],
    features: [
      'Snug part pockets stop sliding, rattling, and surface scuffs',
      'Optional static-safe sheets protect circuit boards from static charge',
      'Zero paper fiber shedding during storage and line transfer',
      'Color-coded tray trims make floor sorting quick and clear',
    ],
    faqs: [
      {
        question: 'Do we need expensive injection molds to make custom pocket trays?',
        answer:
          'No. Flat-bed CNC routing and steel-rule die-cutting allow custom pocket sizes without injection tooling, making batches of 50+ trays cost-effective.',
      },
      {
        question: 'What information do you need to quote a custom part tray?',
        answer:
          'Share part outer dimensions, component weight, whether static-safe black PP is required, and how many parts should sit per tray layer.',
      },
      {
        question: 'Can sealed edges prevent dust from getting inside tray walls?',
        answer:
          'Yes. Exposed twin-wall flute ends can be thermally sealed or banded with solid PP edge strips for clean assembly benches.',
      },
    ],
    relatedProducts: ['pp-corrugated-boxes', 'pp-trunks-crates'],
    industries: ['electronics', 'healthcare', 'automotive'],
  },
  {
    id: 'pp-trunks-crates',
    slug: 'pp-trunks-crates',
    name: 'PP Trunks & Crates',
    category: 'Heavy-Duty Crates',
    tagline: 'Light to lift, strong enough for heavy auto parts.',
    description:
      'Foldable heavy-duty crates reinforced at the corners with lids, latches, and custom foam padding for bulky parts.',
    longDescription:
      'For heavy castings, painted panels, and bulk hardware, Polyveda PP Trunks and Crates give you rugged protection without the dead weight or splinters of timber boxes. Rigid plastic or metal edge channels brace the walls for tall pallet stacking, while front drop doors let line workers reach parts without unstacking crates.',
    image:
      'https://res.cloudinary.com/kouanazg/image/upload/f_auto,q_auto/v1782977438/Corrugated_polypropylene_trunks___2K_202607011117_mwdigt.jpg',
    imageAlt: 'Heavy-duty reinforced Polyveda PP trunk crate built for bulky automotive and industrial parts',
    metaTitle: 'PP Trunks & Crates | Heavy-Duty Reusable Crates | Polyveda',
    metaDescription:
      'Foldable heavy-duty PP crates and trunks rated up to 500kg. Built with reinforced corners, drop doors, and custom foam inserts for plant loops.',
    specs: [
      { label: 'Load Capacity', value: 'Up to 500kg based on crate build' },
      { label: 'Frame Bracing', value: 'Aluminum or rigid plastic corner channels' },
      { label: 'Inside Padding', value: 'Custom-cut EVA or EPE foam inserts' },
      { label: 'Lids & Latches', value: 'Attached lids, hook straps, or snap locks' },
    ],
    buyingSpecs: [
      { label: 'Production MOQ', value: '50+ trunks or crates per build' },
      { label: 'Trial Unit', value: 'Request a custom trial box scaled to your heavy assembly' },
      { label: 'Access Options', value: 'Drop-front loading doors, fork pockets, and pallet lock rims' },
      { label: 'Reinforcement', value: '8mm to 20mm twin-wall walls with bolted edge frames' },
    ],
    features: [
      'Optional drop doors allow easy part picking right beside the line',
      'Reinforced corners stack safely through rough road transport',
      'Rainproof walls allow temporary yard storage without warping',
      'Collapses flat to save up to 75% of space on empty return trucks',
    ],
    faqs: [
      {
        question: 'How heavy can parts be inside a PP trunk compared to a wooden crate?',
        answer:
          'Heavy-wall PP trunks with steel or aluminum corner framing handle up to 500kg payloads while weighing less than wooden boxes and leaving zero splinters.',
      },
      {
        question: 'Can workers unload bottom layers without unstacking upper crates?',
        answer:
          'Yes. Hinged drop-front access doors let line operators pick heavy hardware directly from stacked containers.',
      },
      {
        question: 'Are spare latches, straps, and foam dividers replaceable?',
        answer:
          'Yes. Velcro straps, corner clasps, and drop-in foam dunnage pads can be replaced individually so the outer twin-wall sleeve stays in service longer.',
      },
    ],
    relatedProducts: ['pp-corrugated-boxes', 'floor-protection-sheets'],
    industries: ['automotive', 'logistics', 'ecommerce'],
  },
  {
    id: 'floor-protection-sheets',
    slug: 'floor-protection-sheets',
    name: 'Floor Protection Sheets',
    category: 'Site Protection',
    tagline: 'Keep marble, tile, and wood floors safe during fit-outs.',
    description:
      'Tough fluted PP sheets that guard finished floors against falling tools, ladder legs, paint spills, and site foot traffic.',
    longDescription:
      'Polyveda Floor Protection Sheets stop costly rework during building fit-outs and renovations. Unlike thin polythene films or craft paper that tear on the first day, fluted PP sheets cushion dropped tools, block wet paint and grout spills, and let teams roll handcarts straight across delicate stone, tile, and hardwood floors.',
    image:
      'https://res.cloudinary.com/kouanazg/image/upload/f_auto,q_auto/v1782977438/Floor_Protection_Sheets_renovation_2K_202607011126_i7q3dz.jpg',
    imageAlt: 'Fluted Polyveda PP floor protection sheets laid flat over polished marble during renovation work',
    metaTitle: 'PP Floor Protection Sheets | Surface Guard India | Polyveda',
    metaDescription:
      'Impact-resistant, waterproof corrugated PP floor protection sheets in 2mm to 5mm grades guarding marble, granite, tile, and wood during fit-outs.',
    specs: [
      { label: 'Standard Sheet Size', value: '2440mm x 1220mm (8ft x 4ft)' },
      { label: 'Thickness Options', value: '2mm to 5mm' },
      { label: 'Surface Safety', value: 'Waterproof, non-staining, easy to tape' },
      { label: 'Temperature Range', value: '-20°C to +80°C' },
    ],
    buyingSpecs: [
      { label: 'Production MOQ', value: '50+ sheets (pallet-packed flat)' },
      { label: 'Trial Pack', value: 'Request a custom sample sheet kit to test on site surfaces' },
      { label: 'Sheet GSM & Weights', value: 'Light 2mm to heavy-impact 5mm grades' },
      { label: 'Custom Cutting', value: 'Standard 8ft x 4ft sheets, custom widths, or printed site logos' },
    ],
    features: [
      'Lies flat right out of the bundle and trims cleanly with a utility knife',
      'Stops paint, oil, plaster, and wet mortar from seeping onto floors',
      'Wipes clean and moves from one project site to the next',
      'Can be printed with contractor logos or safety markings',
    ],
    faqs: [
      {
        question: 'Which thickness should we pick for marble floors under scaffolding?',
        answer:
          'Use 2mm or 3mm sheets for painting and light foot traffic, and step up to 4mm or 5mm high-density sheets under scissor lifts, wheelbarrows, and scaffolding legs.',
      },
      {
        question: 'Can contractors reuse floor sheets across more than one project?',
        answer:
          'Yes. After lifting floor tape at handover, crews sweep or hose the sheets clean, stack them flat on a pallet, and lay them on the next job site.',
      },
      {
        question: 'Will moisture trapped around joints stain light marble or wood?',
        answer:
          'No. The non-absorbent PP surface resists color bleeding, and taping seams together keeps water and plaster slurry from slipping between adjacent boards.',
      },
    ],
    relatedProducts: ['pp-corrugated-boxes', 'signage-retail-displays'],
    industries: ['construction'],
  },
  {
    id: 'signage-retail-displays',
    slug: 'signage-retail-displays',
    name: 'Signage & Retail Displays',
    category: 'Signage & Displays',
    tagline: 'Bright printed boards and store stands that brave the weather.',
    description:
      'Smooth, sun-resistant corrugated PP sheets for outdoor boards, shop stands, and lightweight exhibition backdrops.',
    longDescription:
      'Polyveda prints crisp brand artwork directly onto specially primed twin-wall PP boards for indoor aisles and outdoor yards. The sheets stay flat in monsoon rain and strong sunlight without peeling like pasted paper boards, and interlocking die-cut display stands assemble in minutes without tools.',
    image:
      'https://res.cloudinary.com/kouanazg/image/upload/f_auto,q_auto/v1784031745/Signage_or_displays_corrugated_s__202607141751_fdgqus.jpg',
    imageAlt: 'Printed twin-wall Polyveda PP retail display stand and waterproof outdoor promotional signage board',
    metaTitle: 'PP Corrugated Signage & Retail Displays | Polyveda',
    metaDescription:
      'Waterproof, UV-resistant corrugated PP signage boards, retail point-of-sale stands, and flat-packed exhibition displays printed by Polyveda.',
    specs: [
      { label: 'Printing Options', value: 'UV digital or high-coverage screen print' },
      { label: 'Surface Prep', value: 'Primed smooth skin for lasting ink hold' },
      { label: 'Outdoor Use', value: 'Waterproof and UV-stabilized' },
      { label: 'Setup', value: 'Flat-packed tab-and-slot stands' },
    ],
    buyingSpecs: [
      { label: 'Production MOQ', value: '50+ printed boards or display stands' },
      { label: 'Print Sampling', value: 'Request a printed structural trial unit before batch rollout' },
      { label: 'Shipping Format', value: 'Ships flat in stacked bundles for low store distribution freight' },
      { label: 'Die-Cut Finishes', value: 'Slot tabs, shelf headers, grommet holes, and kiss-cut creases' },
    ],
    features: [
      'Featherweight sheets cut freight bills across regional store rollouts',
      'Resists rain, sun fading, and floor mopping in retail aisles',
      'Custom die-cut shapes for shelf talkers, bins, and counter stands',
      'Cleanly recyclable once the promotional campaign wraps up',
    ],
    faqs: [
      {
        question: 'Does ink scratch off during flat shipping to retail stores?',
        answer:
          'We corona-treat every twin-wall surface before printing so UV and screen inks bond into the outer polypropylene skin rather than sitting loosely on top.',
      },
      {
        question: 'How long do outdoor site boards stay flat in sun and rain?',
        answer:
          'UV-stabilized polypropylene signage stays rigid and weatherproof through monsoon rain and sun exposure without delaminating like laminated cardboard boards.',
      },
      {
        question: 'Can display stands be assembled in stores without screws or glue?',
        answer:
          'Yes. Die-cut tab-and-slot stands fold and lock cleanly in under two minutes with zero hardware or tools.',
      },
    ],
    relatedProducts: ['floor-protection-sheets', 'pp-corrugated-boxes'],
    industries: ['ecommerce', 'logistics'],
  },
];
