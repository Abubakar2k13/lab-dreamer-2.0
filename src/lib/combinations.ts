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
  // Chemistry + Chemistry
  'hydrogen-oxygen': {
    success: true,
    explosive: true,
    result: { name: 'Water', description: 'H₂O formed with explosive energy!', emoji: '💧' }
  },
  'sodium-chlorine': {
    success: true,
    explosive: true,
    result: { name: 'Salt', description: 'Table salt (NaCl) created!', emoji: '🧂' }
  },
  'carbon-oxygen': {
    success: true,
    result: { name: 'Carbon Dioxide', description: 'CO₂ gas produced', emoji: '💨' }
  },
  'hydrogen-carbon': {
    success: true,
    result: { name: 'Methane', description: 'CH₄ hydrocarbon formed', emoji: '⛽' }
  },
  'iron-oxygen': {
    success: true,
    result: { name: 'Rust', description: 'Iron oxide created', emoji: '🦀' }
  },
  
  // Chemistry + Physics
  'hydrogen-electricity': {
    success: true,
    explosive: true,
    result: { name: 'Plasma', description: 'Ionized hydrogen plasma!', emoji: '⚡' }
  },
  'water-heat': {
    success: true,
    result: { name: 'Steam', description: 'Water vapor produced', emoji: '♨️' }
  },
  'carbon-pressure': {
    success: true,
    result: { name: 'Diamond', description: 'High pressure carbon crystal!', emoji: '💎' }
  },
  'uranium-neutron': {
    success: true,
    explosive: true,
    result: { name: 'Nuclear Fission', description: 'Chain reaction initiated!', emoji: '☢️' }
  },
  
  // Chemistry + Biology
  'oxygen-mitochondria': {
    success: true,
    result: { name: 'ATP', description: 'Cellular energy produced!', emoji: '⚡' }
  },
  'carbon-photosynthesis': {
    success: true,
    result: { name: 'Glucose', description: 'Sugar molecule created', emoji: '🍬' }
  },
  'nitrogen-bacteria': {
    success: true,
    result: { name: 'Nitrogen Fixation', description: 'Usable nitrogen compounds', emoji: '🌱' }
  },
  'water-cell': {
    success: true,
    result: { name: 'Hydrated Cell', description: 'Living cell with water', emoji: '💧' }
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
  'enzyme-substrate': {
    success: true,
    result: { name: 'Product', description: 'Enzymatic reaction complete', emoji: '⚗️' }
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
