import { Element } from '@/types/element';

export const elements: Element[] = [
  {
    number: 1, symbol: 'H', name: 'Hydrogen', atomicMass: 1.008, category: 'nonmetal',
    electronConfiguration: '1s¹', electronegativity: 2.20, meltingPoint: 14, boilingPoint: 20,
    density: 0.00009, discoveryYear: 1766, group: 1, period: 1, block: 's',
    description: 'The lightest and most abundant element in the universe',
    uses: ['Fuel cells', 'Ammonia production', 'Rocket fuel', 'Hydrogen bombs'],
    color: '#95E1D3'
  },
  {
    number: 2, symbol: 'He', name: 'Helium', atomicMass: 4.003, category: 'noble-gas',
    electronConfiguration: '1s²', meltingPoint: 0.95, boilingPoint: 4.2,
    density: 0.00018, discoveryYear: 1868, group: 18, period: 1, block: 's',
    description: 'Second lightest element, used in balloons and cooling systems',
    uses: ['Balloons', 'Cryogenics', 'Medical imaging', 'Diving gas'],
    color: '#E0BBE4'
  },
  {
    number: 3, symbol: 'Li', name: 'Lithium', atomicMass: 6.941, category: 'alkali-metal',
    electronConfiguration: '[He] 2s¹', electronegativity: 0.98, meltingPoint: 453, boilingPoint: 1615,
    density: 0.534, discoveryYear: 1817, group: 1, period: 2, block: 's',
    description: 'Lightest metal, essential for rechargeable batteries',
    uses: ['Batteries', 'Ceramics', 'Lubricating greases', 'Pharmaceuticals'],
    color: '#FF6B6B'
  },
  {
    number: 4, symbol: 'Be', name: 'Beryllium', atomicMass: 9.012, category: 'alkaline-earth-metal',
    electronConfiguration: '[He] 2s²', electronegativity: 1.57, meltingPoint: 1560, boilingPoint: 2742,
    density: 1.85, discoveryYear: 1798, group: 2, period: 2, block: 's',
    description: 'Light, strong metal used in aerospace applications',
    uses: ['Aerospace', 'X-ray windows', 'Nuclear reactors', 'Electronics'],
    color: '#FFD93D'
  },
  {
    number: 5, symbol: 'B', name: 'Boron', atomicMass: 10.811, category: 'metalloid',
    electronConfiguration: '[He] 2s² 2p¹', electronegativity: 2.04, meltingPoint: 2349, boilingPoint: 4200,
    density: 2.34, discoveryYear: 1808, group: 13, period: 2, block: 'p',
    description: 'Metalloid used in glass and ceramics',
    uses: ['Glass production', 'Detergents', 'Fire retardants', 'Nuclear reactors'],
    color: '#9B59B6'
  },
  {
    number: 6, symbol: 'C', name: 'Carbon', atomicMass: 12.011, category: 'nonmetal',
    electronConfiguration: '[He] 2s² 2p²', electronegativity: 2.55, meltingPoint: 3823, boilingPoint: 4098,
    density: 2.267, discoveryYear: -3750, group: 14, period: 2, block: 'p',
    description: 'Basis of all organic life, forms diamonds and graphite',
    uses: ['Steel production', 'Fuels', 'Plastics', 'Diamond tools'],
    color: '#95E1D3'
  },
  {
    number: 7, symbol: 'N', name: 'Nitrogen', atomicMass: 14.007, category: 'nonmetal',
    electronConfiguration: '[He] 2s² 2p³', electronegativity: 3.04, meltingPoint: 63, boilingPoint: 77,
    density: 0.00125, discoveryYear: 1772, group: 15, period: 2, block: 'p',
    description: 'Makes up 78% of Earth\'s atmosphere',
    uses: ['Fertilizers', 'Liquid nitrogen', 'Food preservation', 'Explosives'],
    color: '#95E1D3'
  },
  {
    number: 8, symbol: 'O', name: 'Oxygen', atomicMass: 15.999, category: 'nonmetal',
    electronConfiguration: '[He] 2s² 2p⁴', electronegativity: 3.44, meltingPoint: 54, boilingPoint: 90,
    density: 0.00143, discoveryYear: 1774, group: 16, period: 2, block: 'p',
    description: 'Essential for respiration, most abundant element in Earth\'s crust',
    uses: ['Respiration', 'Steel production', 'Medical treatments', 'Rocket propellant'],
    color: '#95E1D3'
  },
  {
    number: 9, symbol: 'F', name: 'Fluorine', atomicMass: 18.998, category: 'halogen',
    electronConfiguration: '[He] 2s² 2p⁵', electronegativity: 3.98, meltingPoint: 53, boilingPoint: 85,
    density: 0.0017, discoveryYear: 1886, group: 17, period: 2, block: 'p',
    description: 'Most reactive element, used in toothpaste',
    uses: ['Toothpaste', 'Teflon', 'Refrigerants', 'Uranium enrichment'],
    color: '#FFA07A'
  },
  {
    number: 10, symbol: 'Ne', name: 'Neon', atomicMass: 20.180, category: 'noble-gas',
    electronConfiguration: '[He] 2s² 2p⁶', meltingPoint: 24, boilingPoint: 27,
    density: 0.0009, discoveryYear: 1898, group: 18, period: 2, block: 'p',
    description: 'Inert gas famous for bright neon signs',
    uses: ['Neon signs', 'Lasers', 'Cryogenic refrigerant', 'High-voltage indicators'],
    color: '#E0BBE4'
  },
  {
    number: 11, symbol: 'Na', name: 'Sodium', atomicMass: 22.990, category: 'alkali-metal',
    electronConfiguration: '[Ne] 3s¹', electronegativity: 0.93, meltingPoint: 371, boilingPoint: 1156,
    density: 0.971, discoveryYear: 1807, group: 1, period: 3, block: 's',
    description: 'Soft, reactive metal, essential for life',
    uses: ['Table salt', 'Street lamps', 'Chemical synthesis', 'Soap production'],
    color: '#FF6B6B'
  },
  {
    number: 12, symbol: 'Mg', name: 'Magnesium', atomicMass: 24.305, category: 'alkaline-earth-metal',
    electronConfiguration: '[Ne] 3s²', electronegativity: 1.31, meltingPoint: 923, boilingPoint: 1363,
    density: 1.738, discoveryYear: 1755, group: 2, period: 3, block: 's',
    description: 'Light structural metal, essential nutrient',
    uses: ['Alloys', 'Fireworks', 'Flashbulbs', 'Dietary supplements'],
    color: '#FFD93D'
  },
  {
    number: 13, symbol: 'Al', name: 'Aluminum', atomicMass: 26.982, category: 'post-transition-metal',
    electronConfiguration: '[Ne] 3s² 3p¹', electronegativity: 1.61, meltingPoint: 933, boilingPoint: 2792,
    density: 2.698, discoveryYear: 1825, group: 13, period: 3, block: 'p',
    description: 'Most abundant metal in Earth\'s crust',
    uses: ['Beverage cans', 'Aircraft', 'Construction', 'Electrical transmission'],
    color: '#4D96FF'
  },
  {
    number: 14, symbol: 'Si', name: 'Silicon', atomicMass: 28.086, category: 'metalloid',
    electronConfiguration: '[Ne] 3s² 3p²', electronegativity: 1.90, meltingPoint: 1687, boilingPoint: 3538,
    density: 2.329, discoveryYear: 1824, group: 14, period: 3, block: 'p',
    description: 'Semiconductor material, basis of computer chips',
    uses: ['Computer chips', 'Solar cells', 'Glass', 'Silicone rubber'],
    color: '#9B59B6'
  },
  {
    number: 15, symbol: 'P', name: 'Phosphorus', atomicMass: 30.974, category: 'nonmetal',
    electronConfiguration: '[Ne] 3s² 3p³', electronegativity: 2.19, meltingPoint: 317, boilingPoint: 553,
    density: 1.82, discoveryYear: 1669, group: 15, period: 3, block: 'p',
    description: 'Essential for life, component of DNA and ATP',
    uses: ['Fertilizers', 'Matches', 'Detergents', 'Pesticides'],
    color: '#95E1D3'
  },
  {
    number: 16, symbol: 'S', name: 'Sulfur', atomicMass: 32.065, category: 'nonmetal',
    electronConfiguration: '[Ne] 3s² 3p⁴', electronegativity: 2.58, meltingPoint: 388, boilingPoint: 718,
    density: 2.067, discoveryYear: -2000, group: 16, period: 3, block: 'p',
    description: 'Yellow nonmetal used in sulfuric acid production',
    uses: ['Sulfuric acid', 'Fertilizers', 'Rubber vulcanization', 'Gunpowder'],
    color: '#95E1D3'
  },
  {
    number: 17, symbol: 'Cl', name: 'Chlorine', atomicMass: 35.453, category: 'halogen',
    electronConfiguration: '[Ne] 3s² 3p⁵', electronegativity: 3.16, meltingPoint: 171, boilingPoint: 239,
    density: 0.003, discoveryYear: 1774, group: 17, period: 3, block: 'p',
    description: 'Toxic gas used for water disinfection',
    uses: ['Water purification', 'PVC production', 'Bleach', 'Disinfectants'],
    color: '#FFA07A'
  },
  {
    number: 18, symbol: 'Ar', name: 'Argon', atomicMass: 39.948, category: 'noble-gas',
    electronConfiguration: '[Ne] 3s² 3p⁶', meltingPoint: 83, boilingPoint: 87,
    density: 0.0018, discoveryYear: 1894, group: 18, period: 3, block: 'p',
    description: 'Third most abundant gas in Earth\'s atmosphere',
    uses: ['Welding shield', 'Light bulbs', 'Wine preservation', 'Lasers'],
    color: '#E0BBE4'
  },
  {
    number: 19, symbol: 'K', name: 'Potassium', atomicMass: 39.098, category: 'alkali-metal',
    electronConfiguration: '[Ar] 4s¹', electronegativity: 0.82, meltingPoint: 336, boilingPoint: 1032,
    density: 0.862, discoveryYear: 1807, group: 1, period: 4, block: 's',
    description: 'Soft reactive metal, essential nutrient',
    uses: ['Fertilizers', 'Soap', 'Glass', 'Gunpowder'],
    color: '#FF6B6B'
  },
  {
    number: 20, symbol: 'Ca', name: 'Calcium', atomicMass: 40.078, category: 'alkaline-earth-metal',
    electronConfiguration: '[Ar] 4s²', electronegativity: 1.00, meltingPoint: 1115, boilingPoint: 1757,
    density: 1.54, discoveryYear: 1808, group: 2, period: 4, block: 's',
    description: 'Essential for bones and teeth',
    uses: ['Cement', 'Lime', 'Dietary supplements', 'Steel production'],
    color: '#FFD93D'
  },
  {
    number: 21, symbol: 'Sc', name: 'Scandium', atomicMass: 44.956, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d¹ 4s²', electronegativity: 1.36, meltingPoint: 1814, boilingPoint: 3109,
    density: 2.989, discoveryYear: 1879, group: 3, period: 4, block: 'd',
    description: 'Rare earth metal used in aerospace alloys',
    uses: ['Aerospace alloys', 'Sports equipment', 'Mercury vapor lamps', 'Fuel cells'],
    color: '#6BCB77'
  },
  {
    number: 22, symbol: 'Ti', name: 'Titanium', atomicMass: 47.867, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d² 4s²', electronegativity: 1.54, meltingPoint: 1941, boilingPoint: 3560,
    density: 4.506, discoveryYear: 1791, group: 4, period: 4, block: 'd',
    description: 'Strong, lightweight metal with excellent corrosion resistance',
    uses: ['Aircraft', 'Medical implants', 'Spacecraft', 'White pigment'],
    color: '#6BCB77'
  },
  {
    number: 23, symbol: 'V', name: 'Vanadium', atomicMass: 50.942, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d³ 4s²', electronegativity: 1.63, meltingPoint: 2183, boilingPoint: 3680,
    density: 6.11, discoveryYear: 1801, group: 5, period: 4, block: 'd',
    description: 'Used to strengthen steel alloys',
    uses: ['Steel alloys', 'Springs', 'Tools', 'Nuclear reactors'],
    color: '#6BCB77'
  },
  {
    number: 24, symbol: 'Cr', name: 'Chromium', atomicMass: 51.996, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d⁵ 4s¹', electronegativity: 1.66, meltingPoint: 2180, boilingPoint: 2944,
    density: 7.15, discoveryYear: 1797, group: 6, period: 4, block: 'd',
    description: 'Shiny metal used for chrome plating',
    uses: ['Stainless steel', 'Chrome plating', 'Pigments', 'Leather tanning'],
    color: '#6BCB77'
  },
  {
    number: 25, symbol: 'Mn', name: 'Manganese', atomicMass: 54.938, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d⁵ 4s²', electronegativity: 1.55, meltingPoint: 1519, boilingPoint: 2334,
    density: 7.44, discoveryYear: 1774, group: 7, period: 4, block: 'd',
    description: 'Essential for steel production and aluminum alloys',
    uses: ['Steel production', 'Aluminum alloys', 'Batteries', 'Fertilizers'],
    color: '#6BCB77'
  },
  {
    number: 26, symbol: 'Fe', name: 'Iron', atomicMass: 56.845, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d⁶ 4s²', electronegativity: 1.83, meltingPoint: 1811, boilingPoint: 3134,
    density: 7.874, discoveryYear: -1200, group: 8, period: 4, block: 'd',
    description: 'Most common element on Earth by mass',
    uses: ['Steel', 'Construction', 'Machinery', 'Hemoglobin'],
    color: '#6BCB77'
  },
  {
    number: 27, symbol: 'Co', name: 'Cobalt', atomicMass: 58.933, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d⁷ 4s²', electronegativity: 1.88, meltingPoint: 1768, boilingPoint: 3200,
    density: 8.86, discoveryYear: 1735, group: 9, period: 4, block: 'd',
    description: 'Magnetic metal used in batteries and alloys',
    uses: ['Lithium-ion batteries', 'Magnets', 'Blue pigments', 'Superalloys'],
    color: '#6BCB77'
  },
  {
    number: 28, symbol: 'Ni', name: 'Nickel', atomicMass: 58.693, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d⁸ 4s²', electronegativity: 1.91, meltingPoint: 1728, boilingPoint: 3186,
    density: 8.912, discoveryYear: 1751, group: 10, period: 4, block: 'd',
    description: 'Corrosion-resistant metal used in coins and alloys',
    uses: ['Stainless steel', 'Coins', 'Batteries', 'Electroplating'],
    color: '#6BCB77'
  },
  {
    number: 29, symbol: 'Cu', name: 'Copper', atomicMass: 63.546, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.90, meltingPoint: 1358, boilingPoint: 2835,
    density: 8.96, discoveryYear: -9000, group: 11, period: 4, block: 'd',
    description: 'Excellent electrical conductor, reddish metal',
    uses: ['Electrical wiring', 'Plumbing', 'Coins', 'Electronics'],
    color: '#6BCB77'
  },
  {
    number: 30, symbol: 'Zn', name: 'Zinc', atomicMass: 65.38, category: 'transition-metal',
    electronConfiguration: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65, meltingPoint: 693, boilingPoint: 1180,
    density: 7.134, discoveryYear: 1746, group: 12, period: 4, block: 'd',
    description: 'Bluish-white metal used for galvanization',
    uses: ['Galvanization', 'Brass', 'Batteries', 'Dietary supplements'],
    color: '#6BCB77'
  },
  {
    number: 31, symbol: 'Ga', name: 'Gallium', atomicMass: 69.723, category: 'post-transition-metal',
    electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p¹', electronegativity: 1.81, meltingPoint: 303, boilingPoint: 2477,
    density: 5.907, discoveryYear: 1875, group: 13, period: 4, block: 'p',
    description: 'Metal that melts in your hand',
    uses: ['Semiconductors', 'LEDs', 'Thermometers', 'Solar panels'],
    color: '#4D96FF'
  },
  {
    number: 32, symbol: 'Ge', name: 'Germanium', atomicMass: 72.64, category: 'metalloid',
    electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p²', electronegativity: 2.01, meltingPoint: 1211, boilingPoint: 3106,
    density: 5.323, discoveryYear: 1886, group: 14, period: 4, block: 'p',
    description: 'Semiconductor used in electronics',
    uses: ['Fiber optics', 'Solar cells', 'Infrared optics', 'Transistors'],
    color: '#9B59B6'
  },
  {
    number: 33, symbol: 'As', name: 'Arsenic', atomicMass: 74.922, category: 'metalloid',
    electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p³', electronegativity: 2.18, meltingPoint: 1090, boilingPoint: 887,
    density: 5.776, discoveryYear: 1250, group: 15, period: 4, block: 'p',
    description: 'Toxic metalloid used in semiconductors',
    uses: ['Semiconductors', 'Pesticides', 'Wood preservatives', 'Alloys'],
    color: '#9B59B6'
  },
  {
    number: 34, symbol: 'Se', name: 'Selenium', atomicMass: 78.96, category: 'nonmetal',
    electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p⁴', electronegativity: 2.55, meltingPoint: 494, boilingPoint: 958,
    density: 4.809, discoveryYear: 1817, group: 16, period: 4, block: 'p',
    description: 'Essential trace element with photoelectric properties',
    uses: ['Solar cells', 'Photocopiers', 'Glass decolorization', 'Nutritional supplements'],
    color: '#95E1D3'
  },
  {
    number: 35, symbol: 'Br', name: 'Bromine', atomicMass: 79.904, category: 'halogen',
    electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p⁵', electronegativity: 2.96, meltingPoint: 266, boilingPoint: 332,
    density: 3.122, discoveryYear: 1826, group: 17, period: 4, block: 'p',
    description: 'Only nonmetal that is liquid at room temperature',
    uses: ['Flame retardants', 'Photography', 'Fumigants', 'Water treatment'],
    color: '#FFA07A'
  },
  {
    number: 36, symbol: 'Kr', name: 'Krypton', atomicMass: 83.798, category: 'noble-gas',
    electronConfiguration: '[Ar] 3d¹⁰ 4s² 4p⁶', meltingPoint: 115, boilingPoint: 119,
    density: 0.0037, discoveryYear: 1898, group: 18, period: 4, block: 'p',
    description: 'Used in high-powered lamps',
    uses: ['Flash lamps', 'Lasers', 'High-speed photography', 'Airport runway lights'],
    color: '#E0BBE4'
  },
  {
    number: 47, symbol: 'Ag', name: 'Silver', atomicMass: 107.868, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93, meltingPoint: 1235, boilingPoint: 2435,
    density: 10.501, discoveryYear: -3000, group: 11, period: 5, block: 'd',
    description: 'Highest electrical conductivity of any element',
    uses: ['Jewelry', 'Coins', 'Photography', 'Electronics'],
    color: '#6BCB77'
  },
  {
    number: 53, symbol: 'I', name: 'Iodine', atomicMass: 126.904, category: 'halogen',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p⁵', electronegativity: 2.66, meltingPoint: 387, boilingPoint: 457,
    density: 4.93, discoveryYear: 1811, group: 17, period: 5, block: 'p',
    description: 'Essential for thyroid hormone production',
    uses: ['Disinfectants', 'Pharmaceuticals', 'Photography', 'Iodized salt'],
    color: '#FFA07A'
  },
  {
    number: 54, symbol: 'Xe', name: 'Xenon', atomicMass: 131.293, category: 'noble-gas',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p⁶', meltingPoint: 161, boilingPoint: 165,
    density: 0.0059, discoveryYear: 1898, group: 18, period: 5, block: 'p',
    description: 'Used in flash lamps and arc lamps',
    uses: ['Flash lamps', 'Arc lamps', 'Anesthetics', 'Ion propulsion'],
    color: '#E0BBE4'
  },
  {
    number: 79, symbol: 'Au', name: 'Gold', atomicMass: 196.967, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54, meltingPoint: 1337, boilingPoint: 3129,
    density: 19.282, discoveryYear: -6000, group: 11, period: 6, block: 'd',
    description: 'Precious metal, excellent conductor, doesn\'t tarnish',
    uses: ['Jewelry', 'Electronics', 'Dentistry', 'Currency'],
    color: '#6BCB77'
  },
  {
    number: 80, symbol: 'Hg', name: 'Mercury', atomicMass: 200.59, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', electronegativity: 2.00, meltingPoint: 234, boilingPoint: 630,
    density: 13.534, discoveryYear: -1500, group: 12, period: 6, block: 'd',
    description: 'Only metal that is liquid at room temperature',
    uses: ['Thermometers', 'Barometers', 'Fluorescent lamps', 'Dental amalgam'],
    color: '#6BCB77'
  },
  {
    number: 82, symbol: 'Pb', name: 'Lead', atomicMass: 207.2, category: 'post-transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', electronegativity: 2.33, meltingPoint: 600, boilingPoint: 2022,
    density: 11.342, discoveryYear: -7000, group: 14, period: 6, block: 'p',
    description: 'Heavy, soft, toxic metal',
    uses: ['Batteries', 'Radiation shielding', 'Ammunition', 'Solder'],
    color: '#4D96FF'
  },
  {
    number: 86, symbol: 'Rn', name: 'Radon', atomicMass: 222, category: 'noble-gas',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', meltingPoint: 202, boilingPoint: 211,
    density: 0.00973, discoveryYear: 1900, group: 18, period: 6, block: 'p',
    description: 'Radioactive gas, health hazard in buildings',
    uses: ['Radon therapy', 'Earthquake prediction', 'Radiography'],
    color: '#E0BBE4'
  },
  {
    number: 50, symbol: 'Sn', name: 'Tin', atomicMass: 118.71, category: 'post-transition-metal',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p²', electronegativity: 1.96, meltingPoint: 505, boilingPoint: 2875,
    density: 7.287, discoveryYear: -3000, group: 14, period: 5, block: 'p',
    description: 'Silvery metal used in solder and coatings',
    uses: ['Solder', 'Tin cans', 'Bronze', 'Organ pipes'],
    color: '#4D96FF'
  },
  {
    number: 78, symbol: 'Pt', name: 'Platinum', atomicMass: 195.084, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d⁹ 6s¹', electronegativity: 2.28, meltingPoint: 2041, boilingPoint: 4098,
    density: 21.46, discoveryYear: 1735, group: 10, period: 6, block: 'd',
    description: 'Precious metal with excellent catalytic properties',
    uses: ['Catalytic converters', 'Jewelry', 'Electronics', 'Medical devices'],
    color: '#6BCB77'
  },
  {
    number: 92, symbol: 'U', name: 'Uranium', atomicMass: 238.029, category: 'actinide',
    electronConfiguration: '[Rn] 5f³ 6d¹ 7s²', electronegativity: 1.38, meltingPoint: 1405, boilingPoint: 4404,
    density: 18.95, discoveryYear: 1789, group: 3, period: 7, block: 'f',
    description: 'Radioactive element used for nuclear energy',
    uses: ['Nuclear power', 'Nuclear weapons', 'Radiometric dating', 'Glass coloring'],
    color: '#DDA15E'
  },
  {
    number: 94, symbol: 'Pu', name: 'Plutonium', atomicMass: 244, category: 'actinide',
    electronConfiguration: '[Rn] 5f⁶ 7s²', electronegativity: 1.28, meltingPoint: 912, boilingPoint: 3505,
    density: 19.84, discoveryYear: 1940, group: 3, period: 7, block: 'f',
    description: 'Radioactive element used in nuclear weapons and reactors',
    uses: ['Nuclear weapons', 'Nuclear reactors', 'Radioisotope thermoelectric generators', 'Research'],
    color: '#DDA15E'
  },
];

export function searchElements(query: string): Element[] {
  const lowerQuery = query.toLowerCase();
  return elements.filter(
    (el) =>
      el.name.toLowerCase().includes(lowerQuery) ||
      el.symbol.toLowerCase().includes(lowerQuery) ||
      el.number.toString().includes(lowerQuery)
  );
}

export function getElementById(symbol: string): Element | undefined {
  return elements.find((el) => el.symbol === symbol);
}
