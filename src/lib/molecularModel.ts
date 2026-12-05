export type ElementSymbol = 'H' | 'C' | 'N' | 'O' | 'S' | 'P' | 'Cl' | 'F';
export type BondOrder = 1 | 2 | 3;

export interface ElementInfo {
  symbol: ElementSymbol;
  name: string;
  atomicNumber: number;
  atomicMass: number;
  valence: number;
  color: string;
  radius: number;
  description: string;
}

export interface MoleculeAtom {
  id: string;
  element: ElementSymbol;
  x: number;
  y: number;
}

export interface MoleculeBond {
  id: string;
  from: string;
  to: string;
  order: BondOrder;
}

export interface Molecule {
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
}

export interface MoleculeValidation {
  status: 'empty' | 'incomplete' | 'valid' | 'invalid';
  message: string;
  invalidAtomIds: string[];
  incompleteAtomIds: string[];
}

export const ELEMENTS: Record<ElementSymbol, ElementInfo> = {
  H: { symbol: 'H', name: 'Hydrogen', atomicNumber: 1, atomicMass: 1.008, valence: 1, color: '#f8fafc', radius: 18, description: 'The lightest element; commonly forms one covalent bond.' },
  C: { symbol: 'C', name: 'Carbon', atomicNumber: 6, atomicMass: 12.011, valence: 4, color: '#334155', radius: 23, description: 'A versatile backbone element that commonly forms four bonds.' },
  N: { symbol: 'N', name: 'Nitrogen', atomicNumber: 7, atomicMass: 14.007, valence: 3, color: '#2563eb', radius: 22, description: 'A nitrogen atom commonly forms three covalent bonds.' },
  O: { symbol: 'O', name: 'Oxygen', atomicNumber: 8, atomicMass: 15.999, valence: 2, color: '#ef4444', radius: 22, description: 'Oxygen commonly forms two covalent bonds.' },
  S: { symbol: 'S', name: 'Sulfur', atomicNumber: 16, atomicMass: 32.06, valence: 2, color: '#eab308', radius: 24, description: 'A yellow chalcogen that can form two or more bonds.' },
  P: { symbol: 'P', name: 'Phosphorus', atomicNumber: 15, atomicMass: 30.974, valence: 3, color: '#f97316', radius: 23, description: 'Phosphorus commonly forms three covalent bonds.' },
  Cl: { symbol: 'Cl', name: 'Chlorine', atomicNumber: 17, atomicMass: 35.45, valence: 1, color: '#22c55e', radius: 25, description: 'A halogen that commonly forms one covalent bond.' },
  F: { symbol: 'F', name: 'Fluorine', atomicNumber: 9, atomicMass: 18.998, valence: 1, color: '#06b6d4', radius: 21, description: 'The most electronegative element; commonly forms one bond.' },
};

export const ELEMENT_SYMBOLS = Object.keys(ELEMENTS) as ElementSymbol[];

const atom = (id: string, element: ElementSymbol, x: number, y: number): MoleculeAtom => ({ id, element, x, y });
const bond = (id: string, from: string, to: string, order: BondOrder = 1): MoleculeBond => ({ id, from, to, order });

export const PRESET_MOLECULES: Record<string, { name: string; formula: string; molecule: Molecule }> = {
  water: { name: 'Water', formula: 'H₂O', molecule: { atoms: [atom('o', 'O', 0, 0), atom('h1', 'H', -92, 62), atom('h2', 'H', 92, 62)], bonds: [bond('b1', 'o', 'h1'), bond('b2', 'o', 'h2')] } },
  carbonDioxide: { name: 'Carbon dioxide', formula: 'CO₂', molecule: { atoms: [atom('c', 'C', 0, 0), atom('o1', 'O', -110, 0), atom('o2', 'O', 110, 0)], bonds: [bond('b1', 'c', 'o1', 2), bond('b2', 'c', 'o2', 2)] } },
  methane: { name: 'Methane', formula: 'CH₄', molecule: { atoms: [atom('c', 'C', 0, 0), atom('h1', 'H', -90, -70), atom('h2', 'H', 90, -70), atom('h3', 'H', -90, 78), atom('h4', 'H', 90, 78)], bonds: [bond('b1', 'c', 'h1'), bond('b2', 'c', 'h2'), bond('b3', 'c', 'h3'), bond('b4', 'c', 'h4')] } },
  ammonia: { name: 'Ammonia', formula: 'NH₃', molecule: { atoms: [atom('n', 'N', 0, 0), atom('h1', 'H', -95, 55), atom('h2', 'H', 0, 88), atom('h3', 'H', 95, 55)], bonds: [bond('b1', 'n', 'h1'), bond('b2', 'n', 'h2'), bond('b3', 'n', 'h3')] } },
  oxygen: { name: 'Oxygen', formula: 'O₂', molecule: { atoms: [atom('o1', 'O', -55, 0), atom('o2', 'O', 55, 0)], bonds: [bond('b1', 'o1', 'o2', 2)] } },
  nitrogen: { name: 'Nitrogen', formula: 'N₂', molecule: { atoms: [atom('n1', 'N', -58, 0), atom('n2', 'N', 58, 0)], bonds: [bond('b1', 'n1', 'n2', 3)] } },
};

export function getMolecularFormula(molecule: Molecule): string {
  const counts = molecule.atoms.reduce<Record<string, number>>((result, current) => ({ ...result, [current.element]: (result[current.element] ?? 0) + 1 }), {});
  const symbols = Object.keys(counts).sort((a, b) => a === 'C' ? -1 : b === 'C' ? 1 : a === 'H' ? -1 : b === 'H' ? 1 : a.localeCompare(b));
  return symbols.map((symbol) => `${symbol}${counts[symbol] > 1 ? counts[symbol] : ''}`).join('') || '—';
}

export function getMolecularMass(molecule: Molecule): number {
  return molecule.atoms.reduce((total, current) => total + ELEMENTS[current.element].atomicMass, 0);
}

export function getBondOrderForAtom(molecule: Molecule, atomId: string): number {
  return molecule.bonds.reduce((total, current) => current.from === atomId || current.to === atomId ? total + current.order : total, 0);
}

export function validateMolecule(molecule: Molecule): MoleculeValidation {
  if (molecule.atoms.length === 0) return { status: 'empty', message: 'Add an atom to begin building.', invalidAtomIds: [], incompleteAtomIds: [] };
  const invalidAtomIds = molecule.atoms.filter((current) => getBondOrderForAtom(molecule, current.id) > ELEMENTS[current.element].valence).map((current) => current.id);
  const incompleteAtomIds = molecule.atoms.filter((current) => { const used = getBondOrderForAtom(molecule, current.id); return used === 0 || (used < ELEMENTS[current.element].valence && !(current.element === 'S' || current.element === 'P')); }).map((current) => current.id);
  const unsupportedBond = molecule.bonds.some((current) => current.order > 1 && molecule.atoms.find((item) => item.id === current.from)?.element === 'H' || current.order > 1 && molecule.atoms.find((item) => item.id === current.to)?.element === 'H');
  if (invalidAtomIds.length || unsupportedBond) return { status: 'invalid', message: 'Invalid valence or unsupported bond order. Reduce a bond order or add a different atom.', invalidAtomIds, incompleteAtomIds };
  if (incompleteAtomIds.length) return { status: 'incomplete', message: 'The structure is incomplete: some atoms still have available valence.', invalidAtomIds, incompleteAtomIds };
  return { status: 'valid', message: 'All displayed atoms satisfy the current valence rules.', invalidAtomIds: [], incompleteAtomIds: [] };
}

export function getComposition(molecule: Molecule): string[] {
  const counts = molecule.atoms.reduce<Record<string, number>>((result, current) => ({ ...result, [current.element]: (result[current.element] ?? 0) + 1 }), {});
  return Object.entries(counts).map(([symbol, count]) => `${symbol}: ${count} (${ELEMENTS[symbol as ElementSymbol].name})`);
}
