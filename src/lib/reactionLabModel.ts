export interface ReactionSpecies {
  formula: string;
  name: string;
  coefficient: number;
  atoms: Record<string, number>;
}

export interface ReactionPreset {
  id: string;
  name: string;
  description: string;
  reactants: ReactionSpecies[];
  products: ReactionSpecies[];
  observation: string;
}

export const REACTION_PRESETS: ReactionPreset[] = [
  { id: 'water', name: 'Hydrogen combustion', description: 'Hydrogen reacts with oxygen to form water.', reactants: [{ formula: 'H₂', name: 'Hydrogen', coefficient: 2, atoms: { H: 2 } }, { formula: 'O₂', name: 'Oxygen', coefficient: 1, atoms: { O: 2 } }], products: [{ formula: 'H₂O', name: 'Water', coefficient: 2, atoms: { H: 2, O: 1 } }], observation: 'A combustion reaction releases energy as hydrogen combines with oxygen.' },
  { id: 'methane', name: 'Methane combustion', description: 'Methane burns in oxygen to produce carbon dioxide and water.', reactants: [{ formula: 'CH₄', name: 'Methane', coefficient: 1, atoms: { C: 1, H: 4 } }, { formula: 'O₂', name: 'Oxygen', coefficient: 2, atoms: { O: 2 } }], products: [{ formula: 'CO₂', name: 'Carbon dioxide', coefficient: 1, atoms: { C: 1, O: 2 } }, { formula: 'H₂O', name: 'Water', coefficient: 2, atoms: { H: 2, O: 1 } }], observation: 'Complete combustion of a hydrocarbon forms carbon dioxide and water.' },
  { id: 'peroxide', name: 'Hydrogen peroxide decomposition', description: 'Hydrogen peroxide breaks down into water and oxygen.', reactants: [{ formula: 'H₂O₂', name: 'Hydrogen peroxide', coefficient: 2, atoms: { H: 2, O: 2 } }], products: [{ formula: 'H₂O', name: 'Water', coefficient: 2, atoms: { H: 2, O: 1 } }, { formula: 'O₂', name: 'Oxygen', coefficient: 1, atoms: { O: 2 } }], observation: 'One compound decomposes into simpler substances; a catalyst can speed this reaction.' },
  { id: 'neutralization', name: 'Acid-base neutralization', description: 'Hydrochloric acid reacts with sodium hydroxide to form salt and water.', reactants: [{ formula: 'HCl', name: 'Hydrochloric acid', coefficient: 1, atoms: { H: 1, Cl: 1 } }, { formula: 'NaOH', name: 'Sodium hydroxide', coefficient: 1, atoms: { Na: 1, O: 1, H: 1 } }], products: [{ formula: 'NaCl', name: 'Sodium chloride', coefficient: 1, atoms: { Na: 1, Cl: 1 } }, { formula: 'H₂O', name: 'Water', coefficient: 1, atoms: { H: 2, O: 1 } }], observation: 'Acid and base consume one another in a neutralization reaction.' },
];

export function formatEquation(reaction: ReactionPreset): string {
  const side = (species: ReactionSpecies[]) => species.map((item) => `${item.coefficient === 1 ? '' : item.coefficient} ${item.formula}`).join(' + ');
  return `${side(reaction.reactants)} → ${side(reaction.products)}`;
}

export function atomTotals(species: ReactionSpecies[], amounts: Record<string, number>): Record<string, number> {
  return species.reduce<Record<string, number>>((totals, item) => { const amount = amounts[item.formula] ?? 0; Object.entries(item.atoms).forEach(([element, count]) => { totals[element] = (totals[element] ?? 0) + count * amount; }); return totals; }, {});
}

export function isBalanced(reaction: ReactionPreset): boolean {
  const left = atomTotals(reaction.reactants, Object.fromEntries(reaction.reactants.map((item) => [item.formula, item.coefficient])));
  const right = atomTotals(reaction.products, Object.fromEntries(reaction.products.map((item) => [item.formula, item.coefficient])));
  const elements = new Set([...Object.keys(left), ...Object.keys(right)]);
  return [...elements].every((element) => left[element] === right[element]);
}

export function limitingFraction(reaction: ReactionPreset, amounts: Record<string, number>): number {
  return Math.min(...reaction.reactants.map((item) => (amounts[item.formula] ?? 0) / item.coefficient));
}

export function productAmounts(reaction: ReactionPreset, amounts: Record<string, number>): Record<string, number> {
  const fraction = limitingFraction(reaction, amounts);
  return Object.fromEntries(reaction.products.map((item) => [item.formula, fraction * item.coefficient]));
}
