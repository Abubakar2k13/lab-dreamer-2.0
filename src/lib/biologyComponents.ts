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
  {
    id: 'hemoglobin',
    name: 'Hemoglobin',
    category: 'biochemistry',
    description: 'Protein that carries oxygen in blood',
    characteristics: ['Iron-containing', 'Four subunits', 'Cooperative binding'],
    applications: ['Oxygen transport', 'Medical diagnostics', 'Blood diseases'],
    relatedProcesses: ['Oxygen binding', 'Carbon dioxide transport', 'pH buffering']
  },
  {
    id: 'neuron',
    name: 'Neuron',
    category: 'anatomy',
    description: 'Nerve cell that transmits electrical signals',
    characteristics: ['Dendrites', 'Axon', 'Synapse', 'Action potential'],
    applications: ['Neural communication', 'Brain function', 'Nervous system'],
    relatedProcesses: ['Action potential', 'Neurotransmission', 'Synaptic plasticity']
  },
  {
    id: 'muscle',
    name: 'Muscle Tissue',
    category: 'anatomy',
    description: 'Contractile tissue for movement',
    characteristics: ['Actin and myosin', 'Striated', 'ATP-powered'],
    applications: ['Movement', 'Exercise physiology', 'Medical research'],
    relatedProcesses: ['Muscle contraction', 'ATP hydrolysis', 'Calcium signaling']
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
  },
  
  // Additional Organisms
  {
    id: 'algae',
    name: 'Algae',
    category: 'organisms',
    description: 'Simple photosynthetic organisms',
    characteristics: ['Photosynthetic', 'Aquatic', 'Diverse forms'],
    applications: ['Oxygen production', 'Biofuel', 'Food supplements', 'Bioindicators'],
    relatedProcesses: ['Photosynthesis', 'Reproduction', 'Nutrient cycling']
  },
  {
    id: 'bacteria',
    name: 'Bacteria',
    category: 'organisms',
    description: 'Single-celled prokaryotic organisms',
    characteristics: ['No nucleus', 'Cell wall', 'Rapid reproduction', 'Diverse metabolism'],
    applications: ['Decomposition', 'Nitrogen fixation', 'Probiotics', 'Biotechnology'],
    relatedProcesses: ['Binary fission', 'Conjugation', 'Fermentation']
  },
  {
    id: 'virus',
    name: 'Virus',
    category: 'organisms',
    description: 'Infectious agent requiring host cells',
    characteristics: ['DNA or RNA', 'Protein coat', 'Non-living', 'Host-dependent'],
    applications: ['Disease research', 'Gene therapy', 'Vaccines'],
    relatedProcesses: ['Infection', 'Replication', 'Mutation']
  },
  {
    id: 'fungi',
    name: 'Fungi',
    category: 'organisms',
    description: 'Eukaryotic decomposers with chitinous walls',
    characteristics: ['Chitin cell walls', 'Heterotrophic', 'Spore reproduction'],
    applications: ['Decomposition', 'Antibiotics', 'Food production', 'Symbiosis'],
    relatedProcesses: ['Decomposition', 'Sporulation', 'Mycorrhizae']
  },
  
  // Additional Cells
  {
    id: 'golgi',
    name: 'Golgi Apparatus',
    category: 'cells',
    description: 'Processes and packages proteins',
    characteristics: ['Stacked membranes', 'Cis and trans faces', 'Vesicle formation'],
    applications: ['Protein modification', 'Secretion', 'Lysosome formation'],
    relatedProcesses: ['Glycosylation', 'Sorting', 'Vesicle transport']
  },
  {
    id: 'lysosome',
    name: 'Lysosome',
    category: 'cells',
    description: 'Digestive organelle with hydrolytic enzymes',
    characteristics: ['Acidic interior', 'Hydrolytic enzymes', 'Membrane-bound'],
    applications: ['Waste digestion', 'Cell defense', 'Autophagy'],
    relatedProcesses: ['Digestion', 'Autophagy', 'Phagocytosis']
  },
  {
    id: 'vacuole',
    name: 'Vacuole',
    category: 'cells',
    description: 'Storage compartment in cells',
    characteristics: ['Membrane-bound', 'Stores water/nutrients', 'Large in plants'],
    applications: ['Storage', 'Turgor pressure', 'Waste disposal'],
    relatedProcesses: ['Osmosis', 'Storage', 'Waste removal']
  },
  {
    id: 'cytoplasm',
    name: 'Cytoplasm',
    category: 'cells',
    description: 'Gel-like substance filling cells',
    characteristics: ['Contains organelles', 'Cytosol', 'Site of metabolism'],
    applications: ['Metabolic reactions', 'Transport', 'Support'],
    relatedProcesses: ['Glycolysis', 'Protein synthesis', 'Transport']
  },
  {
    id: 'centriole',
    name: 'Centriole',
    category: 'cells',
    description: 'Organizes cell division',
    characteristics: ['Cylindrical', 'Nine triplets', 'Forms spindle'],
    applications: ['Cell division', 'Cilia/flagella formation'],
    relatedProcesses: ['Mitosis', 'Meiosis', 'Spindle formation']
  },
  
  // Additional Genetics
  {
    id: 'mutation',
    name: 'Mutation',
    category: 'genetics',
    description: 'Change in DNA sequence',
    characteristics: ['Point mutations', 'Insertions/deletions', 'Can be beneficial/harmful'],
    applications: ['Evolution', 'Genetic diversity', 'Disease research'],
    relatedProcesses: ['DNA replication', 'Natural selection', 'Genetic variation']
  },
  {
    id: 'transcription-factor',
    name: 'Transcription Factor',
    category: 'genetics',
    description: 'Protein regulating gene expression',
    characteristics: ['DNA-binding', 'Regulatory', 'Signal response'],
    applications: ['Gene regulation', 'Development', 'Cell differentiation'],
    relatedProcesses: ['Transcription', 'Gene expression', 'Cell signaling']
  },
  
  // Additional Anatomy
  {
    id: 'white-blood-cell',
    name: 'White Blood Cell',
    category: 'anatomy',
    description: 'Immune system defender',
    characteristics: ['Nucleus present', 'Various types', 'Mobile', 'Phagocytic'],
    applications: ['Immune defense', 'Inflammation', 'Disease resistance'],
    relatedProcesses: ['Phagocytosis', 'Antibody production', 'Inflammation']
  },
  {
    id: 'stem-cell',
    name: 'Stem Cell',
    category: 'anatomy',
    description: 'Undifferentiated cell with renewal capacity',
    characteristics: ['Self-renewal', 'Differentiation potential', 'Pluripotent/multipotent'],
    applications: ['Tissue repair', 'Regenerative medicine', 'Research'],
    relatedProcesses: ['Differentiation', 'Self-renewal', 'Development']
  },
  {
    id: 'heart',
    name: 'Heart',
    category: 'anatomy',
    description: 'Muscular pump for circulation',
    characteristics: ['Four chambers', 'Cardiac muscle', 'Rhythmic contraction'],
    applications: ['Blood circulation', 'Oxygen delivery', 'Nutrient transport'],
    relatedProcesses: ['Cardiac cycle', 'Blood pressure', 'Circulation']
  },
  {
    id: 'lung',
    name: 'Lung',
    category: 'anatomy',
    description: 'Organ for gas exchange',
    characteristics: ['Alveoli', 'Large surface area', 'Thin membranes'],
    applications: ['Respiration', 'Gas exchange', 'pH regulation'],
    relatedProcesses: ['Breathing', 'Gas exchange', 'Ventilation']
  },
  
  // Additional Ecology
  {
    id: 'food-chain',
    name: 'Food Chain',
    category: 'ecology',
    description: 'Linear energy transfer sequence',
    characteristics: ['Producers to consumers', 'Energy flow', 'Trophic levels'],
    applications: ['Ecology studies', 'Conservation', 'Pest control'],
    relatedProcesses: ['Energy transfer', 'Predation', 'Decomposition']
  },
  {
    id: 'symbiosis',
    name: 'Symbiosis',
    category: 'ecology',
    description: 'Close relationship between species',
    characteristics: ['Mutualism/commensalism/parasitism', 'Long-term interaction'],
    applications: ['Ecology', 'Evolution', 'Agriculture'],
    relatedProcesses: ['Coevolution', 'Nutrient exchange', 'Protection']
  },
  {
    id: 'carbon-cycle',
    name: 'Carbon Cycle',
    category: 'ecology',
    description: 'Movement of carbon through ecosystem',
    characteristics: ['Photosynthesis', 'Respiration', 'Decomposition', 'Fossil fuels'],
    applications: ['Climate science', 'Carbon sequestration', 'Ecosystem management'],
    relatedProcesses: ['Photosynthesis', 'Respiration', 'Decomposition']
  },
  
  // Additional Biochemistry
  {
    id: 'nucleic-acid',
    name: 'Nucleic Acid',
    category: 'biochemistry',
    description: 'DNA and RNA polymers',
    characteristics: ['Nucleotides', 'Genetic information', 'Double or single strand'],
    applications: ['Heredity', 'Protein synthesis', 'Biotechnology'],
    relatedProcesses: ['Replication', 'Transcription', 'Translation']
  },
  {
    id: 'hormone',
    name: 'Hormone',
    category: 'biochemistry',
    description: 'Chemical messenger in body',
    characteristics: ['Signaling molecules', 'Long-distance action', 'Specific receptors'],
    applications: ['Growth', 'Metabolism', 'Reproduction', 'Homeostasis'],
    relatedProcesses: ['Signal transduction', 'Gene expression', 'Metabolism']
  },
  {
    id: 'antibody',
    name: 'Antibody',
    category: 'biochemistry',
    description: 'Immune system protein',
    characteristics: ['Y-shaped', 'Antigen-specific', 'Immunoglobulin'],
    applications: ['Immune defense', 'Vaccines', 'Diagnostics', 'Therapy'],
    relatedProcesses: ['Immune response', 'Antigen binding', 'Neutralization']
  },
  {
    id: 'photosynthesis',
    name: 'Photosynthesis',
    category: 'biochemistry',
    description: 'Process converting light to chemical energy',
    characteristics: ['Light-dependent', 'Calvin cycle', 'Chlorophyll'],
    applications: ['Energy production', 'Oxygen generation', 'Carbon fixation'],
    relatedProcesses: ['Light reactions', 'Carbon fixation', 'ATP synthesis']
  },
  {
    id: 'cellular-respiration',
    name: 'Cellular Respiration',
    category: 'biochemistry',
    description: 'Process extracting energy from glucose',
    characteristics: ['Glycolysis', 'Krebs cycle', 'Electron transport'],
    applications: ['Energy production', 'Metabolism', 'ATP generation'],
    relatedProcesses: ['Glycolysis', 'Krebs cycle', 'Electron transport']
  },
  {
    id: 'substrate',
    name: 'Substrate',
    category: 'biochemistry',
    description: 'Molecule acted upon by enzyme',
    characteristics: ['Fits active site', 'Undergoes reaction', 'Specific to enzyme'],
    applications: ['Enzymatic reactions', 'Metabolism', 'Drug targets'],
    relatedProcesses: ['Enzyme-substrate binding', 'Catalysis', 'Product formation']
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
