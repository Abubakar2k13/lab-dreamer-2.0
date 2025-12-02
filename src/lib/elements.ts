import { Element } from '@/types/element';

export const elements: Element[] = [
  // Period 1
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
  // Period 2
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
  // Period 3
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
  // Period 4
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
  // Period 5
  {
    number: 37, symbol: 'Rb', name: 'Rubidium', atomicMass: 85.468, category: 'alkali-metal',
    electronConfiguration: '[Kr] 5s¹', electronegativity: 0.82, meltingPoint: 312, boilingPoint: 961,
    density: 1.532, discoveryYear: 1861, group: 1, period: 5, block: 's',
    description: 'Soft alkali metal used in atomic clocks',
    uses: ['Atomic clocks', 'Vacuum tubes', 'Photocells', 'Medical imaging'],
    color: '#FF6B6B'
  },
  {
    number: 38, symbol: 'Sr', name: 'Strontium', atomicMass: 87.62, category: 'alkaline-earth-metal',
    electronConfiguration: '[Kr] 5s²', electronegativity: 0.95, meltingPoint: 1050, boilingPoint: 1655,
    density: 2.64, discoveryYear: 1790, group: 2, period: 5, block: 's',
    description: 'Produces red flames in fireworks',
    uses: ['Fireworks', 'Flares', 'Ferrite magnets', 'Metal alloys'],
    color: '#FFD93D'
  },
  {
    number: 39, symbol: 'Y', name: 'Yttrium', atomicMass: 88.906, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d¹ 5s²', electronegativity: 1.22, meltingPoint: 1799, boilingPoint: 3609,
    density: 4.469, discoveryYear: 1794, group: 3, period: 5, block: 'd',
    description: 'Used in LEDs and superconductors',
    uses: ['LEDs', 'Superconductors', 'Lasers', 'Phosphors'],
    color: '#6BCB77'
  },
  {
    number: 40, symbol: 'Zr', name: 'Zirconium', atomicMass: 91.224, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d² 5s²', electronegativity: 1.33, meltingPoint: 2128, boilingPoint: 4682,
    density: 6.506, discoveryYear: 1789, group: 4, period: 5, block: 'd',
    description: 'Corrosion resistant, used in nuclear reactors',
    uses: ['Nuclear reactors', 'Jewelry', 'Ceramics', 'Antiperspirants'],
    color: '#6BCB77'
  },
  {
    number: 41, symbol: 'Nb', name: 'Niobium', atomicMass: 92.906, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d⁴ 5s¹', electronegativity: 1.6, meltingPoint: 2750, boilingPoint: 5017,
    density: 8.57, discoveryYear: 1801, group: 5, period: 5, block: 'd',
    description: 'Superconducting metal used in magnets',
    uses: ['Superconducting magnets', 'MRI machines', 'Steel alloys', 'Jewelry'],
    color: '#6BCB77'
  },
  {
    number: 42, symbol: 'Mo', name: 'Molybdenum', atomicMass: 95.95, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d⁵ 5s¹', electronegativity: 2.16, meltingPoint: 2896, boilingPoint: 4912,
    density: 10.22, discoveryYear: 1781, group: 6, period: 5, block: 'd',
    description: 'High-temperature metal used in steel',
    uses: ['Steel alloys', 'Catalysts', 'Lubricants', 'Electrodes'],
    color: '#6BCB77'
  },
  {
    number: 43, symbol: 'Tc', name: 'Technetium', atomicMass: 98, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d⁵ 5s²', electronegativity: 1.9, meltingPoint: 2430, boilingPoint: 4538,
    density: 11.5, discoveryYear: 1937, group: 7, period: 5, block: 'd',
    description: 'First artificially produced element',
    uses: ['Medical imaging', 'Nuclear medicine', 'Corrosion prevention'],
    color: '#6BCB77'
  },
  {
    number: 44, symbol: 'Ru', name: 'Ruthenium', atomicMass: 101.07, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d⁷ 5s¹', electronegativity: 2.2, meltingPoint: 2607, boilingPoint: 4423,
    density: 12.37, discoveryYear: 1844, group: 8, period: 5, block: 'd',
    description: 'Rare platinum group metal',
    uses: ['Electronics', 'Catalysts', 'Solar cells', 'Jewelry'],
    color: '#6BCB77'
  },
  {
    number: 45, symbol: 'Rh', name: 'Rhodium', atomicMass: 102.906, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d⁸ 5s¹', electronegativity: 2.28, meltingPoint: 2237, boilingPoint: 3968,
    density: 12.41, discoveryYear: 1803, group: 9, period: 5, block: 'd',
    description: 'Most expensive precious metal',
    uses: ['Catalytic converters', 'Jewelry', 'Mirrors', 'Electronics'],
    color: '#6BCB77'
  },
  {
    number: 46, symbol: 'Pd', name: 'Palladium', atomicMass: 106.42, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d¹⁰', electronegativity: 2.2, meltingPoint: 1828, boilingPoint: 3236,
    density: 12.02, discoveryYear: 1803, group: 10, period: 5, block: 'd',
    description: 'Precious metal used in catalytic converters',
    uses: ['Catalytic converters', 'Electronics', 'Dentistry', 'Hydrogen storage'],
    color: '#6BCB77'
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
    number: 48, symbol: 'Cd', name: 'Cadmium', atomicMass: 112.414, category: 'transition-metal',
    electronConfiguration: '[Kr] 4d¹⁰ 5s²', electronegativity: 1.69, meltingPoint: 594, boilingPoint: 1040,
    density: 8.69, discoveryYear: 1817, group: 12, period: 5, block: 'd',
    description: 'Toxic metal used in batteries',
    uses: ['Batteries', 'Pigments', 'Coatings', 'Nuclear reactors'],
    color: '#6BCB77'
  },
  {
    number: 49, symbol: 'In', name: 'Indium', atomicMass: 114.818, category: 'post-transition-metal',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p¹', electronegativity: 1.78, meltingPoint: 429, boilingPoint: 2345,
    density: 7.31, discoveryYear: 1863, group: 13, period: 5, block: 'p',
    description: 'Soft metal used in touchscreens',
    uses: ['Touchscreens', 'Solar cells', 'Semiconductors', 'Alloys'],
    color: '#4D96FF'
  },
  {
    number: 50, symbol: 'Sn', name: 'Tin', atomicMass: 118.71, category: 'post-transition-metal',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p²', electronegativity: 1.96, meltingPoint: 505, boilingPoint: 2875,
    density: 7.287, discoveryYear: -3500, group: 14, period: 5, block: 'p',
    description: 'Used since ancient times, now in solder',
    uses: ['Solder', 'Tin cans', 'Bronze', 'Electronics'],
    color: '#4D96FF'
  },
  {
    number: 51, symbol: 'Sb', name: 'Antimony', atomicMass: 121.76, category: 'metalloid',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p³', electronegativity: 2.05, meltingPoint: 904, boilingPoint: 1860,
    density: 6.685, discoveryYear: -3000, group: 15, period: 5, block: 'p',
    description: 'Metalloid used in flame retardants',
    uses: ['Flame retardants', 'Batteries', 'Semiconductors', 'Alloys'],
    color: '#9B59B6'
  },
  {
    number: 52, symbol: 'Te', name: 'Tellurium', atomicMass: 127.6, category: 'metalloid',
    electronConfiguration: '[Kr] 4d¹⁰ 5s² 5p⁴', electronegativity: 2.1, meltingPoint: 722, boilingPoint: 1261,
    density: 6.232, discoveryYear: 1783, group: 16, period: 5, block: 'p',
    description: 'Rare metalloid used in solar cells',
    uses: ['Solar cells', 'Thermoelectric devices', 'Alloys', 'Semiconductors'],
    color: '#9B59B6'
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
  // Period 6
  {
    number: 55, symbol: 'Cs', name: 'Cesium', atomicMass: 132.905, category: 'alkali-metal',
    electronConfiguration: '[Xe] 6s¹', electronegativity: 0.79, meltingPoint: 301, boilingPoint: 944,
    density: 1.873, discoveryYear: 1860, group: 1, period: 6, block: 's',
    description: 'Most reactive metal, used in atomic clocks',
    uses: ['Atomic clocks', 'Drilling fluids', 'Photoelectric cells'],
    color: '#FF6B6B'
  },
  {
    number: 56, symbol: 'Ba', name: 'Barium', atomicMass: 137.327, category: 'alkaline-earth-metal',
    electronConfiguration: '[Xe] 6s²', electronegativity: 0.89, meltingPoint: 1000, boilingPoint: 2170,
    density: 3.594, discoveryYear: 1808, group: 2, period: 6, block: 's',
    description: 'Produces green flames in fireworks',
    uses: ['Fireworks', 'Medical imaging', 'Drilling', 'Vacuum tubes'],
    color: '#FFD93D'
  },
  {
    number: 57, symbol: 'La', name: 'Lanthanum', atomicMass: 138.905, category: 'lanthanide',
    electronConfiguration: '[Xe] 5d¹ 6s²', electronegativity: 1.1, meltingPoint: 1193, boilingPoint: 3737,
    density: 6.145, discoveryYear: 1839, group: 3, period: 6, block: 'f',
    description: 'First of the lanthanides, used in optics',
    uses: ['Camera lenses', 'Hybrid car batteries', 'Catalysts', 'Lighting'],
    color: '#FFB6C1'
  },
  {
    number: 58, symbol: 'Ce', name: 'Cerium', atomicMass: 140.116, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹ 5d¹ 6s²', electronegativity: 1.12, meltingPoint: 1068, boilingPoint: 3716,
    density: 6.77, discoveryYear: 1803, group: 3, period: 6, block: 'f',
    description: 'Most abundant rare earth element',
    uses: ['Catalytic converters', 'Glass polishing', 'Self-cleaning ovens', 'Lighter flints'],
    color: '#FFB6C1'
  },
  {
    number: 59, symbol: 'Pr', name: 'Praseodymium', atomicMass: 140.908, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f³ 6s²', electronegativity: 1.13, meltingPoint: 1208, boilingPoint: 3793,
    density: 6.773, discoveryYear: 1885, group: 3, period: 6, block: 'f',
    description: 'Used to color glass green',
    uses: ['Glass coloring', 'Magnets', 'Aircraft engines', 'Welder goggles'],
    color: '#FFB6C1'
  },
  {
    number: 60, symbol: 'Nd', name: 'Neodymium', atomicMass: 144.242, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f⁴ 6s²', electronegativity: 1.14, meltingPoint: 1297, boilingPoint: 3347,
    density: 7.007, discoveryYear: 1885, group: 3, period: 6, block: 'f',
    description: 'Strongest permanent magnets',
    uses: ['Powerful magnets', 'Lasers', 'Electric motors', 'Headphones'],
    color: '#FFB6C1'
  },
  {
    number: 61, symbol: 'Pm', name: 'Promethium', atomicMass: 145, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f⁵ 6s²', electronegativity: 1.13, meltingPoint: 1315, boilingPoint: 3273,
    density: 7.26, discoveryYear: 1945, group: 3, period: 6, block: 'f',
    description: 'Radioactive rare earth, used in nuclear batteries',
    uses: ['Nuclear batteries', 'Luminous paint', 'Thickness gauges'],
    color: '#FFB6C1'
  },
  {
    number: 62, symbol: 'Sm', name: 'Samarium', atomicMass: 150.36, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f⁶ 6s²', electronegativity: 1.17, meltingPoint: 1345, boilingPoint: 2067,
    density: 7.52, discoveryYear: 1879, group: 3, period: 6, block: 'f',
    description: 'Used in samarium-cobalt magnets',
    uses: ['Permanent magnets', 'Cancer treatment', 'Nuclear reactors', 'Optical glass'],
    color: '#FFB6C1'
  },
  {
    number: 63, symbol: 'Eu', name: 'Europium', atomicMass: 151.964, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f⁷ 6s²', electronegativity: 1.2, meltingPoint: 1099, boilingPoint: 1802,
    density: 5.243, discoveryYear: 1901, group: 3, period: 6, block: 'f',
    description: 'Used in red phosphors for TVs',
    uses: ['Red phosphors', 'Euro banknote security', 'Lasers', 'Fluorescent lights'],
    color: '#FFB6C1'
  },
  {
    number: 64, symbol: 'Gd', name: 'Gadolinium', atomicMass: 157.25, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f⁷ 5d¹ 6s²', electronegativity: 1.2, meltingPoint: 1585, boilingPoint: 3546,
    density: 7.895, discoveryYear: 1880, group: 3, period: 6, block: 'f',
    description: 'Used in MRI contrast agents',
    uses: ['MRI contrast agents', 'Nuclear reactors', 'Magnets', 'X-ray tubes'],
    color: '#FFB6C1'
  },
  {
    number: 65, symbol: 'Tb', name: 'Terbium', atomicMass: 158.925, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f⁹ 6s²', electronegativity: 1.2, meltingPoint: 1629, boilingPoint: 3503,
    density: 8.229, discoveryYear: 1843, group: 3, period: 6, block: 'f',
    description: 'Green phosphor in displays',
    uses: ['Green phosphors', 'Fluorescent lamps', 'Magnets', 'Sonar'],
    color: '#FFB6C1'
  },
  {
    number: 66, symbol: 'Dy', name: 'Dysprosium', atomicMass: 162.5, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹⁰ 6s²', electronegativity: 1.22, meltingPoint: 1680, boilingPoint: 2840,
    density: 8.55, discoveryYear: 1886, group: 3, period: 6, block: 'f',
    description: 'Strongest magnetic at low temperatures',
    uses: ['Neodymium magnets', 'Nuclear reactors', 'Data storage', 'Lasers'],
    color: '#FFB6C1'
  },
  {
    number: 67, symbol: 'Ho', name: 'Holmium', atomicMass: 164.93, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹¹ 6s²', electronegativity: 1.23, meltingPoint: 1734, boilingPoint: 2993,
    density: 8.795, discoveryYear: 1878, group: 3, period: 6, block: 'f',
    description: 'Strongest magnetic properties of any element',
    uses: ['Magnets', 'Lasers', 'Nuclear reactors', 'Medical procedures'],
    color: '#FFB6C1'
  },
  {
    number: 68, symbol: 'Er', name: 'Erbium', atomicMass: 167.259, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹² 6s²', electronegativity: 1.24, meltingPoint: 1802, boilingPoint: 3141,
    density: 9.066, discoveryYear: 1843, group: 3, period: 6, block: 'f',
    description: 'Pink glass coloring, fiber optic amplifiers',
    uses: ['Fiber optic amplifiers', 'Pink glass', 'Lasers', 'Metallurgy'],
    color: '#FFB6C1'
  },
  {
    number: 69, symbol: 'Tm', name: 'Thulium', atomicMass: 168.934, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹³ 6s²', electronegativity: 1.25, meltingPoint: 1818, boilingPoint: 2223,
    density: 9.321, discoveryYear: 1879, group: 3, period: 6, block: 'f',
    description: 'Rarest naturally occurring lanthanide',
    uses: ['Portable X-ray machines', 'Lasers', 'High-temperature superconductors'],
    color: '#FFB6C1'
  },
  {
    number: 70, symbol: 'Yb', name: 'Ytterbium', atomicMass: 173.045, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹⁴ 6s²', electronegativity: 1.1, meltingPoint: 1097, boilingPoint: 1469,
    density: 6.965, discoveryYear: 1878, group: 3, period: 6, block: 'f',
    description: 'Used in stress gauges',
    uses: ['Stress gauges', 'Metallurgy', 'Fiber optic lasers', 'Atomic clocks'],
    color: '#FFB6C1'
  },
  {
    number: 71, symbol: 'Lu', name: 'Lutetium', atomicMass: 174.967, category: 'lanthanide',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹ 6s²', electronegativity: 1.27, meltingPoint: 1925, boilingPoint: 3675,
    density: 9.84, discoveryYear: 1907, group: 3, period: 6, block: 'd',
    description: 'Last of the lanthanides, used in PET scanners',
    uses: ['PET scanners', 'Catalysts', 'LED phosphors', 'Dating meteorites'],
    color: '#FFB6C1'
  },
  {
    number: 72, symbol: 'Hf', name: 'Hafnium', atomicMass: 178.49, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d² 6s²', electronegativity: 1.3, meltingPoint: 2506, boilingPoint: 4876,
    density: 13.31, discoveryYear: 1923, group: 4, period: 6, block: 'd',
    description: 'Used in nuclear control rods',
    uses: ['Nuclear control rods', 'Plasma cutting', 'Semiconductors', 'Alloys'],
    color: '#6BCB77'
  },
  {
    number: 73, symbol: 'Ta', name: 'Tantalum', atomicMass: 180.948, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d³ 6s²', electronegativity: 1.5, meltingPoint: 3290, boilingPoint: 5731,
    density: 16.654, discoveryYear: 1802, group: 5, period: 6, block: 'd',
    description: 'Highly corrosion resistant, used in capacitors',
    uses: ['Capacitors', 'Surgical instruments', 'Aircraft parts', 'Chemical equipment'],
    color: '#6BCB77'
  },
  {
    number: 74, symbol: 'W', name: 'Tungsten', atomicMass: 183.84, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d⁴ 6s²', electronegativity: 2.36, meltingPoint: 3695, boilingPoint: 5828,
    density: 19.25, discoveryYear: 1783, group: 6, period: 6, block: 'd',
    description: 'Highest melting point of all metals',
    uses: ['Light bulb filaments', 'Cutting tools', 'Electrodes', 'Radiation shielding'],
    color: '#6BCB77'
  },
  {
    number: 75, symbol: 'Re', name: 'Rhenium', atomicMass: 186.207, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d⁵ 6s²', electronegativity: 1.9, meltingPoint: 3459, boilingPoint: 5869,
    density: 21.02, discoveryYear: 1925, group: 7, period: 6, block: 'd',
    description: 'Last stable element discovered',
    uses: ['Jet engine turbines', 'Catalysts', 'Thermocouples', 'Rocket nozzles'],
    color: '#6BCB77'
  },
  {
    number: 76, symbol: 'Os', name: 'Osmium', atomicMass: 190.23, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d⁶ 6s²', electronegativity: 2.2, meltingPoint: 3306, boilingPoint: 5285,
    density: 22.587, discoveryYear: 1803, group: 8, period: 6, block: 'd',
    description: 'Densest naturally occurring element',
    uses: ['Fountain pen tips', 'Electrical contacts', 'Fingerprint detection', 'Alloys'],
    color: '#6BCB77'
  },
  {
    number: 77, symbol: 'Ir', name: 'Iridium', atomicMass: 192.217, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d⁷ 6s²', electronegativity: 2.2, meltingPoint: 2719, boilingPoint: 4701,
    density: 22.562, discoveryYear: 1803, group: 9, period: 6, block: 'd',
    description: 'Most corrosion resistant metal',
    uses: ['Spark plugs', 'Crucibles', 'Electrical contacts', 'Fountain pen tips'],
    color: '#6BCB77'
  },
  {
    number: 78, symbol: 'Pt', name: 'Platinum', atomicMass: 195.084, category: 'transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d⁹ 6s¹', electronegativity: 2.28, meltingPoint: 2041, boilingPoint: 4098,
    density: 21.45, discoveryYear: 1735, group: 10, period: 6, block: 'd',
    description: 'Precious metal used in jewelry and catalysts',
    uses: ['Jewelry', 'Catalytic converters', 'Cancer drugs', 'Fuel cells'],
    color: '#6BCB77'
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
    number: 81, symbol: 'Tl', name: 'Thallium', atomicMass: 204.38, category: 'post-transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', electronegativity: 1.62, meltingPoint: 577, boilingPoint: 1746,
    density: 11.85, discoveryYear: 1861, group: 13, period: 6, block: 'p',
    description: 'Highly toxic, formerly used in rat poison',
    uses: ['Medical imaging', 'Electronics', 'Infrared detectors', 'Semiconductors'],
    color: '#4D96FF'
  },
  {
    number: 82, symbol: 'Pb', name: 'Lead', atomicMass: 207.2, category: 'post-transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', electronegativity: 2.33, meltingPoint: 600, boilingPoint: 2022,
    density: 11.342, discoveryYear: -7000, group: 14, period: 6, block: 'p',
    description: 'Dense toxic metal, once widely used',
    uses: ['Batteries', 'Radiation shielding', 'Ammunition', 'Construction'],
    color: '#4D96FF'
  },
  {
    number: 83, symbol: 'Bi', name: 'Bismuth', atomicMass: 208.98, category: 'post-transition-metal',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', electronegativity: 2.02, meltingPoint: 544, boilingPoint: 1837,
    density: 9.807, discoveryYear: 1753, group: 15, period: 6, block: 'p',
    description: 'Forms beautiful rainbow crystals',
    uses: ['Pharmaceuticals', 'Cosmetics', 'Fire sprinklers', 'Alloys'],
    color: '#4D96FF'
  },
  {
    number: 84, symbol: 'Po', name: 'Polonium', atomicMass: 209, category: 'metalloid',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', electronegativity: 2.0, meltingPoint: 527, boilingPoint: 1235,
    density: 9.32, discoveryYear: 1898, group: 16, period: 6, block: 'p',
    description: 'Highly radioactive, discovered by Marie Curie',
    uses: ['Nuclear research', 'Static eliminators', 'Heat source'],
    color: '#9B59B6'
  },
  {
    number: 85, symbol: 'At', name: 'Astatine', atomicMass: 210, category: 'halogen',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', electronegativity: 2.2, meltingPoint: 575, boilingPoint: 610,
    density: 7.0, discoveryYear: 1940, group: 17, period: 6, block: 'p',
    description: 'Rarest naturally occurring element',
    uses: ['Cancer treatment research', 'Nuclear medicine'],
    color: '#FFA07A'
  },
  {
    number: 86, symbol: 'Rn', name: 'Radon', atomicMass: 222, category: 'noble-gas',
    electronConfiguration: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', meltingPoint: 202, boilingPoint: 211,
    density: 0.00973, discoveryYear: 1900, group: 18, period: 6, block: 'p',
    description: 'Radioactive noble gas, health hazard in buildings',
    uses: ['Cancer treatment', 'Earthquake prediction', 'Health hazard studies'],
    color: '#E0BBE4'
  },
  // Period 7
  {
    number: 87, symbol: 'Fr', name: 'Francium', atomicMass: 223, category: 'alkali-metal',
    electronConfiguration: '[Rn] 7s¹', electronegativity: 0.7, meltingPoint: 300, boilingPoint: 950,
    density: 1.87, discoveryYear: 1939, group: 1, period: 7, block: 's',
    description: 'Most unstable naturally occurring element',
    uses: ['Scientific research only'],
    color: '#FF6B6B'
  },
  {
    number: 88, symbol: 'Ra', name: 'Radium', atomicMass: 226, category: 'alkaline-earth-metal',
    electronConfiguration: '[Rn] 7s²', electronegativity: 0.9, meltingPoint: 973, boilingPoint: 2010,
    density: 5.5, discoveryYear: 1898, group: 2, period: 7, block: 's',
    description: 'Discovered by Marie and Pierre Curie',
    uses: ['Cancer treatment', 'Luminous paint (historical)', 'Research'],
    color: '#FFD93D'
  },
  {
    number: 89, symbol: 'Ac', name: 'Actinium', atomicMass: 227, category: 'actinide',
    electronConfiguration: '[Rn] 6d¹ 7s²', electronegativity: 1.1, meltingPoint: 1323, boilingPoint: 3471,
    density: 10.07, discoveryYear: 1899, group: 3, period: 7, block: 'f',
    description: 'First of the actinides',
    uses: ['Cancer treatment', 'Neutron source', 'Research'],
    color: '#DDA15E'
  },
  {
    number: 90, symbol: 'Th', name: 'Thorium', atomicMass: 232.038, category: 'actinide',
    electronConfiguration: '[Rn] 6d² 7s²', electronegativity: 1.3, meltingPoint: 2023, boilingPoint: 5061,
    density: 11.72, discoveryYear: 1829, group: 3, period: 7, block: 'f',
    description: 'Potential nuclear fuel alternative',
    uses: ['Nuclear reactors', 'Gas mantles', 'Welding electrodes', 'Lenses'],
    color: '#DDA15E'
  },
  {
    number: 91, symbol: 'Pa', name: 'Protactinium', atomicMass: 231.036, category: 'actinide',
    electronConfiguration: '[Rn] 5f² 6d¹ 7s²', electronegativity: 1.5, meltingPoint: 1841, boilingPoint: 4300,
    density: 15.37, discoveryYear: 1913, group: 3, period: 7, block: 'f',
    description: 'Rare radioactive element',
    uses: ['Scientific research'],
    color: '#DDA15E'
  },
  {
    number: 92, symbol: 'U', name: 'Uranium', atomicMass: 238.029, category: 'actinide',
    electronConfiguration: '[Rn] 5f³ 6d¹ 7s²', electronegativity: 1.38, meltingPoint: 1405, boilingPoint: 4404,
    density: 18.95, discoveryYear: 1789, group: 3, period: 7, block: 'f',
    description: 'Primary nuclear fuel, very dense',
    uses: ['Nuclear power', 'Nuclear weapons', 'Radiation shielding', 'Dating rocks'],
    color: '#DDA15E'
  },
  {
    number: 93, symbol: 'Np', name: 'Neptunium', atomicMass: 237, category: 'actinide',
    electronConfiguration: '[Rn] 5f⁴ 6d¹ 7s²', electronegativity: 1.36, meltingPoint: 917, boilingPoint: 4273,
    density: 20.45, discoveryYear: 1940, group: 3, period: 7, block: 'f',
    description: 'First transuranium element discovered',
    uses: ['Nuclear research', 'Neutron detectors'],
    color: '#DDA15E'
  },
  {
    number: 94, symbol: 'Pu', name: 'Plutonium', atomicMass: 244, category: 'actinide',
    electronConfiguration: '[Rn] 5f⁶ 7s²', electronegativity: 1.28, meltingPoint: 912, boilingPoint: 3501,
    density: 19.84, discoveryYear: 1940, group: 3, period: 7, block: 'f',
    description: 'Used in nuclear weapons and power',
    uses: ['Nuclear weapons', 'Nuclear reactors', 'RTG power sources', 'Pacemakers (historical)'],
    color: '#DDA15E'
  },
  {
    number: 95, symbol: 'Am', name: 'Americium', atomicMass: 243, category: 'actinide',
    electronConfiguration: '[Rn] 5f⁷ 7s²', electronegativity: 1.3, meltingPoint: 1449, boilingPoint: 2880,
    density: 13.69, discoveryYear: 1944, group: 3, period: 7, block: 'f',
    description: 'Used in smoke detectors',
    uses: ['Smoke detectors', 'Neutron source', 'Medical research'],
    color: '#DDA15E'
  },
  {
    number: 96, symbol: 'Cm', name: 'Curium', atomicMass: 247, category: 'actinide',
    electronConfiguration: '[Rn] 5f⁷ 6d¹ 7s²', electronegativity: 1.3, meltingPoint: 1613, boilingPoint: 3383,
    density: 13.51, discoveryYear: 1944, group: 3, period: 7, block: 'f',
    description: 'Named after Marie and Pierre Curie',
    uses: ['Space exploration power', 'Scientific research'],
    color: '#DDA15E'
  },
  {
    number: 97, symbol: 'Bk', name: 'Berkelium', atomicMass: 247, category: 'actinide',
    electronConfiguration: '[Rn] 5f⁹ 7s²', electronegativity: 1.3, meltingPoint: 1259, boilingPoint: 2900,
    density: 14.79, discoveryYear: 1949, group: 3, period: 7, block: 'f',
    description: 'Named after Berkeley, California',
    uses: ['Scientific research only'],
    color: '#DDA15E'
  },
  {
    number: 98, symbol: 'Cf', name: 'Californium', atomicMass: 251, category: 'actinide',
    electronConfiguration: '[Rn] 5f¹⁰ 7s²', electronegativity: 1.3, meltingPoint: 1173, boilingPoint: 1743,
    density: 15.1, discoveryYear: 1950, group: 3, period: 7, block: 'f',
    description: 'Powerful neutron emitter',
    uses: ['Cancer treatment', 'Metal detection', 'Oil well analysis', 'Neutron source'],
    color: '#DDA15E'
  },
  {
    number: 99, symbol: 'Es', name: 'Einsteinium', atomicMass: 252, category: 'actinide',
    electronConfiguration: '[Rn] 5f¹¹ 7s²', electronegativity: 1.3, meltingPoint: 1133, boilingPoint: 1269,
    density: 8.84, discoveryYear: 1952, group: 3, period: 7, block: 'f',
    description: 'Named after Albert Einstein',
    uses: ['Scientific research only'],
    color: '#DDA15E'
  },
  {
    number: 100, symbol: 'Fm', name: 'Fermium', atomicMass: 257, category: 'actinide',
    electronConfiguration: '[Rn] 5f¹² 7s²', electronegativity: 1.3, meltingPoint: 1800, boilingPoint: 3000,
    density: 9.7, discoveryYear: 1952, group: 3, period: 7, block: 'f',
    description: 'Named after Enrico Fermi',
    uses: ['Scientific research only'],
    color: '#DDA15E'
  },
  {
    number: 101, symbol: 'Md', name: 'Mendelevium', atomicMass: 258, category: 'actinide',
    electronConfiguration: '[Rn] 5f¹³ 7s²', electronegativity: 1.3, meltingPoint: 1100, boilingPoint: 1500,
    density: 10.3, discoveryYear: 1955, group: 3, period: 7, block: 'f',
    description: 'Named after Dmitri Mendeleev',
    uses: ['Scientific research only'],
    color: '#DDA15E'
  },
  {
    number: 102, symbol: 'No', name: 'Nobelium', atomicMass: 259, category: 'actinide',
    electronConfiguration: '[Rn] 5f¹⁴ 7s²', electronegativity: 1.3, meltingPoint: 1100, boilingPoint: 1500,
    density: 9.9, discoveryYear: 1958, group: 3, period: 7, block: 'f',
    description: 'Named after Alfred Nobel',
    uses: ['Scientific research only'],
    color: '#DDA15E'
  },
  {
    number: 103, symbol: 'Lr', name: 'Lawrencium', atomicMass: 262, category: 'actinide',
    electronConfiguration: '[Rn] 5f¹⁴ 7s² 7p¹', electronegativity: 1.3, meltingPoint: 1900, boilingPoint: 2100,
    density: 15.6, discoveryYear: 1961, group: 3, period: 7, block: 'd',
    description: 'Last actinide element',
    uses: ['Scientific research only'],
    color: '#DDA15E'
  },
  // Transactinides (Period 7 continuation)
  {
    number: 104, symbol: 'Rf', name: 'Rutherfordium', atomicMass: 267, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d² 7s²', meltingPoint: 2400, boilingPoint: 5800,
    density: 23.2, discoveryYear: 1964, group: 4, period: 7, block: 'd',
    description: 'Named after Ernest Rutherford',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 105, symbol: 'Db', name: 'Dubnium', atomicMass: 268, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d³ 7s²', meltingPoint: 2500, boilingPoint: 5800,
    density: 29.3, discoveryYear: 1967, group: 5, period: 7, block: 'd',
    description: 'Named after Dubna, Russia',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 106, symbol: 'Sg', name: 'Seaborgium', atomicMass: 271, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d⁴ 7s²', meltingPoint: 2600, boilingPoint: 5800,
    density: 35.0, discoveryYear: 1974, group: 6, period: 7, block: 'd',
    description: 'Named after Glenn Seaborg',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 107, symbol: 'Bh', name: 'Bohrium', atomicMass: 270, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d⁵ 7s²', meltingPoint: 2700, boilingPoint: 5800,
    density: 37.1, discoveryYear: 1981, group: 7, period: 7, block: 'd',
    description: 'Named after Niels Bohr',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 108, symbol: 'Hs', name: 'Hassium', atomicMass: 277, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d⁶ 7s²', meltingPoint: 2800, boilingPoint: 5800,
    density: 40.7, discoveryYear: 1984, group: 8, period: 7, block: 'd',
    description: 'Named after Hesse, Germany',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 109, symbol: 'Mt', name: 'Meitnerium', atomicMass: 278, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d⁷ 7s²', meltingPoint: 2900, boilingPoint: 5800,
    density: 37.4, discoveryYear: 1982, group: 9, period: 7, block: 'd',
    description: 'Named after Lise Meitner',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 110, symbol: 'Ds', name: 'Darmstadtium', atomicMass: 281, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d⁸ 7s²', meltingPoint: 3000, boilingPoint: 5800,
    density: 34.8, discoveryYear: 1994, group: 10, period: 7, block: 'd',
    description: 'Named after Darmstadt, Germany',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 111, symbol: 'Rg', name: 'Roentgenium', atomicMass: 282, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d⁹ 7s²', meltingPoint: 3100, boilingPoint: 5800,
    density: 28.7, discoveryYear: 1994, group: 11, period: 7, block: 'd',
    description: 'Named after Wilhelm Röntgen',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 112, symbol: 'Cn', name: 'Copernicium', atomicMass: 285, category: 'transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s²', meltingPoint: 283, boilingPoint: 340,
    density: 23.7, discoveryYear: 1996, group: 12, period: 7, block: 'd',
    description: 'Named after Nicolaus Copernicus',
    uses: ['Scientific research only'],
    color: '#6BCB77'
  },
  {
    number: 113, symbol: 'Nh', name: 'Nihonium', atomicMass: 286, category: 'post-transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', meltingPoint: 700, boilingPoint: 1400,
    density: 16.0, discoveryYear: 2003, group: 13, period: 7, block: 'p',
    description: 'Named after Japan (Nihon)',
    uses: ['Scientific research only'],
    color: '#4D96FF'
  },
  {
    number: 114, symbol: 'Fl', name: 'Flerovium', atomicMass: 289, category: 'post-transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', meltingPoint: 200, boilingPoint: 380,
    density: 14.0, discoveryYear: 1998, group: 14, period: 7, block: 'p',
    description: 'Named after Flerov Laboratory',
    uses: ['Scientific research only'],
    color: '#4D96FF'
  },
  {
    number: 115, symbol: 'Mc', name: 'Moscovium', atomicMass: 290, category: 'post-transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', meltingPoint: 700, boilingPoint: 1400,
    density: 13.5, discoveryYear: 2003, group: 15, period: 7, block: 'p',
    description: 'Named after Moscow region',
    uses: ['Scientific research only'],
    color: '#4D96FF'
  },
  {
    number: 116, symbol: 'Lv', name: 'Livermorium', atomicMass: 293, category: 'post-transition-metal',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', meltingPoint: 700, boilingPoint: 1100,
    density: 12.9, discoveryYear: 2000, group: 16, period: 7, block: 'p',
    description: 'Named after Lawrence Livermore Lab',
    uses: ['Scientific research only'],
    color: '#4D96FF'
  },
  {
    number: 117, symbol: 'Ts', name: 'Tennessine', atomicMass: 294, category: 'halogen',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', meltingPoint: 700, boilingPoint: 883,
    density: 7.2, discoveryYear: 2010, group: 17, period: 7, block: 'p',
    description: 'Named after Tennessee',
    uses: ['Scientific research only'],
    color: '#FFA07A'
  },
  {
    number: 118, symbol: 'Og', name: 'Oganesson', atomicMass: 294, category: 'noble-gas',
    electronConfiguration: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', meltingPoint: 325, boilingPoint: 450,
    density: 13.65, discoveryYear: 2002, group: 18, period: 7, block: 'p',
    description: 'Heaviest known element, named after Yuri Oganessian',
    uses: ['Scientific research only'],
    color: '#E0BBE4'
  }
];

export function getElementBySymbol(symbol: string): Element | undefined {
  return elements.find((el) => el.symbol.toLowerCase() === symbol.toLowerCase());
}

export function getElementByNumber(number: number): Element | undefined {
  return elements.find((el) => el.number === number);
}

export function getElementsByCategory(category: string): Element[] {
  return elements.filter((el) => el.category === category);
}

export function searchElements(query: string): Element[] {
  const lowerQuery = query.toLowerCase();
  return elements.filter(
    (el) =>
      el.name.toLowerCase().includes(lowerQuery) ||
      el.symbol.toLowerCase().includes(lowerQuery) ||
      el.description.toLowerCase().includes(lowerQuery)
  );
}
