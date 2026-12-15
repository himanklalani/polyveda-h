export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  specs: { label: string; value: string }[];
  features: string[];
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
    metaTitle: 'PP Corrugated Boxes | Reusable Boxes India | Polyveda',
    metaDescription:
      'Waterproof twin-wall PP corrugated boxes built for 50+ trips, custom sizes, and fold-flat return shipping from Polyveda.',
    specs: [
      { label: 'Sheet Thickness', value: '2mm to 20mm twin-wall PP' },
      { label: 'Service Life', value: '50+ factory trips' },
      { label: 'Water & Washdown', value: '100% waterproof and wipeable' },
      { label: 'End of Life', value: '100% recyclable polypropylene' },
    ],
    features: [
      'Folds flat after unloading to save up to 75% of return truck space',
      'Custom printing for company logos, barcodes, and route labels',
      'Heat-sealed and welded seams with no loose staples inside',
      'Optional static-safe sheet grades for sensitive electronics',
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
    metaTitle: 'Custom PP Trays | Static-Safe Part Trays | Polyveda',
    metaDescription:
      'Custom CNC-cut PP trays for auto parts, electronics, and medical kits. Stackable, dust-free, and available in static-safe grades.',
    specs: [
      { label: 'Cutting Method', value: 'Precision CNC routing and die-cutting' },
      { label: 'Static Protection', value: 'Standard or static-safe (10^4 to 10^8 ohms)' },
      { label: 'Handling', value: 'Stackable frames with cut hand grips' },
      { label: 'Line Fit', value: 'Sized for pallets and robotic pickers' },
    ],
    features: [
      'Snug part pockets stop sliding, rattling, and surface scuffs',
      'Optional static-safe sheets protect circuit boards from static charge',
      'Zero paper fiber shedding during storage and line transfer',
      'Color-coded tray trims make floor sorting quick and clear',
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
    metaTitle: 'PP Trunks & Crates | Heavy-Duty Reusable Crates | Polyveda',
    metaDescription:
      'Foldable heavy-duty PP crates and trunks rated up to 500kg. Reinforced corners, custom foam inserts, and drop doors.',
    specs: [
      { label: 'Load Capacity', value: 'Up to 500kg based on crate build' },
      { label: 'Frame Bracing', value: 'Aluminum or rigid plastic corner channels' },
      { label: 'Inside Padding', value: 'Custom-cut EVA or EPE foam inserts' },
      { label: 'Lids & Latches', value: 'Attached lids, hook straps, or snap locks' },
    ],
    features: [
      'Optional drop doors allow easy part picking right beside the line',
      'Reinforced corners stack safely through rough road transport',
      'Rainproof walls allow temporary yard storage without warping',
      'Collapses flat to save up to 75% of space on empty return trucks',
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
    metaTitle: 'PP Floor Protection Sheets | Surface Guard India | Polyveda',
    metaDescription:
      'Impact-resistant, waterproof corrugated PP floor protection sheets for marble, granite, tile, and wood during construction.',
    specs: [
      { label: 'Standard Sheet Size', value: '2440mm x 1220mm (8ft x 4ft)' },
      { label: 'Thickness Options', value: '2mm to 5mm' },
      { label: 'Surface Safety', value: 'Waterproof, non-staining, easy to tape' },
      { label: 'Temperature Range', value: '-20°C to +80°C' },
    ],
    features: [
      'Lies flat right out of the bundle and trims cleanly with a utility knife',
      'Stops paint, oil, plaster, and wet mortar from seeping onto floors',
      'Wipes clean and moves from one project site to the next',
      'Can be printed with contractor logos or safety markings',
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
    metaTitle: 'PP Corrugated Signage & Retail Displays | Polyveda',
    metaDescription:
      'Waterproof, UV-resistant corrugated PP signage boards, retail point-of-sale stands, and exhibition displays printed by Polyveda.',
    specs: [
      { label: 'Printing Options', value: 'UV digital or high-coverage screen print' },
      { label: 'Surface Prep', value: 'Primed smooth skin for lasting ink hold' },
      { label: 'Outdoor Use', value: 'Waterproof and UV-stabilized' },
      { label: 'Setup', value: 'Flat-packed tab-and-slot stands' },
    ],
    features: [
      'Featherweight sheets cut freight bills across regional store rollouts',
      'Resists rain, sun fading, and floor mopping in retail aisles',
      'Custom die-cut shapes for shelf talkers, bins, and counter stands',
      'Cleanly recyclable once the promotional campaign wraps up',
    ],
    relatedProducts: ['floor-protection-sheets', 'pp-corrugated-boxes'],
    industries: ['ecommerce', 'logistics'],
  },
];
