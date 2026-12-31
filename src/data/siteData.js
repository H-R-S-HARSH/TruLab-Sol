export const siteConfig = {
  companyName: 'TruLab Solutions',
  tagline: 'Precision Laboratory Solutions for Modern Science',
  phone: 'Contact Number - 94307 35502, 78273 31948, L. Line: 0651-460-0212',
  phones: [
    { label: '94307 35502', href: 'tel:+919430735502' },
    { label: '78273 31948', href: 'tel:+917827331948' },
    { label: 'L. Line: 0651-460-0212', href: 'tel:06514600212' },
  ],
  email: 'sales@trulabsolutions.com',
  address: 'Communication Address: H-50, Harmu Housing Colony, Near Kartik Oraon Chowk, Harmu, Ranchi-834002, (Jharkhand)',
  copyright: `© ${new Date().getFullYear()} TruLab Solutions. All rights reserved.`,
};

/** Add partner logos here — drop images in /public/partners/ and reference by filename */
export const partnerLogos = [
  { name: 'Analytik Jena', image: '/partners/analytik-jena.svg' },
  { name: 'Anton Paar', image: '/partners/anton-paar.svg' },
  { name: 'Brand Scientific', image: '/partners/brand-scientific.svg' },
  { name: 'Buchi India', image: '/partners/buchi.svg' },
  { name: 'Corning', image: '/partners/corning.svg' },
  { name: 'CEM Scientific', image: '/partners/cem.svg' },
  { name: 'Horiba India', image: '/partners/horiba.svg' },
  { name: 'Mettler Toledo', image: '/partners/mettler.svg' },
  { name: 'Peak Scientific', image: '/partners/peak.svg' },
  { name: 'Trufrost India', image: '/partners/trufrost.svg' },
];

export const brandNavItems = [
  { name: 'Analytik Jena', slug: 'analytik-jena' },
  { name: 'Anton Paar', slug: 'anton-paar' },
  { name: 'ASV Analytical Pvt. Ltd.', slug: 'asv-analytical' },
  { name: 'Axi Bio (Axiva Scichem Pvt. Ltd.)', slug: 'axi-bio' },
  { name: 'Axiva Scichem Pvt. Ltd.', slug: 'axi-bio' },
  { name: 'Bikai Japan', slug: 'bikai-japan' },
  { name: 'Brand Scientific India Pvt. Ltd.', slug: 'brand-scientific' },
  { name: 'Buchi India Pvt. Ltd.', slug: 'buchi' },
  { name: 'CEM Scientific India Pvt. Ltd.', slug: 'cem' },
  { name: 'Corning Technologies India Pvt. Ltd.', slug: 'corning' },
  { name: 'Covax', slug: null },
  { name: 'Eisco Labglass', slug: 'eisco-labglass' },
  { name: 'Ettor Darvi Pvt. Ltd.', slug: 'ettor-darvi' },
  { name: 'Harrier Enterprises', slug: 'harrier' },
  { name: 'Honeywell', slug: null },
  { name: 'Horiba India Pvt. Ltd.', slug: 'horiba' },
  { name: 'Mettler Toledo', slug: 'mettler-toledo' },
  { name: 'Peak Scientific', slug: 'peak-scientific' },
  { name: 'Samarth Electronics', slug: 'samarth-electronics' },
  { name: 'Sunny Corporation Pvt. Ltd.', slug: null },
  { name: 'Trufrost India Pvt. Ltd.', slug: 'trufrost' },
  { name: 'Ugaiya Biosciences', slug: 'ugaiya-biosciences' },
];

const products = {
  'lab-water-purification': { name: 'Laboratory Grade Water Purification System (Type I, II & III)', brochureUrl: '/Brochure/' },
  'filtration-assembly': { name: 'Filtration Assembly & Filter Paper', brochureUrl: 'http://www.axivasichem.com/membrane-filters.aspx' },
  'liquid-handling-system': { name: 'Liquid Handling System', brochureUrl: 'https://shop.brand.co.in/liquid-handling/micropipettes.html' },
  'zero-burette': { name: 'Zero Burette', brochureUrl: null },
  'bottle-top-dispenser': { name: 'Bottle Top Dispenser', brochureUrl: null },
  'manual-micropipette': { name: 'Manual Micropipette', brochureUrl: null },
  'electronic-micropipette': { name: 'Electronic Micropipette', brochureUrl: null },
  'pipette-controller': { name: 'Pipette Controller', brochureUrl: null },
  'stepper-pipette': { name: 'Stepper Pipette', brochureUrl: null },
  'corning-lse-labnet': { name: 'Corning LSE & Labnet Equipment', brochureUrl: 'https://www.corning.com/in/en/products/life-sciences/products/equipment.html' },
  'bench-top-small-equipment': { name: 'All Bench-top Small Equipment', brochureUrl: null },
  'bench-top-safety-equipment': { name: 'All Bench top and Safety Equipment', brochureUrl: 'https://ettoredarvi.com/' },
  'biosafety-cabinet': { name: 'Biosafety Cabinet', brochureUrl: null },
  'laminar-air-flow': { name: 'Laminar Air Flow', brochureUrl: null },
  'water-bath': { name: 'Water Bath', brochureUrl: null },
  'autoclave': { name: 'Vertical Autoclave & Horizontal Autoclave', brochureUrl: null },
  'hot-air-oven': { name: 'Hot Air Oven', brochureUrl: null },
  'bod-incubator': { name: 'BOD Incubator', brochureUrl: null },
  'ultrasonic-bath': { name: 'Ultrasonic Bath (2 Litre to 200 Liters)', brochureUrl: 'https://www.samarthelectronics.com/ultrasonic-cleaner/' },
  'shaking-water-bath': { name: 'Shaking Water Bath', brochureUrl: null },
  'lab-refrigerator': { name: 'Laboratory Refrigerator (4°C, All Ranges)', brochureUrl: 'https://trufrostbiomedical.com/product-category/biomedical-refrigeration-products' },
  'deep-freezer-20': { name: 'Deep Freezer (-20°C)', brochureUrl: null },
  'dual-temp-freezer': { name: 'Dual Temperature Freezer (-30/-40°C)', brochureUrl: null },
  'ultra-low-freezer': { name: 'Ultra Low Temperature Freezer (-80/-86°C)', brochureUrl: null },
  'cold-room': { name: 'Cold Room (Customization Available)', brochureUrl: null },
  'ice-flaking-machine': { name: 'Ice Flaking Machine', brochureUrl: null },
  'centrifuges': { name: 'All range of Laboratory Centrifuges Mini Spin to high Speed Cooling Centrifuge, Floor Model etc.', brochureUrl: 'https://www.ugaiya.jp/solutions' },
  'liquid-nitrogen-container': { name: 'Liquid Nitrogen Sample Container', brochureUrl: null },
  'glassware-washer': { name: 'Automated Glassware Washer', brochureUrl: null },
  'aas-system': { name: 'Atomic Absorption Spectroscopy System', brochureUrl: 'https://www.analytik-jena.in' },
  'icp-oes': { name: 'Inductively Coupled Plasma-Optical Emission Spectroscopy', brochureUrl: null },
  'icp-ms': { name: 'Inductively Coupled Plasma-Mass Spectroscopy', brochureUrl: null },
  'lc-icp-ms': { name: 'LC-ICP-MS', brochureUrl: null },
  'toc-analyser': { name: 'TOC Analyser', brochureUrl: null },
  'cnsx': { name: 'CNSX', brochureUrl: null },
  'aox': { name: 'AOX', brochureUrl: null },
  'rotation-viscometer': { name: 'Rotation Viscometer', brochureUrl: 'https://www.anton-paar.com/in-en/products' },
  'rheometer': { name: 'Rheometer', brochureUrl: null },
  'xrd': { name: 'XRD', brochureUrl: null },
  'bet-analyser': { name: 'BET Analyser', brochureUrl: null },
  'indentation-system': { name: 'Indentation System', brochureUrl: null },
  'uv-vis-spectrophotometer': { name: 'UV-Vis Spectrophotometer (Double Beam)', brochureUrl: 'https://www.bikai.jp/en/html/products' },
  'gc-system': { name: 'Gas Chromatography System', brochureUrl: null },
  'hplc-system': { name: 'High Pressure Liquid Chromatography System', brochureUrl: null },
  'gc-ms-system': { name: 'Gas Chromatography System-Mass Spectroscopy System', brochureUrl: null },
  'rota-vapor': { name: 'Rota-Vapor System (R-80, R-180, R-300, R-220, & R-250)', brochureUrl: 'https://www.buchi.com/en/products/instruments' },
  'lyophilization': { name: 'Lyophilization System Lab Scale to Pilot Scale', brochureUrl: null },
  'uv-vis-nir-portable': { name: 'UV-Vis NIR Spectroscopy Stream (Portable)', brochureUrl: null },
  'uv-vis-nir-benchtop': { name: 'UV-Vis NIR Spectroscopy Stream (Bench Top)', brochureUrl: null },
  'melting-point': { name: 'Melting Point Apparatus', brochureUrl: null },
  'nitrogen-evaporation': { name: 'Nitrogen Evaporation System', brochureUrl: null },
  'auto-kjeldahl': { name: 'Auto-Kjheldhal Apparatus', brochureUrl: null },
  'vacuum-pump': { name: 'Vacuum Pump', brochureUrl: null },
  'spray-drying': { name: 'Spray Drying System', brochureUrl: null },
  'water-circulator-chiller': { name: 'Water Circulator Cum Chiller System', brochureUrl: null },
  'microwave-digestion': { name: 'Microwave Digestion System', brochureUrl: 'https://cem.com/microwave-digestion' },
  'microwave-synthesis': { name: 'Microwave Synthesis System', brochureUrl: null },
  'microwave-peptide': { name: 'Microwave Peptide Synthesizer', brochureUrl: null },
  'microwave-fat-analyzer': { name: 'Microwave Based Fat Analyzer', brochureUrl: null },
  'solvent-extractor': { name: 'Solvent Extractor', brochureUrl: null },
  'protein-analyzer': { name: 'Protein Analyzer', brochureUrl: null },
  'sulfated-ashing': { name: 'Sulfated Ashing', brochureUrl: null },
  'hydrolysis': { name: 'Hydrolysis', brochureUrl: null },
  'muffle-furnace': { name: 'Muffle Furnace', brochureUrl: 'https://www.harriergroups.com/muffle-furnace/' },
  'tubular-furnace': { name: 'Tubular Furnace', brochureUrl: null },
  'annealing-furnace': { name: 'Annealing Furnace', brochureUrl: null },
  'split-tube-furnace': { name: 'Split Tube Furnace', brochureUrl: null },
  'spin-coating': { name: 'Spin Coating', brochureUrl: null },
  'analytical-balance': { name: 'Analytical Balance', brochureUrl: 'https://www.mt.com/in/en/home/products/Laboratory_Weighing_Solutions' },
  'semi-micro-balance': { name: 'Semi Micro Balance', brochureUrl: null },
  'micro-balance': { name: 'Micro Balance', brochureUrl: null },
  'ultra-micro-balance': { name: 'Ultra Micro Balance', brochureUrl: null },
  'halogen-moisture-balance': { name: 'Halogen Moisture Balance', brochureUrl: null },
  'precision-balance': { name: 'Precision Balance', brochureUrl: null },
  'ph-conductivity-ion': { name: 'pH meter, Conductivity Meter, Ion Meter', brochureUrl: 'https://www.mt.com/in/en/home/products/Laboratory_Analytics_Browse' },
  'refractometer-density': { name: 'Refractometer, Density Meter', brochureUrl: null },
  'auto-titration-kf': { name: 'Auto titration System, Karl-Fisher Titrator', brochureUrl: null },
  'material-characterization': { name: 'Material Characterization Equipment', brochureUrl: 'https://www.mt.com/in/en/home/products/Laboratory_Analytics_Browse' },
  'tga-dsc': { name: 'TGA DSC', brochureUrl: null },
  'gas-generator': { name: 'Nitrogen/Hydrogen/Zero Air Gas Generator', brochureUrl: 'https://www.peakscientific.com/products/' },
  'liquid-nitrogen-plant': { name: 'Liquid Nitrogen Plant: Lab Scale to Pilot Scale', brochureUrl: 'https://www.noblegencryogenics.com/' },
  'micro-raman': { name: 'Micro Raman Spectroscopy', brochureUrl: 'https://www.horiba.com/ind/scientific/' },
  'raman-spectroscopy': { name: 'Raman Spectroscopy System', brochureUrl: null },
  'fluorescence-spectrophotometer': { name: 'Fluorescence Spectrophotometer', brochureUrl: null },
  'icp-oes-horiba': { name: 'ICP-OES', brochureUrl: null },
  'xrf': { name: 'X-Ray Fluorescence', brochureUrl: null },
  'sulfur-in-oil': { name: 'Sulfur in Oil', brochureUrl: null },
  'particle-size-analyzer': { name: 'Particle Size Analyzer', brochureUrl: null },
  'lab-plasticware': { name: 'Laboratory Grade Plasticware', brochureUrl: 'http://www.axivasichem.com/pcr-consumables.aspx' },
  'high-grade-plasticware': { name: 'All range of High Grade Laboratory Plasticware', brochureUrl: 'https://www.corning.com/in/en/products/life-sciences/products/cell-Culture.html' },
  'cell-culture-solutions': { name: 'Cell Culture Solutions', brochureUrl: null },
  'complete-glassware': { name: 'Complete Laboratory Glassware', brochureUrl: 'https://www.eiscoindustrial.com/collections/glassware' },
  'borosilicate-glassware': { name: '3.3 Borosilicate Material', brochureUrl: null },
  'compliant-glassware': { name: 'ISO/DIN/ASTM/USP Compliant', brochureUrl: null },
  'class-ab-glassware': { name: 'Available in Class A & B Category', brochureUrl: null },
  'filter-papers': { name: 'Filter Papers', brochureUrl: null },
  'hplc-columns': { name: 'HPLC Columns', brochureUrl: null },
  'aliquote-biotech': { name: 'Aliquote Biotech', brochureUrl: null },
  'assay-kits': { name: 'Assay Kits', brochureUrl: null },
  'cuvettes': { name: 'Cuvettes (Spectrophotometer)', brochureUrl: null },
  'small-lab-equipment': { name: 'Small Lab Equipments', brochureUrl: null },
  'chemistry-lab-accessories': { name: 'Chemistry Lab Accessories', brochureUrl: null },
  'emery-paper': { name: 'Emery Paper & Accessories', brochureUrl: 'https://en.kovax.com/lineup/sheet-category/' },
  'safety-masks': { name: 'Safety Masks', brochureUrl: null },
};

const brands = {
  'asv-analytical': { name: 'ASV Analytical Pvt. Ltd.', products: ['lab-water-purification'] },
  'axi-bio': { name: 'Axi Bio (Axiva Scichem Pvt. Ltd.)', products: ['filtration-assembly', 'lab-plasticware', 'filter-papers'] },
  'brand-scientific': { name: 'Brand Scientific India Pvt. Ltd.', products: ['liquid-handling-system', 'zero-burette', 'bottle-top-dispenser', 'manual-micropipette', 'electronic-micropipette', 'pipette-controller', 'stepper-pipette'] },
  'corning': { name: 'Corning Technologies India Pvt. Ltd.', products: ['corning-lse-labnet', 'bench-top-small-equipment', 'high-grade-plasticware', 'cell-culture-solutions'] },
  'ettor-darvi': { name: 'Ettor Darvi Pvt. Ltd.', products: ['bench-top-safety-equipment', 'biosafety-cabinet', 'laminar-air-flow', 'water-bath', 'autoclave', 'hot-air-oven', 'bod-incubator', 'small-lab-equipment', 'chemistry-lab-accessories'] },
  'samarth-electronics': { name: 'Samarth Electronics', products: ['ultrasonic-bath', 'shaking-water-bath'] },
  'trufrost': { name: 'Trufrost India Pvt. Ltd.', products: ['lab-refrigerator', 'deep-freezer-20', 'dual-temp-freezer', 'ultra-low-freezer', 'cold-room', 'ice-flaking-machine'] },
  'ugaiya-biosciences': { name: 'Ugaiya Biosciences', products: ['centrifuges', 'liquid-nitrogen-container', 'glassware-washer'] },
  'analytik-jena': { name: 'Analytik Jena', products: ['aas-system', 'icp-oes', 'icp-ms', 'lc-icp-ms', 'toc-analyser', 'cnsx', 'aox'] },
  'anton-paar': { name: 'Anton Paar', products: ['rotation-viscometer', 'rheometer', 'xrd', 'bet-analyser', 'indentation-system'] },
  'bikai-japan': { name: 'Bikai Japan', products: ['uv-vis-spectrophotometer', 'gc-system', 'hplc-system', 'gc-ms-system'] },
  'buchi': { name: 'Buchi India Pvt. Ltd.', products: ['rota-vapor', 'lyophilization', 'uv-vis-nir-portable', 'uv-vis-nir-benchtop', 'melting-point', 'nitrogen-evaporation', 'auto-kjeldahl', 'vacuum-pump', 'spray-drying', 'water-circulator-chiller'] },
  'cem': { name: 'CEM Scientific India Pvt. Ltd.', products: ['microwave-digestion', 'microwave-synthesis', 'microwave-peptide', 'microwave-fat-analyzer', 'solvent-extractor', 'protein-analyzer', 'sulfated-ashing', 'hydrolysis'] },
  'harrier': { name: 'Harrier Enterprises', products: ['muffle-furnace', 'tubular-furnace', 'annealing-furnace', 'split-tube-furnace', 'spin-coating'] },
  'mettler-toledo': { name: 'Mettler Toledo', products: ['analytical-balance', 'semi-micro-balance', 'micro-balance', 'ultra-micro-balance', 'halogen-moisture-balance', 'precision-balance', 'ph-conductivity-ion', 'refractometer-density', 'auto-titration-kf', 'melting-point', 'material-characterization', 'tga-dsc'] },
  'peak-scientific': { name: 'Peak Scientific', products: ['gas-generator', 'liquid-nitrogen-plant'] },
  'horiba': { name: 'Horiba India Pvt. Ltd.', products: ['micro-raman', 'raman-spectroscopy', 'fluorescence-spectrophotometer', 'icp-oes-horiba', 'xrf', 'sulfur-in-oil', 'particle-size-analyzer'] },
  'eisco-labglass': { name: 'Eisco Labglass', products: ['complete-glassware', 'borosilicate-glassware', 'compliant-glassware', 'class-ab-glassware'] },
};

function buildCategory(name, slugs) {
  return {
    name,
    products: slugs.map((slug) => ({ slug, ...products[slug] })).filter((p) => p.name),
  };
}

export const generalLabCategories = [
  buildCategory('Water Purification', ['lab-water-purification']),
  buildCategory('Liquid Handling', ['liquid-handling-system', 'zero-burette', 'bottle-top-dispenser', 'manual-micropipette', 'electronic-micropipette', 'pipette-controller', 'stepper-pipette']),
  buildCategory('Filtration', ['filtration-assembly']),
  buildCategory('Centrifugation', ['centrifuges']),
  buildCategory('Temperature Control', ['water-bath', 'shaking-water-bath', 'ultrasonic-bath', 'hot-air-oven', 'bod-incubator']),
  buildCategory('Sterilization', ['autoclave']),
  buildCategory('Cold Storage', ['lab-refrigerator', 'deep-freezer-20', 'dual-temp-freezer', 'ultra-low-freezer', 'cold-room', 'ice-flaking-machine', 'liquid-nitrogen-container']),
  buildCategory('Laboratory Safety', ['biosafety-cabinet', 'laminar-air-flow']),
  buildCategory('Cleaning & Washing', ['glassware-washer']),
  buildCategory('Bench-top Laboratory Equipment', ['corning-lse-labnet', 'bench-top-safety-equipment', 'bench-top-small-equipment']),
];

export const analyticalCategories = [
  buildCategory('Spectroscopy', ['aas-system', 'icp-oes', 'icp-ms', 'lc-icp-ms', 'uv-vis-spectrophotometer', 'uv-vis-nir-portable', 'uv-vis-nir-benchtop', 'micro-raman', 'raman-spectroscopy', 'fluorescence-spectrophotometer', 'icp-oes-horiba', 'xrf']),
  buildCategory('Chromatography', ['gc-system', 'hplc-system', 'gc-ms-system']),
  buildCategory('Elemental & Chemical Analysis', ['toc-analyser', 'cnsx', 'aox', 'auto-kjeldahl', 'protein-analyzer', 'sulfated-ashing', 'hydrolysis', 'sulfur-in-oil']),
  buildCategory('Material Characterization', ['xrd', 'bet-analyser', 'indentation-system', 'material-characterization', 'tga-dsc', 'particle-size-analyzer', 'spin-coating']),
  buildCategory('Physical Testing & Measurement', ['rotation-viscometer', 'rheometer', 'ph-conductivity-ion', 'refractometer-density', 'auto-titration-kf', 'melting-point']),
  buildCategory('Sample Preparation', ['rota-vapor', 'lyophilization', 'nitrogen-evaporation', 'microwave-digestion', 'microwave-synthesis', 'microwave-peptide', 'microwave-fat-analyzer', 'solvent-extractor', 'vacuum-pump', 'spray-drying', 'water-circulator-chiller']),
  buildCategory('Thermal Equipment', ['muffle-furnace', 'tubular-furnace', 'annealing-furnace', 'split-tube-furnace']),
  buildCategory('Laboratory Weighing', ['analytical-balance', 'semi-micro-balance', 'micro-balance', 'ultra-micro-balance', 'halogen-moisture-balance', 'precision-balance']),
  buildCategory('Gas Generation & Cryogenics', ['gas-generator', 'liquid-nitrogen-plant']),
];

export const consumableCategories = [
  buildCategory('Laboratory Plasticware', ['lab-plasticware', 'high-grade-plasticware', 'cell-culture-solutions']),
  buildCategory('Laboratory Glassware', ['complete-glassware', 'borosilicate-glassware', 'compliant-glassware', 'class-ab-glassware']),
  buildCategory('Filtration & Separation', ['filter-papers', 'hplc-columns']),
  buildCategory('Cell Culture & Life Science', ['aliquote-biotech', 'assay-kits']),
  buildCategory('Spectroscopy Accessories', ['cuvettes']),
  buildCategory('Laboratory Accessories', ['small-lab-equipment', 'chemistry-lab-accessories', 'emery-paper']),
  buildCategory('Safety Consumables', ['safety-masks']),
];

export function getProduct(slug) {
  const p = products[slug];
  if (!p) return null;
  return { slug, ...p };
}

export function getBrand(slug) {
  const b = brands[slug];
  if (!b) return null;
  return {
    slug,
    name: b.name,
    products: b.products.map((ps) => ({ slug: ps, ...products[ps] })),
  };
}

export function getBrandsForProduct(slug) {
  return Object.entries(brands)
    .filter(([, b]) => b.products.includes(slug))
    .map(([slug, b]) => ({ slug, name: b.name }));
}

export function getInitials(text) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0].toLowerCase())
    .join('');
}

export function searchCatalog(query) {
  if (!query?.trim()) return [];
  const q = query.trim().toLowerCase();
  const results = [];

  Object.entries(products).forEach(([slug, p]) => {
    const nameLower = p.name.toLowerCase();
    const initials = getInitials(p.name);
    if (nameLower.includes(q) || initials.startsWith(q) || nameLower.startsWith(q)) {
      results.push({ type: 'product', label: p.name, slug, path: `/product/${slug}` });
    }
  });

  Object.entries(brands).forEach(([slug, b]) => {
    const nameLower = b.name.toLowerCase();
    const initials = getInitials(b.name);
    if (nameLower.includes(q) || initials.startsWith(q) || nameLower.startsWith(q)) {
      results.push({ type: 'brand', label: b.name, slug, path: `/brand/${slug}` });
    }
  });

  return results.slice(0, 12);
}

export function openProductLink(product) {
  if (product.brochureUrl) {
    const url = product.brochureUrl.startsWith('http') || product.brochureUrl.startsWith('/')
      ? product.brochureUrl
      : `https://${product.brochureUrl}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }
  return false;
}
