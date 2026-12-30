// Where each product is used. Uses come from the NYTEX, HAO, TIE, Racking and Synwood catalogues and the PNP diary 2019.
// Tiles: [caption, image, wide on desktop?, detail line, object position]. Photos are the ones already used on the product pages.
const T = '/assets/trading';
const M = '/assets/manufacturing';

export const applicationSections = [
  {
    id: 'app-luggage', title: ['Luggage &', 'Outdoor'],
    text: 'Nylon and polyester coated fabrics from 58 x 58 to 1800 x 1800 denier, with PVC, rubber, PU, breathable and water-resistant coatings.',
    tiles: [
      ['Luggage', `${T}/fabric-hero.webp`, true],
      ['Backpacks', `${T}/fabric-backpack.webp`],
      ['Raincoats & Windcheaters', `${T}/fabric-raincoat.webp`],
      ['Tents', `${T}/apps/tent.webp`],
      ['Umbrellas', `${T}/apps/umbrellas.webp`],
    ],
    products: [['Coated Fabric', 'PNP', '/trading/pnp/coated-fabric'], ['Webbings', 'PNP', '/trading/pnp/webbings']],
  },
  {
    id: 'app-apparel', title: ['Apparel &', 'Medical'],
    text: 'NYTEX nylon yarn is skin friendly, light, stretchable and easily dyeable. PNP label tapes finish the garment.',
    tiles: [
      ['Active Wear', `${M}/use-active.webp`, true, 'T-Shirts, Leggings, Yoga Wear, Athleisure'],
      ['Ethnic Wear', `${M}/use-ethnic.webp`, false, 'Sarees, Kurtis, Dupattas'],
      ['Inner Wear', `${M}/app-inner.webp`, false, 'Lingerie, Narrow Tapes'],
      ['Medical Use', `${M}/app-medical.webp`, false, 'Body Shapers, Bandages, Support Bands'],
      ['Garment Labels', `${T}/label-tags.webp`, false, 'Labels, Frills, Badges'],
    ],
    lists: [['Also used for', ['Socks', 'Gloves', 'Stockings', 'Swimming Suits', 'Wind Breakers', 'Dress Material']]],
    products: [['Nylon Filament Yarn', 'NYTEX', '/manufacturing/nytex-products'], ['Label Tapes', 'PNP', '/trading/pnp/label-tapes']],
  },
  {
    id: 'app-belts', title: ['Belts &', 'Straps'],
    text: 'Webbings made from high tenacity yarn, in different sizes, weaving patterns and colours, with your logo or message printed or stitched.',
    tiles: [
      ['Seat Belts', `${T}/apps/seat-belt.webp`],
      ['Shoe Wear Belts', `${T}/apps/shoe-belts.webp`, true],
      ['Backpacks, Rucksacks & Luggage Belts', `${T}/webbing-bag.webp`, true],
      ['Helmet Belts', `${T}/webbing-helmet.webp`],
    ],
    products: [['Webbings', 'PNP', '/trading/pnp/webbings']],
  },
  {
    id: 'app-roofing', title: ['Roofing &', 'Sheds'],
    text: 'TIE self drilling screws hold the roof down. HAO turbo ventilators clear hot air from the shed, with no operating cost.',
    tiles: [
      ['Factory & Warehouse Ventilation', `${T}/hao-install.webp`],
      ['Metal Roofing Sheets', `${T}/tie-roof.webp`, true, null, 'object-top'],
    ],
    lists: [
      ['TIE screws fix', ['Metal Wall Cladding', 'Fibre Cement Boards', 'Calcium Silicate Boards', 'Polycarbonate Sheets', 'PVC & Fiberglass Sheets', 'Gypsum False Ceilings', 'M.S. & Aluminium Framing']],
      ['HAO ventilates', ['Factories', 'Workshops', 'Warehouses', 'Automobile Industry', 'Power Generation Houses', 'Boiler Houses', 'Pharmaceutical Industry', 'Chemical Plants', 'Pickling Plants']],
    ],
    products: [['Roofing Screws', 'TIE', '/trading/tie'], ['Air Ventilators', 'HAO', '/trading/hao']],
  },
  {
    id: 'app-warehousing', title: ['Warehouse', 'Storage'],
    text: 'Pallet racking that makes warehouse space effective and efficient, tailor made to suit every requirement.',
    tiles: [
      ['Heavy Articles on Pallets', `${T}/rack-hero.webp`, true],
      ['High Stacking in Limited Space', `${T}/rack-floor.webp`],
      ['Mixed Stock', `${T}/rack-stock.webp`],
      ['Narrow or Wide Aisles', `${T}/rack-aisle.webp`, true],
    ],
    products: [['Warehouse Racking', 'PNP', '/trading/pnp/warehouse-racking']],
  },
  {
    id: 'app-interiors', title: ['Interiors &', 'Furniture'],
    text: 'Synwood and Haowood look like wood, and are waterproof and termite proof. PNP office furniture completes the space.',
    tiles: [
      ['Wardrobes & Cabinets', `${T}/synwood-interior.webp`, true, null, 'object-top'],
      ['Wall & Ceiling Panels', `${T}/haowood-room.webp`],
      ['Doors', `${T}/synwood/foam-sheets-5.webp`],
      ['Home Furniture', `${T}/synwood/foam-sheets-4.webp`],
      ['Office Furniture', `${T}/pnp-oa-office.webp`],
    ],
    lists: [['Also used for', ['Modular Kitchens', 'Office Partitions', 'Washroom Partitions', 'False Ceilings', 'Exhibition Stands', 'Displays', 'Signage']]],
    products: [['Synthetic Wood', 'Synwood', '/trading/synwood'], ['Wall & Ceiling Panels', 'Haowood', '/trading/haowood'], ['Office Furniture', 'PNP', '/trading/pnp/office-furniture']],
  },
  {
    id: 'app-exteriors', title: ['Exteriors &', 'Landscaping'],
    text: 'Synwood cladding, decking and construction bars give the look of wood outdoors, without the maintenance.',
    tiles: [
      ['Pool Decking', `${T}/synwood-deck.webp`],
      ['Garden Decking', `${T}/synwood/decking-4.webp`],
      ['Fencing', `${T}/synwood/cladding-5.webp`],
    ],
    lists: [['Also used for', ['Exterior Walls', 'Boundary Walls', 'Entrance Gates', 'Pergolas', 'Benches', 'Window & Door Frames']]],
    products: [['Cladding, Decking & Bars', 'Synwood', '/trading/synwood']],
  },
  {
    id: 'app-lighting', title: ['Jaquar', 'Lighting'],
    text: 'Jaquar Lighting and switches, distributed by PNP Polytex across Mumbai, from Bandra to Virar.',
    contain: true,
    tiles: [
      ['Indoor', `${T}/jaquar/hanging-light-1.webp`],
      ['Outdoor', `${T}/jaquar/outdoor-surface-light-1.webp`],
      ['Industrial', `${T}/jaquar/industrial-light-1.webp`],
    ],
    products: [['Lighting & Switches', 'Jaquar', '/trading/jaquar']],
  },
];
