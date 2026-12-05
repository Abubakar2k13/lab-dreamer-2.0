export type CellType = 'animal' | 'plant';

export interface OrganelleInfo {
  id: string;
  name: string;
  shortName: string;
  description: string;
  function: string;
  animal: boolean;
  plant: boolean;
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
  shape: 'ellipse' | 'circle' | 'rect' | 'bean' | 'dots';
}

export const ORGANELLES: OrganelleInfo[] = [
  { id: 'cell-wall', name: 'Cell wall', shortName: 'Wall', description: 'A rigid outer layer found in plant cells.', function: 'Provides structural support and helps maintain cell shape.', animal: false, plant: true, color: '#a3e635', x: 380, y: 260, width: 650, height: 410, shape: 'ellipse' },
  { id: 'membrane', name: 'Cell membrane', shortName: 'Membrane', description: 'A selectively permeable boundary around every cell.', function: 'Controls what enters and leaves the cell.', animal: true, plant: true, color: '#22d3ee', x: 380, y: 260, width: 600, height: 360, shape: 'ellipse' },
  { id: 'cytoplasm', name: 'Cytoplasm', shortName: 'Cytoplasm', description: 'The watery interior where organelles are suspended.', function: 'Provides a medium for many chemical reactions.', animal: true, plant: true, color: '#fef08a', x: 380, y: 260, width: 560, height: 320, shape: 'ellipse' },
  { id: 'nucleus', name: 'Nucleus', shortName: 'Nucleus', description: 'The cell’s information and control center.', function: 'Stores DNA and coordinates gene expression and cell activity.', animal: true, plant: true, color: '#a78bfa', x: 335, y: 255, width: 170, height: 135, shape: 'ellipse' },
  { id: 'nucleolus', name: 'Nucleolus', shortName: 'Nucleolus', description: 'A dense region inside the nucleus.', function: 'Produces ribosomal RNA and assembles ribosome subunits.', animal: true, plant: true, color: '#7c3aed', x: 335, y: 255, width: 46, height: 38, shape: 'circle' },
  { id: 'mitochondria', name: 'Mitochondrion', shortName: 'Mitochondria', description: 'A folded organelle found in nearly all eukaryotic cells.', function: 'Releases usable ATP energy through cellular respiration.', animal: true, plant: true, color: '#fb923c', x: 500, y: 180, width: 120, height: 58, shape: 'bean' },
  { id: 'chloroplast', name: 'Chloroplast', shortName: 'Chloroplast', description: 'A green organelle found in plant cells and algae.', function: 'Captures light energy to make sugars by photosynthesis.', animal: false, plant: true, color: '#4ade80', x: 205, y: 175, width: 125, height: 62, shape: 'bean' },
  { id: 'vacuole', name: 'Central vacuole', shortName: 'Vacuole', description: 'A large fluid-filled compartment in plant cells.', function: 'Stores water and solutes and helps maintain turgor pressure.', animal: false, plant: true, color: '#60a5fa', x: 505, y: 350, width: 175, height: 125, shape: 'ellipse' },
  { id: 'golgi', name: 'Golgi apparatus', shortName: 'Golgi', description: 'A stack of flattened membrane sacs.', function: 'Modifies, sorts, and packages proteins and lipids.', animal: true, plant: true, color: '#f472b6', x: 215, y: 365, width: 115, height: 70, shape: 'rect' },
  { id: 'rough-er', name: 'Rough endoplasmic reticulum', shortName: 'Rough ER', description: 'A membrane network covered with ribosomes.', function: 'Builds and transports proteins destined for membranes or secretion.', animal: true, plant: true, color: '#c084fc', x: 495, y: 270, width: 150, height: 65, shape: 'rect' },
  { id: 'ribosomes', name: 'Ribosomes', shortName: 'Ribosomes', description: 'Tiny molecular machines found free or attached to rough ER.', function: 'Translate messenger RNA into protein chains.', animal: true, plant: true, color: '#64748b', x: 470, y: 440, width: 80, height: 55, shape: 'dots' },
  { id: 'lysosome', name: 'Lysosome', shortName: 'Lysosome', description: 'A small enzyme-filled vesicle, especially common in animal cells.', function: 'Breaks down worn-out cell parts and cellular waste.', animal: true, plant: false, color: '#f87171', x: 210, y: 470, width: 58, height: 58, shape: 'circle' },
];

export function getOrganelles(cellType: CellType): OrganelleInfo[] {
  return ORGANELLES.filter((organelle) => cellType === 'animal' ? organelle.animal : organelle.plant);
}

export const CELL_QUIZ = [
  { question: 'Which organelle stores DNA and coordinates cell activity?', answer: 'nucleus' },
  { question: 'Which organelle captures light energy in plant cells?', answer: 'chloroplast' },
  { question: 'Which organelle produces most usable ATP energy?', answer: 'mitochondria' },
] as const;
