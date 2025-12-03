import { BiologyComponent, BiologyCategory } from '@/types/biologyComponent';

export const biologyComponents: BiologyComponent[] = [
  // ==================== ORGANISMS ====================
  {
    id: 'e-coli', name: 'E. coli Bacteria', scientificName: 'Escherichia coli', category: 'organisms',
    description: 'Common bacterium used in genetic research and biotechnology',
    characteristics: ['Prokaryotic', 'Single-celled', 'Rod-shaped', 'Fast reproduction'],
    applications: ['Genetic engineering', 'Protein production', 'DNA studies'],
    relatedProcesses: ['Binary fission', 'Transformation', 'Conjugation']
  },
  {
    id: 'yeast', name: 'Yeast', scientificName: 'Saccharomyces cerevisiae', category: 'organisms',
    description: 'Single-celled fungus used in fermentation and research',
    characteristics: ['Eukaryotic', 'Single-celled', 'Budding reproduction'],
    applications: ['Fermentation', 'Genetic studies', 'Cell cycle research'],
    relatedProcesses: ['Fermentation', 'Budding', 'Mitosis']
  },
  {
    id: 'fruit-fly', name: 'Fruit Fly', scientificName: 'Drosophila melanogaster', category: 'organisms',
    description: 'Model organism for genetic and developmental studies',
    characteristics: ['Multicellular', 'Short life cycle', 'Easy to maintain'],
    applications: ['Genetic inheritance', 'Development studies', 'Disease models'],
    relatedProcesses: ['Metamorphosis', 'Meiosis', 'Gene expression']
  },
  {
    id: 'plant-cell', name: 'Plant Cells', category: 'organisms',
    description: 'Basic unit of plant life with unique features',
    characteristics: ['Cell wall', 'Chloroplasts', 'Large vacuole', 'Plasmodesmata'],
    applications: ['Photosynthesis studies', 'Plant genetics', 'Agriculture'],
    relatedProcesses: ['Photosynthesis', 'Transpiration', 'Cell division']
  },
  {
    id: 'algae', name: 'Algae', scientificName: 'Various species', category: 'organisms',
    description: 'Simple photosynthetic organisms found in aquatic environments',
    characteristics: ['Photosynthetic', 'Aquatic', 'Diverse forms', 'Chlorophyll-containing'],
    applications: ['Oxygen production', 'Biofuel', 'Food supplements', 'Bioindicators'],
    relatedProcesses: ['Photosynthesis', 'Reproduction', 'Nutrient cycling']
  },
  {
    id: 'bacteria', name: 'Bacteria', category: 'organisms',
    description: 'Single-celled prokaryotic organisms found everywhere',
    characteristics: ['No nucleus', 'Cell wall', 'Rapid reproduction', 'Diverse metabolism'],
    applications: ['Decomposition', 'Nitrogen fixation', 'Probiotics', 'Biotechnology'],
    relatedProcesses: ['Binary fission', 'Conjugation', 'Fermentation']
  },
  {
    id: 'virus', name: 'Virus', category: 'organisms',
    description: 'Infectious agent requiring host cells to replicate',
    characteristics: ['DNA or RNA', 'Protein coat', 'Non-living', 'Host-dependent'],
    applications: ['Disease research', 'Gene therapy', 'Vaccines', 'Phage therapy'],
    relatedProcesses: ['Infection', 'Replication', 'Mutation', 'Lysis']
  },
  {
    id: 'fungi', name: 'Fungi', category: 'organisms',
    description: 'Eukaryotic decomposers with chitinous cell walls',
    characteristics: ['Chitin cell walls', 'Heterotrophic', 'Spore reproduction'],
    applications: ['Decomposition', 'Antibiotics', 'Food production', 'Symbiosis'],
    relatedProcesses: ['Decomposition', 'Sporulation', 'Mycorrhizae']
  },
  {
    id: 'protozoa', name: 'Protozoa', category: 'organisms',
    description: 'Single-celled eukaryotic organisms',
    characteristics: ['Eukaryotic', 'Motile', 'Heterotrophic', 'Aquatic'],
    applications: ['Water quality', 'Disease research', 'Food chain studies'],
    relatedProcesses: ['Phagocytosis', 'Binary fission', 'Conjugation']
  },
  {
    id: 'amoeba', name: 'Amoeba', scientificName: 'Amoeba proteus', category: 'organisms',
    description: 'Single-celled organism with pseudopods for movement',
    characteristics: ['Shape-shifting', 'Pseudopods', 'Phagocytic', 'Freshwater'],
    applications: ['Cell biology studies', 'Movement research', 'Phagocytosis studies'],
    relatedProcesses: ['Phagocytosis', 'Binary fission', 'Amoeboid movement']
  },
  {
    id: 'paramecium', name: 'Paramecium', scientificName: 'Paramecium caudatum', category: 'organisms',
    description: 'Ciliated protozoan used in laboratory studies',
    characteristics: ['Cilia-covered', 'Oral groove', 'Contractile vacuole', 'Freshwater'],
    applications: ['Cell studies', 'Movement research', 'Osmoregulation studies'],
    relatedProcesses: ['Ciliary movement', 'Conjugation', 'Endocytosis']
  },
  {
    id: 'euglena', name: 'Euglena', scientificName: 'Euglena gracilis', category: 'organisms',
    description: 'Flagellated protist that can photosynthesize',
    characteristics: ['Flagellum', 'Eyespot', 'Chloroplasts', 'Mixotrophic'],
    applications: ['Photosynthesis studies', 'Biofuel research', 'Environmental monitoring'],
    relatedProcesses: ['Photosynthesis', 'Phototaxis', 'Binary fission']
  },
  {
    id: 'hydra', name: 'Hydra', scientificName: 'Hydra vulgaris', category: 'organisms',
    description: 'Simple freshwater cnidarian with regeneration abilities',
    characteristics: ['Tentacles', 'Nematocysts', 'Budding', 'Regeneration'],
    applications: ['Regeneration studies', 'Developmental biology', 'Aging research'],
    relatedProcesses: ['Budding', 'Regeneration', 'Cnidocyte discharge']
  },
  {
    id: 'planaria', name: 'Planaria', scientificName: 'Dugesia', category: 'organisms',
    description: 'Flatworm with remarkable regeneration abilities',
    characteristics: ['Bilateral symmetry', 'Eyespots', 'Regeneration', 'Freshwater'],
    applications: ['Regeneration research', 'Stem cell studies', 'Memory research'],
    relatedProcesses: ['Regeneration', 'Fission', 'Pharynx feeding']
  },
  {
    id: 'c-elegans', name: 'C. elegans', scientificName: 'Caenorhabditis elegans', category: 'organisms',
    description: 'Transparent nematode used as model organism',
    characteristics: ['959 cells', 'Transparent', 'Short lifecycle', 'Complete cell lineage known'],
    applications: ['Developmental biology', 'Aging research', 'Neuroscience', 'Genetics'],
    relatedProcesses: ['Apoptosis', 'Cell fate determination', 'RNA interference']
  },
  {
    id: 'zebrafish', name: 'Zebrafish', scientificName: 'Danio rerio', category: 'organisms',
    description: 'Model vertebrate for developmental and genetic studies',
    characteristics: ['Transparent embryos', 'Rapid development', 'External fertilization'],
    applications: ['Developmental biology', 'Drug screening', 'Toxicology', 'Regeneration'],
    relatedProcesses: ['Embryogenesis', 'Organogenesis', 'Regeneration']
  },
  {
    id: 'mouse', name: 'Laboratory Mouse', scientificName: 'Mus musculus', category: 'organisms',
    description: 'Primary mammalian model organism',
    characteristics: ['Mammalian', 'Short generation time', 'Well-characterized genetics'],
    applications: ['Drug testing', 'Disease models', 'Behavioral studies', 'Genetics'],
    relatedProcesses: ['Reproduction', 'Development', 'Immune response']
  },
  {
    id: 'arabidopsis', name: 'Arabidopsis', scientificName: 'Arabidopsis thaliana', category: 'organisms',
    description: 'Model plant organism with small genome',
    characteristics: ['Small genome', 'Short lifecycle', 'Self-pollinating', 'Easy to grow'],
    applications: ['Plant genetics', 'Developmental biology', 'Hormone research'],
    relatedProcesses: ['Photosynthesis', 'Flowering', 'Germination']
  },
  {
    id: 'xenopus', name: 'African Clawed Frog', scientificName: 'Xenopus laevis', category: 'organisms',
    description: 'Amphibian model for developmental biology',
    characteristics: ['Large eggs', 'External development', 'Aquatic'],
    applications: ['Embryology', 'Cell cycle research', 'Toxicology'],
    relatedProcesses: ['Embryogenesis', 'Metamorphosis', 'Cell division']
  },
  {
    id: 'sea-urchin', name: 'Sea Urchin', scientificName: 'Strongylocentrotus purpuratus', category: 'organisms',
    description: 'Marine invertebrate used in developmental studies',
    characteristics: ['Radial symmetry', 'Spiny exterior', 'External fertilization'],
    applications: ['Fertilization studies', 'Developmental biology', 'Cell cycle research'],
    relatedProcesses: ['Fertilization', 'Cleavage', 'Gastrulation']
  },
  {
    id: 'tardigrade', name: 'Tardigrade', scientificName: 'Milnesium tardigradum', category: 'organisms',
    description: 'Microscopic extremophile with remarkable survival abilities',
    characteristics: ['Eight legs', 'Cryptobiosis', 'Extreme resistance', 'Microscopic'],
    applications: ['Extremophile research', 'Space biology', 'Stress tolerance studies'],
    relatedProcesses: ['Cryptobiosis', 'Anhydrobiosis', 'DNA repair']
  },

  // ==================== CELLS ====================
  {
    id: 'mitochondria', name: 'Mitochondria', category: 'cells',
    description: 'Powerhouse of the cell, produces ATP through cellular respiration',
    characteristics: ['Double membrane', 'Own DNA', 'Matrix and cristae'],
    applications: ['Energy production', 'Metabolism studies', 'Disease research'],
    relatedProcesses: ['Cellular respiration', 'ATP synthesis', 'Electron transport']
  },
  {
    id: 'chloroplast', name: 'Chloroplast', category: 'cells',
    description: 'Organelle where photosynthesis occurs in plant cells',
    characteristics: ['Double membrane', 'Thylakoids', 'Stroma', 'Chlorophyll'],
    applications: ['Photosynthesis', 'Energy conversion', 'Carbon fixation'],
    relatedProcesses: ['Light reactions', 'Calvin cycle', 'Photosynthesis']
  },
  {
    id: 'nucleus', name: 'Nucleus', category: 'cells',
    description: 'Control center containing genetic material',
    characteristics: ['Nuclear envelope', 'Nucleolus', 'Chromatin', 'Nuclear pores'],
    applications: ['Gene regulation', 'DNA replication', 'RNA synthesis'],
    relatedProcesses: ['Transcription', 'DNA replication', 'Cell division']
  },
  {
    id: 'ribosome', name: 'Ribosome', category: 'cells',
    description: 'Site of protein synthesis in cells',
    characteristics: ['Two subunits', 'rRNA and proteins', 'Free or ER-bound'],
    applications: ['Protein synthesis', 'Translation studies', 'Antibiotic targets'],
    relatedProcesses: ['Translation', 'Protein folding', 'Gene expression']
  },
  {
    id: 'cell-membrane', name: 'Cell Membrane', category: 'cells',
    description: 'Selective barrier controlling substance movement',
    characteristics: ['Phospholipid bilayer', 'Proteins', 'Fluid mosaic', 'Selective permeability'],
    applications: ['Transport studies', 'Signal transduction', 'Drug delivery'],
    relatedProcesses: ['Diffusion', 'Active transport', 'Endocytosis']
  },
  {
    id: 'er', name: 'Endoplasmic Reticulum', category: 'cells',
    description: 'Network for protein and lipid synthesis',
    characteristics: ['Rough ER (ribosomes)', 'Smooth ER', 'Continuous with nucleus'],
    applications: ['Protein processing', 'Lipid synthesis', 'Calcium storage'],
    relatedProcesses: ['Protein folding', 'Lipid metabolism', 'Detoxification']
  },
  {
    id: 'golgi', name: 'Golgi Apparatus', category: 'cells',
    description: 'Processes and packages proteins for secretion',
    characteristics: ['Stacked membranes', 'Cis and trans faces', 'Vesicle formation'],
    applications: ['Protein modification', 'Secretion', 'Lysosome formation'],
    relatedProcesses: ['Glycosylation', 'Sorting', 'Vesicle transport']
  },
  {
    id: 'lysosome', name: 'Lysosome', category: 'cells',
    description: 'Digestive organelle with hydrolytic enzymes',
    characteristics: ['Acidic interior', 'Hydrolytic enzymes', 'Membrane-bound'],
    applications: ['Waste digestion', 'Cell defense', 'Autophagy'],
    relatedProcesses: ['Digestion', 'Autophagy', 'Phagocytosis']
  },
  {
    id: 'vacuole', name: 'Vacuole', category: 'cells',
    description: 'Storage compartment in cells',
    characteristics: ['Membrane-bound', 'Stores water/nutrients', 'Large in plants'],
    applications: ['Storage', 'Turgor pressure', 'Waste disposal'],
    relatedProcesses: ['Osmosis', 'Storage', 'Waste removal']
  },
  {
    id: 'cytoplasm', name: 'Cytoplasm', category: 'cells',
    description: 'Gel-like substance filling cells',
    characteristics: ['Contains organelles', 'Cytosol', 'Site of metabolism'],
    applications: ['Metabolic reactions', 'Transport', 'Support'],
    relatedProcesses: ['Glycolysis', 'Protein synthesis', 'Transport']
  },
  {
    id: 'centriole', name: 'Centriole', category: 'cells',
    description: 'Organizes cell division and forms spindle fibers',
    characteristics: ['Cylindrical', 'Nine triplets', 'Forms spindle'],
    applications: ['Cell division', 'Cilia/flagella formation'],
    relatedProcesses: ['Mitosis', 'Meiosis', 'Spindle formation']
  },
  {
    id: 'peroxisome', name: 'Peroxisome', category: 'cells',
    description: 'Organelle for oxidative reactions and detoxification',
    characteristics: ['Single membrane', 'Oxidative enzymes', 'Catalase'],
    applications: ['Detoxification', 'Fatty acid oxidation', 'H2O2 breakdown'],
    relatedProcesses: ['Beta oxidation', 'Peroxide breakdown', 'Lipid metabolism']
  },
  {
    id: 'cytoskeleton', name: 'Cytoskeleton', category: 'cells',
    description: 'Network of protein filaments providing structure and movement',
    characteristics: ['Microfilaments', 'Microtubules', 'Intermediate filaments'],
    applications: ['Cell shape', 'Movement', 'Intracellular transport'],
    relatedProcesses: ['Cell division', 'Cell motility', 'Vesicle transport']
  },
  {
    id: 'flagellum', name: 'Flagellum', category: 'cells',
    description: 'Whip-like structure for cell locomotion',
    characteristics: ['9+2 arrangement', 'Dynein motors', 'ATP-powered'],
    applications: ['Cell motility', 'Sperm movement', 'Bacterial locomotion'],
    relatedProcesses: ['Locomotion', 'Chemotaxis', 'ATP hydrolysis']
  },
  {
    id: 'cilium', name: 'Cilia', category: 'cells',
    description: 'Hair-like projections for movement and sensing',
    characteristics: ['Short and numerous', '9+2 structure', 'Coordinated beating'],
    applications: ['Surface movement', 'Respiratory clearing', 'Sensory functions'],
    relatedProcesses: ['Mucociliary clearance', 'Sensory transduction', 'Fluid movement']
  },
  {
    id: 'tight-junction', name: 'Tight Junction', category: 'cells',
    description: 'Cell-cell connections forming barriers',
    characteristics: ['Claudins', 'Occludins', 'Sealing function'],
    applications: ['Barrier formation', 'Epithelial integrity', 'Blood-brain barrier'],
    relatedProcesses: ['Cell adhesion', 'Permeability control', 'Polarity maintenance']
  },
  {
    id: 'gap-junction', name: 'Gap Junction', category: 'cells',
    description: 'Channel connections between adjacent cells',
    characteristics: ['Connexins', 'Ion passage', 'Electrical coupling'],
    applications: ['Cell communication', 'Cardiac conduction', 'Tissue coordination'],
    relatedProcesses: ['Ion exchange', 'Signal propagation', 'Metabolite sharing']
  },
  {
    id: 'plasmodesmata', name: 'Plasmodesmata', category: 'cells',
    description: 'Channels between plant cells',
    characteristics: ['ER continuous', 'Size exclusion', 'Symplastic transport'],
    applications: ['Plant cell communication', 'Nutrient transport', 'Viral spread'],
    relatedProcesses: ['Symplastic transport', 'Signal transmission', 'Macromolecule movement']
  },

  // ==================== GENETICS ====================
  {
    id: 'dna', name: 'DNA', category: 'genetics',
    description: 'Double helix molecule carrying genetic information',
    characteristics: ['Double helix', 'A-T and G-C pairing', 'Sugar-phosphate backbone'],
    applications: ['Heredity', 'Forensics', 'Genetic engineering', 'Evolution studies'],
    relatedProcesses: ['Replication', 'Transcription', 'Mutation']
  },
  {
    id: 'rna', name: 'RNA', category: 'genetics',
    description: 'Single-stranded molecule involved in protein synthesis',
    characteristics: ['Single strand', 'Ribose sugar', 'Uracil instead of thymine'],
    applications: ['Gene expression', 'Protein synthesis', 'Gene regulation'],
    relatedProcesses: ['Transcription', 'Translation', 'Splicing']
  },
  {
    id: 'chromosome', name: 'Chromosome', category: 'genetics',
    description: 'Condensed DNA structure in cell nucleus',
    characteristics: ['Chromatin condensation', 'Histones', 'Centromere', 'Telomeres'],
    applications: ['Heredity', 'Cell division', 'Karyotyping', 'Genetic disorders'],
    relatedProcesses: ['Mitosis', 'Meiosis', 'Crossing over']
  },
  {
    id: 'gene', name: 'Gene', category: 'genetics',
    description: 'Unit of heredity, segment of DNA coding for a trait',
    characteristics: ['Codes for proteins', 'Has promoter and terminator', 'Can be regulated'],
    applications: ['Trait inheritance', 'Genetic engineering', 'Disease diagnosis'],
    relatedProcesses: ['Expression', 'Regulation', 'Mutation']
  },
  {
    id: 'plasmid', name: 'Plasmid', category: 'genetics',
    description: 'Small circular DNA in bacteria used for gene transfer',
    characteristics: ['Circular DNA', 'Independent replication', 'Can carry genes'],
    applications: ['Cloning', 'Gene transfer', 'Biotechnology', 'Antibiotic resistance'],
    relatedProcesses: ['Transformation', 'Conjugation', 'Replication']
  },
  {
    id: 'allele', name: 'Allele', category: 'genetics',
    description: 'Different versions of a gene',
    characteristics: ['Dominant or recessive', 'Multiple per gene', 'Inherited from parents'],
    applications: ['Trait prediction', 'Punnett squares', 'Population genetics'],
    relatedProcesses: ['Mendelian inheritance', 'Dominance', 'Segregation']
  },
  {
    id: 'mutation', name: 'Mutation', category: 'genetics',
    description: 'Change in DNA sequence',
    characteristics: ['Point mutations', 'Insertions/deletions', 'Can be beneficial/harmful'],
    applications: ['Evolution', 'Genetic diversity', 'Disease research'],
    relatedProcesses: ['DNA replication', 'Natural selection', 'Genetic variation']
  },
  {
    id: 'transcription-factor', name: 'Transcription Factor', category: 'genetics',
    description: 'Protein that regulates gene expression',
    characteristics: ['DNA-binding', 'Regulatory', 'Signal responsive'],
    applications: ['Gene regulation', 'Development', 'Cell differentiation'],
    relatedProcesses: ['Transcription', 'Gene expression', 'Cell signaling']
  },
  {
    id: 'mrna', name: 'mRNA', category: 'genetics',
    description: 'Messenger RNA carrying genetic code to ribosomes',
    characteristics: ['5\' cap', 'Poly-A tail', 'Codons', 'Spliced'],
    applications: ['Protein synthesis', 'Gene expression analysis', 'mRNA vaccines'],
    relatedProcesses: ['Transcription', 'Translation', 'Splicing']
  },
  {
    id: 'trna', name: 'tRNA', category: 'genetics',
    description: 'Transfer RNA bringing amino acids to ribosomes',
    characteristics: ['Cloverleaf structure', 'Anticodon', 'Amino acid attachment'],
    applications: ['Translation', 'Protein synthesis', 'Codon studies'],
    relatedProcesses: ['Translation', 'Aminoacylation', 'Ribosome interaction']
  },
  {
    id: 'rrna', name: 'rRNA', category: 'genetics',
    description: 'Ribosomal RNA forming ribosome structure',
    characteristics: ['Structural component', 'Catalytic activity', 'Highly conserved'],
    applications: ['Ribosome function', 'Phylogenetics', 'Antibiotic targets'],
    relatedProcesses: ['Translation', 'Ribosome assembly', 'Peptide bond formation']
  },
  {
    id: 'sirna', name: 'siRNA', category: 'genetics',
    description: 'Small interfering RNA for gene silencing',
    characteristics: ['20-25 nucleotides', 'Double-stranded', 'RISC complex'],
    applications: ['Gene knockdown', 'Research tools', 'Therapeutics'],
    relatedProcesses: ['RNA interference', 'Gene silencing', 'mRNA degradation']
  },
  {
    id: 'mirna', name: 'miRNA', category: 'genetics',
    description: 'MicroRNA regulating gene expression post-transcriptionally',
    characteristics: ['22 nucleotides', 'Gene regulation', 'Partial complementarity'],
    applications: ['Gene regulation', 'Disease biomarkers', 'Cancer research'],
    relatedProcesses: ['Gene silencing', 'Translation inhibition', 'mRNA stability']
  },
  {
    id: 'crispr', name: 'CRISPR-Cas9', category: 'genetics',
    description: 'Gene editing system derived from bacterial immunity',
    characteristics: ['Guide RNA', 'Cas9 nuclease', 'Precise cutting'],
    applications: ['Gene editing', 'Gene therapy', 'Research', 'Agriculture'],
    relatedProcesses: ['DNA cutting', 'Homologous repair', 'Non-homologous end joining']
  },
  {
    id: 'epigenetics', name: 'Epigenetic Marks', category: 'genetics',
    description: 'Heritable changes not involving DNA sequence',
    characteristics: ['DNA methylation', 'Histone modification', 'Heritable'],
    applications: ['Development', 'Cancer research', 'Aging studies'],
    relatedProcesses: ['Gene silencing', 'X-inactivation', 'Imprinting']
  },
  {
    id: 'telomere', name: 'Telomere', category: 'genetics',
    description: 'Protective caps at chromosome ends',
    characteristics: ['TTAGGG repeats', 'Shelterin complex', 'Shortens with division'],
    applications: ['Aging research', 'Cancer biology', 'Cell immortalization'],
    relatedProcesses: ['DNA replication', 'Telomerase activity', 'Cellular senescence']
  },
  {
    id: 'centromere', name: 'Centromere', category: 'genetics',
    description: 'Chromosome region for spindle attachment',
    characteristics: ['Kinetochore', 'Sister chromatid cohesion', 'Essential for division'],
    applications: ['Cell division', 'Chromosome segregation', 'Karyotyping'],
    relatedProcesses: ['Mitosis', 'Meiosis', 'Spindle attachment']
  },
  {
    id: 'promoter', name: 'Promoter', category: 'genetics',
    description: 'DNA region initiating gene transcription',
    characteristics: ['TATA box', 'Transcription factor binding', 'Upstream of gene'],
    applications: ['Gene expression', 'Biotechnology', 'Reporter assays'],
    relatedProcesses: ['Transcription initiation', 'Gene regulation', 'RNA polymerase binding']
  },
  {
    id: 'enhancer', name: 'Enhancer', category: 'genetics',
    description: 'DNA sequence increasing gene expression',
    characteristics: ['Distance-independent', 'Tissue-specific', 'Activator binding'],
    applications: ['Gene regulation', 'Developmental biology', 'Gene therapy'],
    relatedProcesses: ['Transcription enhancement', 'DNA looping', 'Cell differentiation']
  },
  {
    id: 'intron', name: 'Intron', category: 'genetics',
    description: 'Non-coding sequence within genes',
    characteristics: ['Spliced out', 'Contains regulatory elements', 'Variable length'],
    applications: ['Splicing studies', 'Gene structure', 'Alternative splicing'],
    relatedProcesses: ['Splicing', 'Gene expression', 'Spliceosome assembly']
  },
  {
    id: 'exon', name: 'Exon', category: 'genetics',
    description: 'Coding sequence within genes',
    characteristics: ['Protein coding', 'Spliced together', 'Form mature mRNA'],
    applications: ['Protein studies', 'Gene structure', 'Exome sequencing'],
    relatedProcesses: ['Splicing', 'Translation', 'Exon shuffling']
  },

  // ==================== ANATOMY ====================
  {
    id: 'neuron', name: 'Neuron', category: 'anatomy',
    description: 'Nerve cell that transmits electrical signals',
    characteristics: ['Dendrites', 'Axon', 'Synapse', 'Action potential'],
    applications: ['Neural communication', 'Brain function', 'Nervous system'],
    relatedProcesses: ['Action potential', 'Neurotransmission', 'Synaptic plasticity']
  },
  {
    id: 'muscle-fiber', name: 'Muscle Fiber', category: 'anatomy',
    description: 'Contractile cell for movement',
    characteristics: ['Sarcomeres', 'Actin and myosin', 'Striated or smooth'],
    applications: ['Movement', 'Posture', 'Heat production'],
    relatedProcesses: ['Contraction', 'Relaxation', 'Metabolism']
  },
  {
    id: 'red-blood-cell', name: 'Red Blood Cell', category: 'anatomy',
    description: 'Oxygen-carrying cell in blood',
    characteristics: ['No nucleus', 'Hemoglobin', 'Biconcave shape', 'Flexible'],
    applications: ['Oxygen transport', 'CO2 removal', 'Blood typing'],
    relatedProcesses: ['Gas exchange', 'Circulation', 'Hemolysis']
  },
  {
    id: 'white-blood-cell', name: 'White Blood Cell', category: 'anatomy',
    description: 'Immune system defender cells',
    characteristics: ['Nucleus present', 'Various types', 'Mobile', 'Phagocytic'],
    applications: ['Immune defense', 'Inflammation', 'Disease resistance'],
    relatedProcesses: ['Phagocytosis', 'Antibody production', 'Inflammation']
  },
  {
    id: 'stem-cell', name: 'Stem Cell', category: 'anatomy',
    description: 'Undifferentiated cell with self-renewal capacity',
    characteristics: ['Self-renewal', 'Differentiation potential', 'Pluripotent/multipotent'],
    applications: ['Tissue repair', 'Regenerative medicine', 'Research'],
    relatedProcesses: ['Differentiation', 'Self-renewal', 'Development']
  },
  {
    id: 'heart', name: 'Heart', category: 'anatomy',
    description: 'Muscular pump for blood circulation',
    characteristics: ['Four chambers', 'Cardiac muscle', 'Rhythmic contraction'],
    applications: ['Blood circulation', 'Oxygen delivery', 'Nutrient transport'],
    relatedProcesses: ['Cardiac cycle', 'Blood pressure', 'Circulation']
  },
  {
    id: 'lung', name: 'Lung', category: 'anatomy',
    description: 'Organ for gas exchange with air',
    characteristics: ['Alveoli', 'Large surface area', 'Thin membranes'],
    applications: ['Respiration', 'Gas exchange', 'pH regulation'],
    relatedProcesses: ['Breathing', 'Gas exchange', 'Ventilation']
  },
  {
    id: 'liver', name: 'Liver', category: 'anatomy',
    description: 'Largest internal organ for metabolism and detoxification',
    characteristics: ['Lobules', 'Hepatocytes', 'Bile production', 'Regenerative'],
    applications: ['Detoxification', 'Metabolism', 'Protein synthesis', 'Bile production'],
    relatedProcesses: ['Gluconeogenesis', 'Detoxification', 'Protein synthesis']
  },
  {
    id: 'kidney', name: 'Kidney', category: 'anatomy',
    description: 'Organ for blood filtration and urine production',
    characteristics: ['Nephrons', 'Cortex and medulla', 'Filtration'],
    applications: ['Waste removal', 'Electrolyte balance', 'Blood pressure regulation'],
    relatedProcesses: ['Filtration', 'Reabsorption', 'Secretion']
  },
  {
    id: 'brain', name: 'Brain', category: 'anatomy',
    description: 'Central nervous system control center',
    characteristics: ['Cerebrum', 'Cerebellum', 'Brain stem', 'Neurons'],
    applications: ['Cognition', 'Motor control', 'Sensory processing'],
    relatedProcesses: ['Neural transmission', 'Learning', 'Memory']
  },
  {
    id: 'skin', name: 'Skin', category: 'anatomy',
    description: 'Largest organ providing protection and sensation',
    characteristics: ['Epidermis', 'Dermis', 'Hypodermis', 'Sensory receptors'],
    applications: ['Protection', 'Temperature regulation', 'Sensation'],
    relatedProcesses: ['Sweating', 'Vitamin D synthesis', 'Wound healing']
  },
  {
    id: 'bone', name: 'Bone Tissue', category: 'anatomy',
    description: 'Rigid connective tissue forming skeleton',
    characteristics: ['Osteocytes', 'Calcium matrix', 'Marrow cavity'],
    applications: ['Support', 'Protection', 'Blood cell production', 'Mineral storage'],
    relatedProcesses: ['Ossification', 'Remodeling', 'Hematopoiesis']
  },
  {
    id: 'cartilage', name: 'Cartilage', category: 'anatomy',
    description: 'Flexible connective tissue',
    characteristics: ['Chondrocytes', 'Avascular', 'Flexible', 'Proteoglycan matrix'],
    applications: ['Joint cushioning', 'Structural support', 'Growth plates'],
    relatedProcesses: ['Chondrogenesis', 'Joint movement', 'Growth']
  },
  {
    id: 'adipose', name: 'Adipose Tissue', category: 'anatomy',
    description: 'Fat storage tissue',
    characteristics: ['Adipocytes', 'Energy storage', 'Insulation', 'Endocrine function'],
    applications: ['Energy storage', 'Insulation', 'Hormone production'],
    relatedProcesses: ['Lipogenesis', 'Lipolysis', 'Thermogenesis']
  },
  {
    id: 'blood-vessel', name: 'Blood Vessel', category: 'anatomy',
    description: 'Tubes carrying blood throughout body',
    characteristics: ['Arteries', 'Veins', 'Capillaries', 'Endothelium'],
    applications: ['Blood transport', 'Nutrient delivery', 'Waste removal'],
    relatedProcesses: ['Circulation', 'Vasoconstriction', 'Vasodilation']
  },
  {
    id: 'lymph-node', name: 'Lymph Node', category: 'anatomy',
    description: 'Immune system filtering organ',
    characteristics: ['Lymphocytes', 'Filtration', 'Antibody production'],
    applications: ['Immune response', 'Pathogen filtering', 'Lymph drainage'],
    relatedProcesses: ['Immune activation', 'Lymph filtration', 'Antibody production']
  },
  {
    id: 'spleen', name: 'Spleen', category: 'anatomy',
    description: 'Blood filtering and immune organ',
    characteristics: ['Red pulp', 'White pulp', 'Blood storage'],
    applications: ['Blood filtration', 'Immune response', 'RBC recycling'],
    relatedProcesses: ['Blood filtering', 'Immune activation', 'Iron recycling']
  },
  {
    id: 'pancreas', name: 'Pancreas', category: 'anatomy',
    description: 'Dual-function gland for digestion and blood sugar',
    characteristics: ['Exocrine function', 'Endocrine function', 'Islets of Langerhans'],
    applications: ['Digestion', 'Blood sugar regulation', 'Enzyme secretion'],
    relatedProcesses: ['Insulin secretion', 'Glucagon secretion', 'Enzyme release']
  },
  {
    id: 'thyroid', name: 'Thyroid Gland', category: 'anatomy',
    description: 'Endocrine gland regulating metabolism',
    characteristics: ['Butterfly shaped', 'Thyroid hormones', 'Iodine requirement'],
    applications: ['Metabolism regulation', 'Growth', 'Development'],
    relatedProcesses: ['T3/T4 production', 'Metabolic rate control', 'Calcium regulation']
  },
  {
    id: 'adrenal', name: 'Adrenal Gland', category: 'anatomy',
    description: 'Stress response hormone gland',
    characteristics: ['Cortex', 'Medulla', 'Multiple hormones'],
    applications: ['Stress response', 'Metabolism', 'Blood pressure'],
    relatedProcesses: ['Cortisol release', 'Adrenaline release', 'Aldosterone secretion']
  },
  {
    id: 'intestine', name: 'Intestines', category: 'anatomy',
    description: 'Digestive tract for nutrient absorption',
    characteristics: ['Villi', 'Microvilli', 'Peristalsis', 'Microbiome'],
    applications: ['Digestion', 'Nutrient absorption', 'Waste processing'],
    relatedProcesses: ['Absorption', 'Peristalsis', 'Secretion']
  },
  {
    id: 'stomach', name: 'Stomach', category: 'anatomy',
    description: 'Organ for food digestion with acid',
    characteristics: ['Gastric glands', 'HCl production', 'Pepsin', 'Mucus lining'],
    applications: ['Digestion', 'Protein breakdown', 'Pathogen killing'],
    relatedProcesses: ['Acid secretion', 'Enzyme activation', 'Churning']
  },
  {
    id: 'eye', name: 'Eye', category: 'anatomy',
    description: 'Organ of sight',
    characteristics: ['Retina', 'Lens', 'Cornea', 'Photoreceptors'],
    applications: ['Vision', 'Light detection', 'Color perception'],
    relatedProcesses: ['Phototransduction', 'Accommodation', 'Visual processing']
  },
  {
    id: 'ear', name: 'Ear', category: 'anatomy',
    description: 'Organ of hearing and balance',
    characteristics: ['Cochlea', 'Vestibular system', 'Hair cells', 'Ossicles'],
    applications: ['Hearing', 'Balance', 'Sound localization'],
    relatedProcesses: ['Sound transduction', 'Balance sensing', 'Signal processing']
  },

  // ==================== ECOLOGY ====================
  {
    id: 'ecosystem', name: 'Ecosystem', category: 'ecology',
    description: 'Community of organisms and their environment',
    characteristics: ['Biotic and abiotic factors', 'Energy flow', 'Nutrient cycling'],
    applications: ['Conservation', 'Environmental studies', 'Biodiversity'],
    relatedProcesses: ['Food chains', 'Succession', 'Nutrient cycles']
  },
  {
    id: 'population', name: 'Population', category: 'ecology',
    description: 'Group of organisms of same species in an area',
    characteristics: ['Density', 'Distribution', 'Growth rate', 'Age structure'],
    applications: ['Conservation', 'Resource management', 'Disease control'],
    relatedProcesses: ['Growth', 'Competition', 'Migration']
  },
  {
    id: 'food-chain', name: 'Food Chain', category: 'ecology',
    description: 'Linear energy transfer sequence between organisms',
    characteristics: ['Producers to consumers', 'Energy flow', 'Trophic levels'],
    applications: ['Ecology studies', 'Conservation', 'Pest control'],
    relatedProcesses: ['Energy transfer', 'Predation', 'Decomposition']
  },
  {
    id: 'food-web', name: 'Food Web', category: 'ecology',
    description: 'Interconnected food chains in an ecosystem',
    characteristics: ['Multiple pathways', 'Complex interactions', 'Stability'],
    applications: ['Ecosystem modeling', 'Conservation', 'Impact assessment'],
    relatedProcesses: ['Energy flow', 'Species interactions', 'Ecosystem stability']
  },
  {
    id: 'symbiosis', name: 'Symbiosis', category: 'ecology',
    description: 'Close relationship between different species',
    characteristics: ['Mutualism/commensalism/parasitism', 'Long-term interaction'],
    applications: ['Ecology', 'Evolution', 'Agriculture'],
    relatedProcesses: ['Coevolution', 'Nutrient exchange', 'Protection']
  },
  {
    id: 'carbon-cycle', name: 'Carbon Cycle', category: 'ecology',
    description: 'Movement of carbon through ecosystems',
    characteristics: ['Photosynthesis', 'Respiration', 'Decomposition', 'Fossil fuels'],
    applications: ['Climate studies', 'Carbon sequestration', 'Global warming'],
    relatedProcesses: ['Photosynthesis', 'Respiration', 'Combustion']
  },
  {
    id: 'nitrogen-cycle', name: 'Nitrogen Cycle', category: 'ecology',
    description: 'Transformation of nitrogen through ecosystems',
    characteristics: ['Nitrogen fixation', 'Nitrification', 'Denitrification'],
    applications: ['Agriculture', 'Soil health', 'Pollution studies'],
    relatedProcesses: ['Fixation', 'Nitrification', 'Denitrification']
  },
  {
    id: 'water-cycle', name: 'Water Cycle', category: 'ecology',
    description: 'Continuous movement of water through environment',
    characteristics: ['Evaporation', 'Precipitation', 'Runoff', 'Transpiration'],
    applications: ['Climate studies', 'Water management', 'Agriculture'],
    relatedProcesses: ['Evaporation', 'Condensation', 'Precipitation']
  },
  {
    id: 'phosphorus-cycle', name: 'Phosphorus Cycle', category: 'ecology',
    description: 'Movement of phosphorus through ecosystems',
    characteristics: ['No atmospheric component', 'Rock weathering', 'Sedimentation'],
    applications: ['Agriculture', 'Water quality', 'Eutrophication studies'],
    relatedProcesses: ['Weathering', 'Uptake', 'Sedimentation']
  },
  {
    id: 'succession', name: 'Ecological Succession', category: 'ecology',
    description: 'Gradual change in species composition over time',
    characteristics: ['Pioneer species', 'Climax community', 'Primary/secondary'],
    applications: ['Restoration ecology', 'Conservation', 'Land management'],
    relatedProcesses: ['Colonization', 'Competition', 'Facilitation']
  },
  {
    id: 'biodiversity', name: 'Biodiversity', category: 'ecology',
    description: 'Variety of life in an ecosystem',
    characteristics: ['Species richness', 'Genetic diversity', 'Ecosystem diversity'],
    applications: ['Conservation', 'Ecosystem services', 'Medicine'],
    relatedProcesses: ['Speciation', 'Extinction', 'Adaptation']
  },
  {
    id: 'carrying-capacity', name: 'Carrying Capacity', category: 'ecology',
    description: 'Maximum population an environment can sustain',
    characteristics: ['Resource limited', 'Dynamic', 'Density-dependent'],
    applications: ['Population management', 'Conservation', 'Resource planning'],
    relatedProcesses: ['Population growth', 'Resource depletion', 'Competition']
  },
  {
    id: 'niche', name: 'Ecological Niche', category: 'ecology',
    description: 'Role and position of species in ecosystem',
    characteristics: ['Habitat', 'Diet', 'Activity patterns', 'Interactions'],
    applications: ['Species conservation', 'Invasive species', 'Community ecology'],
    relatedProcesses: ['Competition', 'Specialization', 'Niche partitioning']
  },
  {
    id: 'trophic-level', name: 'Trophic Level', category: 'ecology',
    description: 'Position in food chain hierarchy',
    characteristics: ['Energy transfer', '10% rule', 'Biomass pyramid'],
    applications: ['Ecosystem analysis', 'Fishing quotas', 'Conservation'],
    relatedProcesses: ['Energy flow', 'Biomass transfer', 'Population dynamics']
  },
  {
    id: 'keystone-species', name: 'Keystone Species', category: 'ecology',
    description: 'Species with disproportionate ecosystem impact',
    characteristics: ['Critical role', 'Low abundance possible', 'Cascading effects'],
    applications: ['Conservation priorities', 'Ecosystem management', 'Rewilding'],
    relatedProcesses: ['Predation', 'Habitat modification', 'Trophic cascades']
  },
  {
    id: 'invasive-species', name: 'Invasive Species', category: 'ecology',
    description: 'Non-native species causing ecological harm',
    characteristics: ['Rapid reproduction', 'No natural predators', 'Competitive'],
    applications: ['Conservation', 'Ecosystem restoration', 'Biosecurity'],
    relatedProcesses: ['Competition', 'Predation', 'Habitat modification']
  },
  {
    id: 'biome', name: 'Biome', category: 'ecology',
    description: 'Large-scale ecosystem type defined by climate',
    characteristics: ['Climate determined', 'Characteristic species', 'Geographic distribution'],
    applications: ['Climate studies', 'Conservation', 'Biogeography'],
    relatedProcesses: ['Climate adaptation', 'Migration', 'Speciation']
  },
  {
    id: 'coral-reef', name: 'Coral Reef', category: 'ecology',
    description: 'Marine ecosystem built by coral organisms',
    characteristics: ['High biodiversity', 'Calcium carbonate structure', 'Symbiotic'],
    applications: ['Marine conservation', 'Tourism', 'Fisheries'],
    relatedProcesses: ['Calcification', 'Symbiosis', 'Bleaching']
  },
  {
    id: 'wetland', name: 'Wetland', category: 'ecology',
    description: 'Ecosystem where water covers soil',
    characteristics: ['Water saturation', 'Unique vegetation', 'Carbon storage'],
    applications: ['Water filtration', 'Flood control', 'Wildlife habitat'],
    relatedProcesses: ['Decomposition', 'Nutrient cycling', 'Water filtration']
  },

  // ==================== BIOCHEMISTRY ====================
  {
    id: 'enzyme', name: 'Enzyme', category: 'biochemistry',
    description: 'Biological catalyst speeding up reactions',
    characteristics: ['Protein structure', 'Active site', 'Substrate specific', 'Reusable'],
    applications: ['Metabolism', 'Digestion', 'Industry', 'Medicine'],
    relatedProcesses: ['Catalysis', 'Regulation', 'Inhibition']
  },
  {
    id: 'atp', name: 'ATP', category: 'biochemistry',
    description: 'Energy currency of the cell',
    characteristics: ['Adenosine + 3 phosphates', 'High-energy bonds', 'Readily available'],
    applications: ['Energy transfer', 'Cellular work', 'Metabolism'],
    relatedProcesses: ['Hydrolysis', 'Synthesis', 'Energy coupling']
  },
  {
    id: 'protein', name: 'Protein', category: 'biochemistry',
    description: 'Polymer of amino acids with diverse functions',
    characteristics: ['20 amino acids', '4 structural levels', 'Diverse shapes'],
    applications: ['Enzymes', 'Structure', 'Transport', 'Defense'],
    relatedProcesses: ['Synthesis', 'Folding', 'Denaturation']
  },
  {
    id: 'carbohydrate', name: 'Carbohydrate', category: 'biochemistry',
    description: 'Sugar molecules for energy and structure',
    characteristics: ['CHO ratio', 'Monosaccharides to polysaccharides', 'Energy storage'],
    applications: ['Energy source', 'Cell structure', 'Cell recognition'],
    relatedProcesses: ['Glycolysis', 'Photosynthesis', 'Digestion']
  },
  {
    id: 'lipid', name: 'Lipid', category: 'biochemistry',
    description: 'Hydrophobic molecules for energy and membranes',
    characteristics: ['Fatty acids', 'Hydrophobic', 'Long-term energy'],
    applications: ['Membranes', 'Energy storage', 'Signaling', 'Insulation'],
    relatedProcesses: ['Metabolism', 'Synthesis', 'Transport']
  },
  {
    id: 'hemoglobin', name: 'Hemoglobin', category: 'biochemistry',
    description: 'Oxygen-carrying protein in blood',
    characteristics: ['Iron-containing', 'Four subunits', 'Cooperative binding'],
    applications: ['Oxygen transport', 'Medical diagnostics', 'Blood diseases'],
    relatedProcesses: ['Oxygen binding', 'Carbon dioxide transport', 'pH buffering']
  },
  {
    id: 'glucose', name: 'Glucose', category: 'biochemistry',
    description: 'Primary energy source for cells',
    characteristics: ['6-carbon sugar', 'Ring structure', 'Water soluble'],
    applications: ['Energy metabolism', 'Diabetes research', 'Food industry'],
    relatedProcesses: ['Glycolysis', 'Gluconeogenesis', 'Fermentation']
  },
  {
    id: 'amino-acid', name: 'Amino Acid', category: 'biochemistry',
    description: 'Building blocks of proteins',
    characteristics: ['Amino group', 'Carboxyl group', 'R group', '20 standard types'],
    applications: ['Protein synthesis', 'Nutrition', 'Medicine'],
    relatedProcesses: ['Translation', 'Peptide bond formation', 'Deamination']
  },
  {
    id: 'nucleotide', name: 'Nucleotide', category: 'biochemistry',
    description: 'Building blocks of nucleic acids',
    characteristics: ['Base', 'Sugar', 'Phosphate', 'ATP/GTP energy'],
    applications: ['DNA/RNA synthesis', 'Energy transfer', 'Signaling'],
    relatedProcesses: ['Replication', 'Transcription', 'Energy metabolism']
  },
  {
    id: 'fatty-acid', name: 'Fatty Acid', category: 'biochemistry',
    description: 'Long hydrocarbon chains for energy',
    characteristics: ['Saturated/unsaturated', 'Hydrophobic', 'Energy dense'],
    applications: ['Membrane structure', 'Energy storage', 'Signaling'],
    relatedProcesses: ['Beta oxidation', 'Lipogenesis', 'Membrane formation']
  },
  {
    id: 'glycogen', name: 'Glycogen', category: 'biochemistry',
    description: 'Storage form of glucose in animals',
    characteristics: ['Branched polymer', 'Liver and muscle', 'Quick energy'],
    applications: ['Energy storage', 'Blood sugar regulation', 'Exercise physiology'],
    relatedProcesses: ['Glycogenesis', 'Glycogenolysis', 'Blood sugar control']
  },
  {
    id: 'starch', name: 'Starch', category: 'biochemistry',
    description: 'Storage form of glucose in plants',
    characteristics: ['Amylose and amylopectin', 'Plant storage', 'Digestible'],
    applications: ['Food', 'Industry', 'Biofuel'],
    relatedProcesses: ['Photosynthesis', 'Digestion', 'Storage']
  },
  {
    id: 'cellulose', name: 'Cellulose', category: 'biochemistry',
    description: 'Structural polysaccharide in plant cell walls',
    characteristics: ['Beta linkages', 'Indigestible to humans', 'Strong fibers'],
    applications: ['Paper', 'Textiles', 'Dietary fiber'],
    relatedProcesses: ['Cell wall synthesis', 'Fiber digestion', 'Plant growth']
  },
  {
    id: 'cholesterol', name: 'Cholesterol', category: 'biochemistry',
    description: 'Steroid molecule for membranes and hormones',
    characteristics: ['Steroid structure', 'Membrane component', 'Hormone precursor'],
    applications: ['Membrane fluidity', 'Hormone synthesis', 'Heart disease'],
    relatedProcesses: ['Steroid synthesis', 'Membrane regulation', 'Bile production']
  },
  {
    id: 'nadh', name: 'NADH', category: 'biochemistry',
    description: 'Electron carrier in metabolism',
    characteristics: ['Reduced form', 'Electron donor', 'Energy metabolism'],
    applications: ['Cellular respiration', 'Energy production', 'Redox reactions'],
    relatedProcesses: ['Electron transport', 'ATP synthesis', 'Glycolysis']
  },
  {
    id: 'fadh2', name: 'FADH2', category: 'biochemistry',
    description: 'Electron carrier in metabolism',
    characteristics: ['Reduced form', 'Electron donor', 'Krebs cycle product'],
    applications: ['Cellular respiration', 'Energy production', 'Beta oxidation'],
    relatedProcesses: ['Electron transport', 'ATP synthesis', 'Fatty acid oxidation']
  },
  {
    id: 'coenzyme-a', name: 'Coenzyme A', category: 'biochemistry',
    description: 'Carrier of acyl groups in metabolism',
    characteristics: ['Thiol group', 'Acetyl carrier', 'Central metabolism'],
    applications: ['Fatty acid metabolism', 'Krebs cycle', 'Acetylation'],
    relatedProcesses: ['Acetyl-CoA formation', 'Fatty acid synthesis', 'Krebs cycle entry']
  },
  {
    id: 'insulin', name: 'Insulin', category: 'biochemistry',
    description: 'Hormone regulating blood glucose',
    characteristics: ['Peptide hormone', 'Beta cells', 'Glucose uptake'],
    applications: ['Diabetes treatment', 'Blood sugar control', 'Metabolism'],
    relatedProcesses: ['Glucose uptake', 'Glycogen synthesis', 'Lipogenesis']
  },
  {
    id: 'glucagon', name: 'Glucagon', category: 'biochemistry',
    description: 'Hormone raising blood glucose',
    characteristics: ['Peptide hormone', 'Alpha cells', 'Opposes insulin'],
    applications: ['Blood sugar control', 'Diabetes management', 'Metabolism'],
    relatedProcesses: ['Glycogenolysis', 'Gluconeogenesis', 'Lipolysis']
  },
  {
    id: 'krebs-cycle', name: 'Krebs Cycle', category: 'biochemistry',
    description: 'Central metabolic pathway in mitochondria',
    characteristics: ['8 steps', 'Acetyl-CoA oxidation', 'NADH/FADH2 production'],
    applications: ['Energy metabolism', 'Biosynthesis', 'Disease research'],
    relatedProcesses: ['Acetyl-CoA oxidation', 'Electron carrier reduction', 'CO2 release']
  },
  {
    id: 'glycolysis', name: 'Glycolysis', category: 'biochemistry',
    description: 'Glucose breakdown pathway in cytoplasm',
    characteristics: ['10 steps', 'No oxygen required', 'Pyruvate production'],
    applications: ['Energy metabolism', 'Cancer research', 'Exercise physiology'],
    relatedProcesses: ['Glucose breakdown', 'ATP production', 'Pyruvate formation']
  },
  {
    id: 'photosystem', name: 'Photosystem', category: 'biochemistry',
    description: 'Light-harvesting complex in photosynthesis',
    characteristics: ['Chlorophyll', 'Reaction center', 'PSI and PSII'],
    applications: ['Photosynthesis research', 'Solar energy', 'Agriculture'],
    relatedProcesses: ['Light absorption', 'Electron excitation', 'Water splitting']
  },
  {
    id: 'calvin-cycle', name: 'Calvin Cycle', category: 'biochemistry',
    description: 'Carbon fixation pathway in photosynthesis',
    characteristics: ['RuBisCO enzyme', 'CO2 fixation', 'Sugar synthesis'],
    applications: ['Carbon fixation', 'Agriculture', 'Climate studies'],
    relatedProcesses: ['CO2 fixation', 'Sugar synthesis', 'ATP/NADPH use']
  },
  {
    id: 'oxidative-phosphorylation', name: 'Oxidative Phosphorylation', category: 'biochemistry',
    description: 'ATP synthesis using electron transport',
    characteristics: ['Electron transport chain', 'ATP synthase', 'Proton gradient'],
    applications: ['Energy metabolism', 'Mitochondrial disease', 'Drug targets'],
    relatedProcesses: ['Electron transport', 'Proton pumping', 'ATP synthesis']
  },
  {
    id: 'beta-oxidation', name: 'Beta Oxidation', category: 'biochemistry',
    description: 'Fatty acid breakdown pathway',
    characteristics: ['2-carbon removal', 'Acetyl-CoA production', 'NADH/FADH2'],
    applications: ['Fat metabolism', 'Exercise', 'Ketosis'],
    relatedProcesses: ['Fatty acid breakdown', 'Acetyl-CoA production', 'Energy release']
  },
  {
    id: 'urea-cycle', name: 'Urea Cycle', category: 'biochemistry',
    description: 'Nitrogen waste removal pathway',
    characteristics: ['Ammonia detoxification', 'Liver', 'Urea production'],
    applications: ['Nitrogen metabolism', 'Liver disease', 'Protein metabolism'],
    relatedProcesses: ['Ammonia conversion', 'Urea synthesis', 'Nitrogen excretion']
  }
];

export function searchBiologyComponents(query: string): BiologyComponent[] {
  const lowerQuery = query.toLowerCase();
  return biologyComponents.filter(
    (c) =>
      c.name.toLowerCase().includes(lowerQuery) ||
      c.description.toLowerCase().includes(lowerQuery) ||
      (c.scientificName && c.scientificName.toLowerCase().includes(lowerQuery)) ||
      c.category.toLowerCase().includes(lowerQuery)
  );
}

export function getBiologyComponentById(id: string): BiologyComponent | undefined {
  return biologyComponents.find((c) => c.id === id);
}

export function getBiologyComponentsByCategory(category: BiologyCategory): BiologyComponent[] {
  return biologyComponents.filter((c) => c.category === category);
}
