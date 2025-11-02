export interface Element {
  number: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: ElementCategory;
  electronConfiguration: string;
  electronegativity?: number;
  meltingPoint?: number; // Kelvin
  boilingPoint?: number; // Kelvin
  density?: number; // g/cm³
  discoveryYear?: number;
  group: number;
  period: number;
  block: string;
  description: string;
  uses: string[];
  color: string; // For visualization
}

export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export const categoryColors: Record<ElementCategory, string> = {
  'alkali-metal': '#FF6B6B',
  'alkaline-earth-metal': '#FFD93D',
  'transition-metal': '#6BCB77',
  'post-transition-metal': '#4D96FF',
  'metalloid': '#9B59B6',
  'nonmetal': '#95E1D3',
  'halogen': '#FFA07A',
  'noble-gas': '#E0BBE4',
  'lanthanide': '#FFB6C1',
  'actinide': '#DDA15E',
};

export const categoryNames: Record<ElementCategory, string> = {
  'alkali-metal': 'Alkali Metal',
  'alkaline-earth-metal': 'Alkaline Earth Metal',
  'transition-metal': 'Transition Metal',
  'post-transition-metal': 'Post-Transition Metal',
  'metalloid': 'Metalloid',
  'nonmetal': 'Nonmetal',
  'halogen': 'Halogen',
  'noble-gas': 'Noble Gas',
  'lanthanide': 'Lanthanide',
  'actinide': 'Actinide',
};
