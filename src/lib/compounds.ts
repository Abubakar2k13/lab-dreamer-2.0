export interface Compound {
  id: string;
  name: string;
  formula: string;
  description: string;
  uses: string[];
  emoji: string;
}

export const compounds: Compound[] = [
  {
    id: 'water',
    name: 'Water',
    formula: 'H₂O',
    description: 'Essential for all life, universal solvent',
    uses: ['Drinking', 'Cleaning', 'Chemical reactions', 'Temperature regulation'],
    emoji: '💧'
  },
  {
    id: 'salt',
    name: 'Salt',
    formula: 'NaCl',
    description: 'Sodium chloride, common table salt',
    uses: ['Food seasoning', 'Preservation', 'Chemical synthesis', 'De-icing'],
    emoji: '🧂'
  },
  {
    id: 'carbon-dioxide',
    name: 'Carbon Dioxide',
    formula: 'CO₂',
    description: 'Colorless gas produced by respiration',
    uses: ['Photosynthesis', 'Carbonated drinks', 'Fire extinguishers', 'Dry ice'],
    emoji: '💨'
  },
  {
    id: 'ammonia',
    name: 'Ammonia',
    formula: 'NH₃',
    description: 'Pungent gas used in fertilizers',
    uses: ['Fertilizers', 'Cleaning products', 'Refrigerant', 'Chemical synthesis'],
    emoji: '🧪'
  },
  {
    id: 'methane',
    name: 'Methane',
    formula: 'CH₄',
    description: 'Simplest hydrocarbon, natural gas',
    uses: ['Fuel', 'Heating', 'Electricity generation', 'Chemical feedstock'],
    emoji: '⛽'
  },
  {
    id: 'glucose',
    name: 'Glucose',
    formula: 'C₆H₁₂O₆',
    description: 'Simple sugar, primary energy source',
    uses: ['Energy metabolism', 'Food sweetener', 'IV solutions', 'Fermentation'],
    emoji: '🍬'
  },
  {
    id: 'ethanol',
    name: 'Ethanol',
    formula: 'C₂H₅OH',
    description: 'Alcohol found in beverages',
    uses: ['Beverages', 'Fuel', 'Solvent', 'Disinfectant'],
    emoji: '🍷'
  },
  {
    id: 'acetic-acid',
    name: 'Acetic Acid',
    formula: 'CH₃COOH',
    description: 'Main component of vinegar',
    uses: ['Vinegar', 'Food preservation', 'Chemical synthesis', 'Cleaning'],
    emoji: '🧴'
  },
  {
    id: 'sulfuric-acid',
    name: 'Sulfuric Acid',
    formula: 'H₂SO₄',
    description: 'Strong acid used in industry',
    uses: ['Fertilizer production', 'Battery acid', 'Chemical manufacturing', 'Ore processing'],
    emoji: '⚗️'
  },
  {
    id: 'hydrochloric-acid',
    name: 'Hydrochloric Acid',
    formula: 'HCl',
    description: 'Strong acid found in stomach',
    uses: ['Digestion', 'Metal cleaning', 'pH adjustment', 'Chemical synthesis'],
    emoji: '🧪'
  },
  {
    id: 'hydrogen-peroxide',
    name: 'Hydrogen Peroxide',
    formula: 'H₂O₂',
    description: 'Mild antiseptic and bleaching agent',
    uses: ['Disinfectant', 'Bleaching', 'Rocket fuel', 'Water treatment'],
    emoji: '💊'
  },
  {
    id: 'sodium-bicarbonate',
    name: 'Sodium Bicarbonate',
    formula: 'NaHCO₃',
    description: 'Baking soda, common household chemical',
    uses: ['Baking', 'Antacid', 'Cleaning', 'Fire extinguisher'],
    emoji: '🧁'
  },
  {
    id: 'calcium-carbonate',
    name: 'Calcium Carbonate',
    formula: 'CaCO₃',
    description: 'Found in limestone and chalk',
    uses: ['Cement', 'Antacid', 'Dietary supplement', 'Water treatment'],
    emoji: '🪨'
  },
  {
    id: 'nitric-acid',
    name: 'Nitric Acid',
    formula: 'HNO₃',
    description: 'Strong oxidizing acid',
    uses: ['Fertilizers', 'Explosives', 'Metal etching', 'Rocket fuel'],
    emoji: '⚗️'
  },
  {
    id: 'benzene',
    name: 'Benzene',
    formula: 'C₆H₆',
    description: 'Aromatic hydrocarbon',
    uses: ['Chemical synthesis', 'Plastics', 'Rubber', 'Dyes'],
    emoji: '⭕'
  }
];

export function searchCompounds(query: string): Compound[] {
  const lowerQuery = query.toLowerCase();
  return compounds.filter(
    (comp) =>
      comp.name.toLowerCase().includes(lowerQuery) ||
      comp.formula.toLowerCase().includes(lowerQuery) ||
      comp.description.toLowerCase().includes(lowerQuery)
  );
}
