export type CombinableItem = {
  id: string;
  name: string;
  type: 'element' | 'physics' | 'biology';
  emoji?: string;
};

export type CombinationResult = {
  success: boolean;
  explosive?: boolean;
  result?: {
    name: string;
    description: string;
    emoji?: string;
  };
};

// Predefined successful combinations
export const combinations: Record<string, CombinationResult> = {
  // HIGHLY REACTIVE - Alkali metals with water (EXPLOSIVE!)
  'sodium-water': {
    success: true,
    explosive: true,
    result: { name: 'Violent Explosion!', description: 'Sodium reacts violently with water, producing hydrogen gas and sodium hydroxide. The reaction ignites the hydrogen, creating flames and explosions! Never try without safety equipment.', emoji: '💥🔥' }
  },
  'potassium-water': {
    success: true,
    explosive: true,
    result: { name: 'Extreme Explosion!', description: 'Potassium reacts even more violently than sodium with water! Purple flames and violent explosions. Extremely dangerous!', emoji: '💥💜' }
  },
  'lithium-water': {
    success: true,
    explosive: true,
    result: { name: 'Fizzing Reaction', description: 'Lithium reacts with water less violently than sodium/potassium, but still produces hydrogen gas and heat. Floats and fizzes vigorously.', emoji: '🫧💨' }
  },
  
  // Chemistry + Chemistry
  'hydrogen-oxygen': {
    success: true,
    explosive: true,
    result: { name: 'Water Formation', description: 'H₂O formed with explosive energy release! This is how the Hindenburg exploded.', emoji: '💧💥' }
  },
  'sodium-chlorine': {
    success: true,
    explosive: true,
    result: { name: 'Table Salt', description: 'Sodium metal + Chlorine gas = Table salt (NaCl) with bright yellow light!', emoji: '🧂✨' }
  },
  'carbon-oxygen': {
    success: true,
    result: { name: 'Carbon Dioxide', description: 'CO₂ gas produced - what we exhale!', emoji: '💨' }
  },
  'hydrogen-carbon': {
    success: true,
    result: { name: 'Methane', description: 'CH₄ hydrocarbon - natural gas!', emoji: '⛽' }
  },
  'iron-oxygen': {
    success: true,
    result: { name: 'Rust', description: 'Iron oxide (Fe₂O₃) - oxidation in action!', emoji: '🦀' }
  },
  'magnesium-oxygen': {
    success: true,
    explosive: true,
    result: { name: 'Brilliant White Flash!', description: 'Magnesium burns with intense white light, producing MgO. Used in fireworks!', emoji: '✨💥' }
  },
  'acetic-acid-sodium-bicarbonate': {
    success: true,
    explosive: true,
    result: { name: 'Volcano Eruption!', description: 'Vinegar + Baking soda = CO₂ eruption! Classic science experiment.', emoji: '🌋💨' }
  },
  'ammonia-hydrochloric-acid': {
    success: true,
    result: { name: 'White Smoke', description: 'NH₃ + HCl = Dense white clouds of ammonium chloride!', emoji: '☁️💨' }
  },
  'calcium-carbonate-hydrochloric-acid': {
    success: true,
    result: { name: 'Fizzing Bubbles', description: 'Limestone dissolves producing CO₂ bubbles!', emoji: '🫧' }
  },
  'iron-sulfur': {
    success: true,
    result: { name: 'Iron Sulfide', description: 'When heated, forms black FeS with red-hot glow!', emoji: '🔥⚫' }
  },
  'copper-sulfuric-acid': {
    success: true,
    result: { name: 'Copper Sulfate', description: 'Beautiful blue solution of CuSO₄!', emoji: '💙' }
  },
  'zinc-hydrochloric-acid': {
    success: true,
    explosive: true,
    result: { name: 'Hydrogen Gas', description: 'Zinc dissolves producing H₂ gas bubbles!', emoji: '🫧⚡' }
  },
  
  // Chemistry + Physics
  'hydrogen-electricity': {
    success: true,
    explosive: true,
    result: { name: 'Hydrogen Plasma', description: 'Electric discharge ionizes hydrogen creating plasma!', emoji: '⚡💥' }
  },
  'water-heat': {
    success: true,
    result: { name: 'Steam Formation', description: 'Phase transition: liquid water → water vapor at 100°C', emoji: '♨️' }
  },
  'water-electricity': {
    success: true,
    result: { name: 'Electrolysis', description: 'Water splits into H₂ and O₂ gases using electric current!', emoji: '⚡💧' }
  },
  'salt-water': {
    success: true,
    result: { name: 'Saltwater Solution', description: 'Conductive electrolyte solution - essential for life!', emoji: '🌊🧂' }
  },
  'carbon-pressure': {
    success: true,
    result: { name: 'Diamond', description: 'Extreme pressure transforms carbon into diamond crystals!', emoji: '💎' }
  },
  'uranium-neutron': {
    success: true,
    explosive: true,
    result: { name: 'Nuclear Fission', description: 'Neutron bombardment splits uranium, releasing massive energy!', emoji: '☢️💥' }
  },
  'copper-electricity': {
    success: true,
    result: { name: 'Electric Current', description: 'Copper conducts electricity excellently - used in all wiring!', emoji: '⚡🔌' }
  },
  'iron-magnetism': {
    success: true,
    result: { name: 'Magnetic Material', description: 'Iron is ferromagnetic - becomes magnetized!', emoji: '🧲' }
  },
  'ice-salt': {
    success: true,
    result: { name: 'Freezing Point Depression', description: 'Salt lowers ice temperature below 0°C - makes ice cream!', emoji: '🧊❄️' }
  },
  
  // Chemistry + Biology (Biochemistry)
  'oxygen-mitochondria': {
    success: true,
    result: { name: 'Cellular Respiration', description: 'Mitochondria use O₂ to produce ATP energy - powerhouse of cell!', emoji: '⚡🔋' }
  },
  'glucose-oxygen': {
    success: true,
    result: { name: 'ATP Production', description: 'C₆H₁₂O₆ + O₂ → ATP + CO₂ + H₂O - how we get energy from food!', emoji: '🍬⚡' }
  },
  'carbon-dioxide-chloroplast': {
    success: true,
    result: { name: 'Photosynthesis', description: 'CO₂ + H₂O + Light → Glucose + O₂ in chloroplasts!', emoji: '🌱☀️' }
  },
  'nitrogen-bacteria': {
    success: true,
    result: { name: 'Nitrogen Fixation', description: 'Bacteria convert N₂ into usable nitrogen compounds for plants!', emoji: '🌱🦠' }
  },
  'water-cell': {
    success: true,
    result: { name: 'Cell Hydration', description: 'Water is essential - cells are 70% water!', emoji: '💧' }
  },
  'water-dna': {
    success: true,
    result: { name: 'DNA Hydration Shell', description: 'Water stabilizes DNA double helix structure!', emoji: '💧🧬' }
  },
  'enzyme-substrate': {
    success: true,
    result: { name: 'Catalysis', description: 'Enzyme speeds up reaction by binding substrate!', emoji: '⚗️⚡' }
  },
  'oxygen-hemoglobin': {
    success: true,
    result: { name: 'Oxygen Transport', description: 'Hemoglobin carries O₂ through bloodstream!', emoji: '🩸' }
  },
  
  // Physics + Physics
  'electricity-magnetism': {
    success: true,
    result: { name: 'Electromagnetic Wave', description: 'Light and radio waves!', emoji: '📡' }
  },
  'force-motion': {
    success: true,
    result: { name: 'Acceleration', description: 'F = ma in action!', emoji: '🚀' }
  },
  'light-mirror': {
    success: true,
    result: { name: 'Reflection', description: 'Light bounces back', emoji: '✨' }
  },
  'heat-cold': {
    success: true,
    explosive: true,
    result: { name: 'Thermal Shock', description: 'Materials crack from temperature change!', emoji: '💥' }
  },
  
  // Physics + Biology
  'electricity-neuron': {
    success: true,
    result: { name: 'Neural Signal', description: 'Brain activity!', emoji: '🧠' }
  },
  'light-chloroplast': {
    success: true,
    result: { name: 'Photosynthesis', description: 'Energy from sunlight', emoji: '🌞' }
  },
  'pressure-cell': {
    success: true,
    explosive: true,
    result: { name: 'Cell Lysis', description: 'Cell membrane ruptures!', emoji: '💥' }
  },
  'heat-enzyme': {
    success: true,
    result: { name: 'Catalysis', description: 'Reaction speed increased', emoji: '⚡' }
  },
  
  // Biology + Biology
  'bacteria-virus': {
    success: true,
    explosive: true,
    result: { name: 'Infection', description: 'Viral replication!', emoji: '🦠' }
  },
  'dna-rna': {
    success: true,
    result: { name: 'Protein Synthesis', description: 'Gene expression', emoji: '🧬' }
  },
  'cell-cell': {
    success: true,
    result: { name: 'Tissue', description: 'Organized cell structure', emoji: '🧫' }
  },
  'dna-enzyme': {
    success: true,
    result: { name: 'DNA Replication', description: 'DNA polymerase copies genetic material!', emoji: '🧬' }
  },
  'atp-muscle': {
    success: true,
    result: { name: 'Muscle Contraction', description: 'ATP powers muscle movement!', emoji: '💪' }
  },
};

export function getCombinationKey(item1: string, item2: string): string {
  const normalized1 = item1.toLowerCase().replace(/\s+/g, '-');
  const normalized2 = item2.toLowerCase().replace(/\s+/g, '-');
  return [normalized1, normalized2].sort().join('-');
}

export function checkCombination(item1: CombinableItem, item2: CombinableItem): CombinationResult {
  const key = getCombinationKey(item1.name, item2.name);
  return combinations[key] || { success: false };
}
