import { BiologyComponent, BiologyCategory } from '@/types/biologyComponent';

export const biologyComponents: BiologyComponent[] = [
  // Organisms
  {
    id: 'e-coli',
    name: 'E. coli Bacteria',
    scientificName: 'Escherichia coli',
    category: 'organisms',
    description: 'Common bacterium used in genetic research and biotechnology',
    characteristics: ['Prokaryotic', 'Single-celled', 'Rod-shaped', 'Fast reproduction'],
    applications: ['Genetic engineering', 'Protein production', 'DNA studies'],
    relatedProcesses: ['Binary fission', 'Transformation', 'Conjugation']
  },
  {
    id: 'yeast',
    name: 'Yeast',
    scientificName: 'Saccharomyces cerevisiae',
    category: 'organisms',
    description: 'Single-celled fungus used in fermentation and research',
    characteristics: ['Eukaryotic', 'Single-celled', 'Budding reproduction'],
    applications: ['Fermentation', 'Genetic studies', 'Cell cycle research'],
    relatedProcesses: ['Fermentation', 'Budding', 'Mitosis']
  },
  {
    id: 'fruit-fly',
    name: 'Fruit Fly',
    scientificName: 'Drosophila melanogaster',
    category: 'organisms',
    description: 'Model organism for genetic and developmental studies',
    characteristics: ['Multicellular', 'Short life cycle', 'Easy to maintain'],
    applications: ['Genetic inheritance', 'Development studies', 'Disease models'],
    relatedProcesses: ['Metamorphosis', 'Meiosis', 'Gene expression']
  },
  {
    id: 'plant-cell',
    name: 'Plant Cells',
    category: 'organisms',
    description: 'Basic unit of plant life with unique features',
    characteristics: ['Cell wall', 'Chloroplasts', 'Large vacuole', 'Plasmodesmata'],
    applications: ['Photosynthesis studies', 'Plant genetics', 'Agriculture'],
    relatedProcesses: ['Photosynthesis', 'Transpiration', 'Cell division']
  },
  
  // Cells
  {
    id: 'mitochondria',
    name: 'Mitochondria',
    category: 'cells',
    description: 'Powerhouse of the cell, produces ATP through cellular respiration',
    characteristics: ['Double membrane', 'Own DNA', 'Matrix and cristae'],
    applications: ['Energy production', 'Metabolism studies', 'Disease research'],
    relatedProcesses: ['Cellular respiration', 'ATP synthesis', 'Electron transport']
  },
  {
    id: 'chloroplast',
    name: 'Chloroplast',
    category: 'cells',
    description: 'Organelle where photosynthesis occurs in plant cells',
    characteristics: ['Double membrane', 'Thylakoids', 'Stroma', 'Chlorophyll'],
    applications: ['Photosynthesis', 'Energy conversion', 'Carbon fixation'],
    relatedProcesses: ['Light reactions', 'Calvin cycle', 'Photosynthesis']
  },
  {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'cells',
    description: 'Control center containing genetic material',
    characteristics: ['Nuclear envelope', 'Nucleolus', 'Chromatin', 'Nuclear pores'],
    applications: ['Gene regulation', 'DNA replication', 'RNA synthesis'],
    relatedProcesses: ['Transcription', 'DNA replication', 'Cell division']
  },
  {
    id: 'ribosome',
    name: 'Ribosome',
    category: 'cells',
    description: 'Site of protein synthesis in cells',
    characteristics: ['Two subunits', 'rRNA and proteins', 'Free or ER-bound'],
    applications: ['Protein synthesis', 'Translation studies', 'Antibiotic targets'],
    relatedProcesses: ['Translation', 'Protein folding', 'Gene expression']
  },
  {
    id: 'cell-membrane',
    name: 'Cell Membrane',
    category: 'cells',
    description: 'Selective barrier controlling substance movement',
    characteristics: ['Phospholipid bilayer', 'Proteins', 'Fluid mosaic', 'Selective permeability'],
    applications: ['Transport studies', 'Signal transduction', 'Drug delivery'],
    relatedProcesses: ['Diffusion', 'Active transport', 'Endocytosis']
  },
  {
    id: 'er',
    name: 'Endoplasmic Reticulum',
    category: 'cells',
    description: 'Network for protein and lipid synthesis',
    characteristics: ['Rough ER (ribosomes)', 'Smooth ER', 'Continuous with nucleus'],
    applications: ['Protein processing', 'Lipid synthesis', 'Calcium storage'],
    relatedProcesses: ['Protein folding', 'Lipid metabolism', 'Detoxification']
  },
  
  // Genetics
  {
    id: 'dna',
    name: 'DNA',
    category: 'genetics',
    description: 'Double helix molecule carrying genetic information',
    characteristics: ['Double helix', 'A-T and G-C pairing', 'Sugar-phosphate backbone'],
    applications: ['Heredity', 'Forensics', 'Genetic engineering', 'Evolution studies'],
    relatedProcesses: ['Replication', 'Transcription', 'Mutation']
  },
  {
    id: 'rna',
    name: 'RNA',
    category: 'genetics',
    description: 'Single-stranded molecule involved in protein synthesis',
    characteristics: ['Single strand', 'Ribose sugar', 'Uracil instead of thymine'],
    applications: ['Gene expression', 'Protein synthesis', 'Gene regulation'],
    relatedProcesses: ['Transcription', 'Translation', 'Splicing']
  },
  {
    id: 'chromosome',
    name: 'Chromosome',
    category: 'genetics',
    description: 'Condensed DNA structure in cell nucleus',
    characteristics: ['Chromatin condensation', 'Histones', 'Centromere', 'Telomeres'],
    applications: ['Heredity', 'Cell division', 'Karyotyping', 'Genetic disorders'],
    relatedProcesses: ['Mitosis', 'Meiosis', 'Crossing over']
  },
  {
    id: 'gene',
    name: 'Gene',
    category: 'genetics',
    description: 'Unit of heredity, segment of DNA',
    characteristics: ['Codes for proteins', 'Has promoter and terminator', 'Can be regulated'],
    applications: ['Trait inheritance', 'Genetic engineering', 'Disease diagnosis'],
    relatedProcesses: ['Expression', 'Regulation', 'Mutation']
  },
  {
    id: 'plasmid',
    name: 'Plasmid',
    category: 'genetics',
    description: 'Small circular DNA in bacteria',
    characteristics: ['Circular DNA', 'Independent replication', 'Can carry genes'],
    applications: ['Cloning', 'Gene transfer', 'Biotechnology', 'Antibiotic resistance'],
    relatedProcesses: ['Transformation', 'Conjugation', 'Replication']
  },
  {
    id: 'allele',
    name: 'Allele',
    category: 'genetics',
    description: 'Different versions of a gene',
    characteristics: ['Dominant or recessive', 'Multiple per gene', 'Inherited from parents'],
    applications: ['Trait prediction', 'Punnett squares', 'Population genetics'],
    relatedProcesses: ['Mendelian inheritance', 'Dominance', 'Segregation']
  },
  
  // Anatomy
  {
    id: 'neuron',
    name: 'Neuron',
    category: 'anatomy',
    description: 'Specialized cell for nerve impulse transmission',
    characteristics: ['Dendrites', 'Axon', 'Myelin sheath', 'Synapses'],
    applications: ['Nervous system', 'Signal transmission', 'Brain function'],
    relatedProcesses: ['Action potential', 'Neurotransmission', 'Synaptic plasticity']
  },
  {
    id: 'muscle-fiber',
    name: 'Muscle Fiber',
    category: 'anatomy',
    description: 'Contractile cell for movement',
    characteristics: ['Sarcomeres', 'Actin and myosin', 'Striated or smooth'],
    applications: ['Movement', 'Posture', 'Heat production'],
    relatedProcesses: ['Contraction', 'Relaxation', 'Metabolism']
  },
  {
    id: 'red-blood-cell',
    name: 'Red Blood Cell',
    category: 'anatomy',
    description: 'Oxygen-carrying cell in blood',
    characteristics: ['No nucleus', 'Hemoglobin', 'Biconcave shape', 'Flexible'],
    applications: ['Oxygen transport', 'CO2 removal', 'Blood typing'],
    relatedProcesses: ['Gas exchange', 'Circulation', 'Hemolysis']
  },
  
  // Ecology
  {
    id: 'ecosystem',
    name: 'Ecosystem',
    category: 'ecology',
    description: 'Community of organisms and their environment',
    characteristics: ['Biotic and abiotic factors', 'Energy flow', 'Nutrient cycling'],
    applications: ['Conservation', 'Environmental studies', 'Biodiversity'],
    relatedProcesses: ['Food chains', 'Succession', 'Nutrient cycles']
  },
  {
    id: 'population',
    name: 'Population',
    category: 'ecology',
    description: 'Group of organisms of same species',
    characteristics: ['Density', 'Distribution', 'Growth rate', 'Age structure'],
    applications: ['Conservation', 'Resource management', 'Disease control'],
    relatedProcesses: ['Growth', 'Competition', 'Migration']
  },
  
  // Biochemistry
  {
    id: 'enzyme',
    name: 'Enzyme',
    category: 'biochemistry',
    description: 'Biological catalyst speeding up reactions',
    characteristics: ['Protein structure', 'Active site', 'Substrate specific', 'Reusable'],
    applications: ['Metabolism', 'Digestion', 'Industry', 'Medicine'],
    relatedProcesses: ['Catalysis', 'Regulation', 'Inhibition']
  },
  {
    id: 'atp',
    name: 'ATP',
    category: 'biochemistry',
    description: 'Energy currency of the cell',
    characteristics: ['Adenosine + 3 phosphates', 'High-energy bonds', 'Readily available'],
    applications: ['Energy transfer', 'Cellular work', 'Metabolism'],
    relatedProcesses: ['Hydrolysis', 'Synthesis', 'Energy coupling']
  },
  {
    id: 'protein',
    name: 'Protein',
    category: 'biochemistry',
    description: 'Polymer of amino acids with diverse functions',
    characteristics: ['20 amino acids', '4 structural levels', 'Diverse shapes'],
    applications: ['Enzymes', 'Structure', 'Transport', 'Defense'],
    relatedProcesses: ['Synthesis', 'Folding', 'Denaturation']
  },
  {
    id: 'carbohydrate',
    name: 'Carbohydrate',
    category: 'biochemistry',
    description: 'Sugar molecules for energy and structure',
    characteristics: ['CHO ratio', 'Monosaccharides to polysaccharides', 'Energy storage'],
    applications: ['Energy source', 'Cell structure', 'Cell recognition'],
    relatedProcesses: ['Glycolysis', 'Photosynthesis', 'Digestion']
  },
  {
    id: 'lipid',
    name: 'Lipid',
    category: 'biochemistry',
    description: 'Hydrophobic molecules for energy and membranes',
    characteristics: ['Fatty acids', 'Hydrophobic', 'Long-term energy'],
    applications: ['Membranes', 'Energy storage', 'Signaling', 'Insulation'],
    relatedProcesses: ['Metabolism', 'Synthesis', 'Transport']
  }
];

export const searchBiologyComponents = (query: string, category?: BiologyCategory): BiologyComponent[] => {
  const lowerQuery = query.toLowerCase();
  return biologyComponents.filter(component => {
    const matchesQuery = component.name.toLowerCase().includes(lowerQuery) ||
                        component.description.toLowerCase().includes(lowerQuery) ||
                        component.scientificName?.toLowerCase().includes(lowerQuery);
    const matchesCategory = !category || component.category === category;
    return matchesQuery && matchesCategory;
  });
};

export const getBiologyComponentById = (id: string): BiologyComponent | undefined => {
  return biologyComponents.find(component => component.id === id);
};

export const getComponentsByCategory = (category: BiologyCategory): BiologyComponent[] => {
  return biologyComponents.filter(component => component.category === category);
};
