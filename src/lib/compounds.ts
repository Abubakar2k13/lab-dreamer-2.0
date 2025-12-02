export interface Compound {
  id: string;
  name: string;
  formula: string;
  description: string;
  uses: string[];
  emoji: string;
}

export const compounds: Compound[] = [
  // Essential Life Compounds
  { id: 'water', name: 'Water', formula: 'H₂O', description: 'Essential for all life, universal solvent', uses: ['Drinking', 'Cleaning', 'Chemical reactions', 'Temperature regulation'], emoji: '💧' },
  { id: 'salt', name: 'Salt', formula: 'NaCl', description: 'Sodium chloride, common table salt', uses: ['Food seasoning', 'Preservation', 'Chemical synthesis', 'De-icing'], emoji: '🧂' },
  { id: 'glucose', name: 'Glucose', formula: 'C₆H₁₂O₆', description: 'Simple sugar, primary energy source', uses: ['Energy metabolism', 'Food sweetener', 'IV solutions', 'Fermentation'], emoji: '🍬' },
  { id: 'sucrose', name: 'Sucrose', formula: 'C₁₂H₂₂O₁₁', description: 'Table sugar from sugarcane or beets', uses: ['Sweetening foods', 'Preservative', 'Fermentation', 'Candy making'], emoji: '🍭' },
  { id: 'fructose', name: 'Fructose', formula: 'C₆H₁₂O₆', description: 'Fruit sugar, sweetest natural sugar', uses: ['Natural sweetener', 'Honey', 'Fruit preservation'], emoji: '🍎' },
  { id: 'lactose', name: 'Lactose', formula: 'C₁₂H₂₂O₁₁', description: 'Milk sugar', uses: ['Dairy products', 'Infant nutrition', 'Pharmaceuticals'], emoji: '🥛' },
  
  // Gases
  { id: 'carbon-dioxide', name: 'Carbon Dioxide', formula: 'CO₂', description: 'Colorless gas produced by respiration', uses: ['Photosynthesis', 'Carbonated drinks', 'Fire extinguishers', 'Dry ice'], emoji: '💨' },
  { id: 'ammonia', name: 'Ammonia', formula: 'NH₃', description: 'Pungent gas used in fertilizers', uses: ['Fertilizers', 'Cleaning products', 'Refrigerant', 'Chemical synthesis'], emoji: '🧪' },
  { id: 'methane', name: 'Methane', formula: 'CH₄', description: 'Simplest hydrocarbon, natural gas', uses: ['Fuel', 'Heating', 'Electricity generation', 'Chemical feedstock'], emoji: '⛽' },
  { id: 'carbon-monoxide', name: 'Carbon Monoxide', formula: 'CO', description: 'Colorless, odorless toxic gas', uses: ['Metal production', 'Chemical synthesis', 'Fuel gas'], emoji: '☠️' },
  { id: 'nitrogen-dioxide', name: 'Nitrogen Dioxide', formula: 'NO₂', description: 'Reddish-brown toxic gas', uses: ['Chemical synthesis', 'Nitric acid production'], emoji: '🟤' },
  { id: 'sulfur-dioxide', name: 'Sulfur Dioxide', formula: 'SO₂', description: 'Pungent gas from burning sulfur', uses: ['Food preservation', 'Bleaching', 'Wine making'], emoji: '💨' },
  { id: 'hydrogen-sulfide', name: 'Hydrogen Sulfide', formula: 'H₂S', description: 'Rotten egg smell gas', uses: ['Chemical production', 'Heavy water production'], emoji: '🥚' },
  { id: 'ozone', name: 'Ozone', formula: 'O₃', description: 'Triatomic oxygen, protective layer', uses: ['Water purification', 'Air cleaning', 'UV protection'], emoji: '🌍' },
  { id: 'nitrous-oxide', name: 'Nitrous Oxide', formula: 'N₂O', description: 'Laughing gas', uses: ['Anesthetic', 'Rocket propellant', 'Whipped cream'], emoji: '😂' },
  
  // Alcohols
  { id: 'ethanol', name: 'Ethanol', formula: 'C₂H₅OH', description: 'Alcohol found in beverages', uses: ['Beverages', 'Fuel', 'Solvent', 'Disinfectant'], emoji: '🍷' },
  { id: 'methanol', name: 'Methanol', formula: 'CH₃OH', description: 'Toxic wood alcohol', uses: ['Fuel', 'Solvent', 'Antifreeze', 'Chemical production'], emoji: '⚠️' },
  { id: 'isopropanol', name: 'Isopropyl Alcohol', formula: 'C₃H₈O', description: 'Rubbing alcohol', uses: ['Disinfectant', 'Cleaning', 'Solvent', 'Hand sanitizer'], emoji: '🧴' },
  { id: 'glycerol', name: 'Glycerol', formula: 'C₃H₈O₃', description: 'Sweet viscous liquid', uses: ['Moisturizer', 'Food additive', 'Medicine', 'Explosives'], emoji: '💦' },
  
  // Acids
  { id: 'acetic-acid', name: 'Acetic Acid', formula: 'CH₃COOH', description: 'Main component of vinegar', uses: ['Vinegar', 'Food preservation', 'Chemical synthesis', 'Cleaning'], emoji: '🧴' },
  { id: 'sulfuric-acid', name: 'Sulfuric Acid', formula: 'H₂SO₄', description: 'Strong acid used in industry', uses: ['Fertilizer production', 'Battery acid', 'Chemical manufacturing', 'Ore processing'], emoji: '⚗️' },
  { id: 'hydrochloric-acid', name: 'Hydrochloric Acid', formula: 'HCl', description: 'Strong acid found in stomach', uses: ['Digestion', 'Metal cleaning', 'pH adjustment', 'Chemical synthesis'], emoji: '🧪' },
  { id: 'nitric-acid', name: 'Nitric Acid', formula: 'HNO₃', description: 'Strong oxidizing acid', uses: ['Fertilizers', 'Explosives', 'Metal etching', 'Rocket fuel'], emoji: '⚗️' },
  { id: 'phosphoric-acid', name: 'Phosphoric Acid', formula: 'H₃PO₄', description: 'Acid in soft drinks', uses: ['Soft drinks', 'Fertilizers', 'Rust removal', 'Food additive'], emoji: '🥤' },
  { id: 'citric-acid', name: 'Citric Acid', formula: 'C₆H₈O₇', description: 'Found in citrus fruits', uses: ['Food flavoring', 'Preservative', 'Cleaning', 'Pharmaceuticals'], emoji: '🍋' },
  { id: 'lactic-acid', name: 'Lactic Acid', formula: 'C₃H₆O₃', description: 'Produced during exercise', uses: ['Food preservation', 'Cosmetics', 'Pharmaceuticals', 'Biodegradable plastics'], emoji: '💪' },
  { id: 'carbonic-acid', name: 'Carbonic Acid', formula: 'H₂CO₃', description: 'Forms in carbonated water', uses: ['Carbonated drinks', 'Blood pH buffer'], emoji: '🫧' },
  { id: 'formic-acid', name: 'Formic Acid', formula: 'HCOOH', description: 'Found in ant stings', uses: ['Preservative', 'Antibacterial', 'Leather tanning'], emoji: '🐜' },
  { id: 'oxalic-acid', name: 'Oxalic Acid', formula: 'C₂H₂O₄', description: 'Found in spinach', uses: ['Rust removal', 'Bleaching', 'Cleaning'], emoji: '🥬' },
  { id: 'tartaric-acid', name: 'Tartaric Acid', formula: 'C₄H₆O₆', description: 'Found in grapes', uses: ['Wine making', 'Baking powder', 'Food additive'], emoji: '🍇' },
  { id: 'ascorbic-acid', name: 'Ascorbic Acid (Vitamin C)', formula: 'C₆H₈O₆', description: 'Essential vitamin', uses: ['Nutrition', 'Preservative', 'Antioxidant'], emoji: '🍊' },
  
  // Bases
  { id: 'sodium-hydroxide', name: 'Sodium Hydroxide', formula: 'NaOH', description: 'Caustic soda, lye', uses: ['Soap making', 'Drain cleaner', 'Paper production', 'Food processing'], emoji: '🧼' },
  { id: 'potassium-hydroxide', name: 'Potassium Hydroxide', formula: 'KOH', description: 'Caustic potash', uses: ['Liquid soaps', 'Batteries', 'Biodiesel', 'Food processing'], emoji: '🔋' },
  { id: 'calcium-hydroxide', name: 'Calcium Hydroxide', formula: 'Ca(OH)₂', description: 'Slaked lime', uses: ['Mortar', 'Whitewash', 'Water treatment', 'Food processing'], emoji: '🏛️' },
  { id: 'magnesium-hydroxide', name: 'Magnesium Hydroxide', formula: 'Mg(OH)₂', description: 'Milk of magnesia', uses: ['Antacid', 'Laxative', 'Fire retardant'], emoji: '💊' },
  { id: 'ammonium-hydroxide', name: 'Ammonium Hydroxide', formula: 'NH₄OH', description: 'Ammonia solution', uses: ['Cleaning', 'Fertilizers', 'Pharmaceuticals'], emoji: '🧹' },
  
  // Salts
  { id: 'sodium-bicarbonate', name: 'Sodium Bicarbonate', formula: 'NaHCO₃', description: 'Baking soda, common household chemical', uses: ['Baking', 'Antacid', 'Cleaning', 'Fire extinguisher'], emoji: '🧁' },
  { id: 'calcium-carbonate', name: 'Calcium Carbonate', formula: 'CaCO₃', description: 'Found in limestone and chalk', uses: ['Cement', 'Antacid', 'Dietary supplement', 'Water treatment'], emoji: '🪨' },
  { id: 'sodium-carbonate', name: 'Sodium Carbonate', formula: 'Na₂CO₃', description: 'Washing soda', uses: ['Glass making', 'Cleaning', 'Water softening', 'pH buffer'], emoji: '🧺' },
  { id: 'potassium-nitrate', name: 'Potassium Nitrate', formula: 'KNO₃', description: 'Saltpeter', uses: ['Gunpowder', 'Fertilizer', 'Food preservation', 'Fireworks'], emoji: '💥' },
  { id: 'sodium-nitrate', name: 'Sodium Nitrate', formula: 'NaNO₃', description: 'Chile saltpeter', uses: ['Fertilizer', 'Food preservation', 'Explosives'], emoji: '🌱' },
  { id: 'ammonium-nitrate', name: 'Ammonium Nitrate', formula: 'NH₄NO₃', description: 'Powerful fertilizer and explosive', uses: ['Fertilizer', 'Explosives', 'Cold packs'], emoji: '💣' },
  { id: 'copper-sulfate', name: 'Copper Sulfate', formula: 'CuSO₄', description: 'Blue vitriol', uses: ['Fungicide', 'Swimming pools', 'Electroplating', 'Blue pigment'], emoji: '💙' },
  { id: 'iron-sulfate', name: 'Iron Sulfate', formula: 'FeSO₄', description: 'Green vitriol', uses: ['Iron supplement', 'Ink production', 'Water treatment'], emoji: '💚' },
  { id: 'zinc-sulfate', name: 'Zinc Sulfate', formula: 'ZnSO₄', description: 'White vitriol', uses: ['Zinc supplement', 'Fertilizer', 'Eye drops'], emoji: '⚪' },
  { id: 'magnesium-sulfate', name: 'Magnesium Sulfate', formula: 'MgSO₄', description: 'Epsom salt', uses: ['Bath salts', 'Laxative', 'Fertilizer', 'Medical'], emoji: '🛁' },
  { id: 'sodium-chloride', name: 'Sodium Chloride', formula: 'NaCl', description: 'Common table salt', uses: ['Food', 'De-icing', 'Chemical production'], emoji: '🧂' },
  { id: 'potassium-chloride', name: 'Potassium Chloride', formula: 'KCl', description: 'Salt substitute', uses: ['Fertilizer', 'Food additive', 'Medicine'], emoji: '🥗' },
  { id: 'calcium-chloride', name: 'Calcium Chloride', formula: 'CaCl₂', description: 'Road salt', uses: ['De-icing', 'Drying agent', 'Food additive'], emoji: '❄️' },
  { id: 'silver-nitrate', name: 'Silver Nitrate', formula: 'AgNO₃', description: 'Photographic chemical', uses: ['Photography', 'Medical', 'Silver mirrors', 'Ink'], emoji: '📷' },
  { id: 'barium-sulfate', name: 'Barium Sulfate', formula: 'BaSO₄', description: 'Medical contrast agent', uses: ['X-ray imaging', 'Paint pigment', 'Drilling mud'], emoji: '🏥' },
  
  // Peroxides and Bleaches
  { id: 'hydrogen-peroxide', name: 'Hydrogen Peroxide', formula: 'H₂O₂', description: 'Mild antiseptic and bleaching agent', uses: ['Disinfectant', 'Bleaching', 'Rocket fuel', 'Water treatment'], emoji: '💊' },
  { id: 'sodium-hypochlorite', name: 'Sodium Hypochlorite', formula: 'NaClO', description: 'Bleach', uses: ['Disinfectant', 'Bleaching', 'Water treatment', 'Cleaning'], emoji: '🧴' },
  
  // Organic Compounds
  { id: 'benzene', name: 'Benzene', formula: 'C₆H₆', description: 'Aromatic hydrocarbon', uses: ['Chemical synthesis', 'Plastics', 'Rubber', 'Dyes'], emoji: '⭕' },
  { id: 'toluene', name: 'Toluene', formula: 'C₇H₈', description: 'Methylbenzene solvent', uses: ['Paint thinner', 'Glue', 'Fuel additive', 'TNT production'], emoji: '🎨' },
  { id: 'acetone', name: 'Acetone', formula: 'C₃H₆O', description: 'Common solvent', uses: ['Nail polish remover', 'Paint thinner', 'Cleaning', 'Chemical production'], emoji: '💅' },
  { id: 'formaldehyde', name: 'Formaldehyde', formula: 'CH₂O', description: 'Preservative', uses: ['Preservative', 'Plastics', 'Disinfectant', 'Embalming'], emoji: '🧫' },
  { id: 'acetaldehyde', name: 'Acetaldehyde', formula: 'C₂H₄O', description: 'Fruity smelling compound', uses: ['Chemical production', 'Flavoring', 'Perfumes'], emoji: '🍑' },
  { id: 'ethylene', name: 'Ethylene', formula: 'C₂H₄', description: 'Plant hormone, ripening agent', uses: ['Fruit ripening', 'Plastics', 'Antifreeze production'], emoji: '🍌' },
  { id: 'propane', name: 'Propane', formula: 'C₃H₈', description: 'LPG fuel', uses: ['Fuel', 'Heating', 'Cooking', 'Refrigerant'], emoji: '🔥' },
  { id: 'butane', name: 'Butane', formula: 'C₄H₁₀', description: 'Lighter fuel', uses: ['Lighters', 'Fuel', 'Aerosol propellant', 'Refrigerant'], emoji: '🔦' },
  { id: 'octane', name: 'Octane', formula: 'C₈H₁₈', description: 'Gasoline component', uses: ['Fuel', 'Octane rating standard'], emoji: '⛽' },
  { id: 'urea', name: 'Urea', formula: 'CO(NH₂)₂', description: 'Nitrogen-rich compound', uses: ['Fertilizer', 'Animal feed', 'Plastics', 'Skincare'], emoji: '🌿' },
  { id: 'caffeine', name: 'Caffeine', formula: 'C₈H₁₀N₄O₂', description: 'Stimulant in coffee', uses: ['Stimulant', 'Headache relief', 'Energy drinks'], emoji: '☕' },
  { id: 'aspirin', name: 'Aspirin', formula: 'C₉H₈O₄', description: 'Pain reliever', uses: ['Pain relief', 'Anti-inflammatory', 'Blood thinner'], emoji: '💊' },
  { id: 'nicotine', name: 'Nicotine', formula: 'C₁₀H₁₄N₂', description: 'Addictive compound in tobacco', uses: ['Insecticide', 'Nicotine patches'], emoji: '🚬' },
  { id: 'dopamine', name: 'Dopamine', formula: 'C₈H₁₁NO₂', description: 'Pleasure neurotransmitter', uses: ['Medical treatment', 'Neuroscience research'], emoji: '🧠' },
  { id: 'serotonin', name: 'Serotonin', formula: 'C₁₀H₁₂N₂O', description: 'Mood neurotransmitter', uses: ['Medical research', 'Antidepressant targets'], emoji: '😊' },
  { id: 'adrenaline', name: 'Adrenaline', formula: 'C₉H₁₃NO₃', description: 'Fight or flight hormone', uses: ['Emergency medicine', 'Cardiac treatment'], emoji: '💓' },
  { id: 'insulin', name: 'Insulin', formula: 'C₂₅₇H₃₈₃N₆₅O₇₇S₆', description: 'Blood sugar regulating hormone', uses: ['Diabetes treatment'], emoji: '💉' },
  { id: 'penicillin', name: 'Penicillin', formula: 'C₁₆H₁₈N₂O₄S', description: 'First antibiotic', uses: ['Bacterial infections', 'Antibiotics'], emoji: '💊' },
  
  // Polymers and Materials
  { id: 'polyethylene', name: 'Polyethylene', formula: '(C₂H₄)ₙ', description: 'Most common plastic', uses: ['Bags', 'Bottles', 'Packaging', 'Toys'], emoji: '🛍️' },
  { id: 'polystyrene', name: 'Polystyrene', formula: '(C₈H₈)ₙ', description: 'Styrofoam', uses: ['Packaging', 'Insulation', 'Cups', 'Models'], emoji: '☕' },
  { id: 'pvc', name: 'PVC', formula: '(C₂H₃Cl)ₙ', description: 'Polyvinyl chloride', uses: ['Pipes', 'Flooring', 'Wire insulation', 'Records'], emoji: '🎵' },
  { id: 'nylon', name: 'Nylon', formula: '(C₁₂H₂₂N₂O₂)ₙ', description: 'Synthetic polymer', uses: ['Clothing', 'Rope', 'Toothbrush bristles', 'Fishing line'], emoji: '👗' },
  { id: 'teflon', name: 'Teflon', formula: '(C₂F₄)ₙ', description: 'Non-stick coating', uses: ['Cookware', 'Waterproofing', 'Industrial coatings'], emoji: '🍳' },
  { id: 'silicone', name: 'Silicone', formula: '(R₂SiO)ₙ', description: 'Flexible polymer', uses: ['Sealants', 'Lubricants', 'Medical implants', 'Cooking molds'], emoji: '🧤' },
  
  // Industrial Chemicals
  { id: 'sodium-cyanide', name: 'Sodium Cyanide', formula: 'NaCN', description: 'Extremely toxic gold extraction chemical', uses: ['Gold mining', 'Electroplating', 'Chemical synthesis'], emoji: '☠️' },
  { id: 'chloroform', name: 'Chloroform', formula: 'CHCl₃', description: 'Historical anesthetic', uses: ['Solvent', 'Chemical production', 'Historical anesthetic'], emoji: '💤' },
  { id: 'carbon-tetrachloride', name: 'Carbon Tetrachloride', formula: 'CCl₄', description: 'Industrial solvent', uses: ['Dry cleaning (historical)', 'Refrigerant production'], emoji: '🧊' },
  { id: 'silicon-dioxide', name: 'Silicon Dioxide', formula: 'SiO₂', description: 'Sand, quartz', uses: ['Glass making', 'Electronics', 'Concrete', 'Abrasives'], emoji: '🏖️' },
  { id: 'titanium-dioxide', name: 'Titanium Dioxide', formula: 'TiO₂', description: 'White pigment', uses: ['Paint', 'Sunscreen', 'Food coloring', 'Toothpaste'], emoji: '⚪' },
  { id: 'aluminum-oxide', name: 'Aluminum Oxide', formula: 'Al₂O₃', description: 'Corundum, sapphire', uses: ['Abrasives', 'Ceramics', 'Gems', 'Electrical insulators'], emoji: '💎' },
  { id: 'iron-oxide', name: 'Iron Oxide', formula: 'Fe₂O₃', description: 'Rust, hematite', uses: ['Pigments', 'Polishing', 'Magnetic storage'], emoji: '🦀' },
  { id: 'zinc-oxide', name: 'Zinc Oxide', formula: 'ZnO', description: 'White powder', uses: ['Sunscreen', 'Rubber production', 'Ointments', 'Paints'], emoji: '☀️' },
  { id: 'calcium-oxide', name: 'Calcium Oxide', formula: 'CaO', description: 'Quickite, burnt lime', uses: ['Cement', 'Steel production', 'Water treatment'], emoji: '🏗️' },
  
  // Nitrogen compounds
  { id: 'nitric-oxide', name: 'Nitric Oxide', formula: 'NO', description: 'Signaling molecule', uses: ['Medical vasodilator', 'Chemical synthesis'], emoji: '❤️' },
  { id: 'dinitrogen-tetroxide', name: 'Dinitrogen Tetroxide', formula: 'N₂O₄', description: 'Rocket oxidizer', uses: ['Rocket fuel', 'Chemical synthesis'], emoji: '🚀' },
  { id: 'hydrazine', name: 'Hydrazine', formula: 'N₂H₄', description: 'Rocket fuel', uses: ['Rocket propellant', 'Water treatment', 'Chemical production'], emoji: '🚀' },
  
  // Biochemicals
  { id: 'adenosine-triphosphate', name: 'ATP', formula: 'C₁₀H₁₆N₅O₁₃P₃', description: 'Energy currency of cells', uses: ['Cellular energy', 'Biochemical research'], emoji: '⚡' },
  { id: 'dna', name: 'DNA', formula: 'Deoxyribonucleic acid', description: 'Genetic material', uses: ['Heredity', 'Forensics', 'Genetic engineering'], emoji: '🧬' },
  { id: 'rna', name: 'RNA', formula: 'Ribonucleic acid', description: 'Protein synthesis messenger', uses: ['Protein synthesis', 'Gene therapy', 'Vaccines'], emoji: '🧬' },
  { id: 'hemoglobin', name: 'Hemoglobin', formula: 'C₂₉₅₂H₄₆₆₄N₈₁₂O₈₃₂S₈Fe₄', description: 'Oxygen carrier in blood', uses: ['Oxygen transport', 'Blood tests'], emoji: '🩸' },
  { id: 'chlorophyll', name: 'Chlorophyll', formula: 'C₅₅H₇₂MgN₄O₅', description: 'Green plant pigment', uses: ['Photosynthesis', 'Food coloring', 'Supplements'], emoji: '🌿' },
  
  // Explosives
  { id: 'tnt', name: 'TNT', formula: 'C₇H₅N₃O₆', description: 'Trinitrotoluene explosive', uses: ['Mining', 'Demolition', 'Military'], emoji: '💥' },
  { id: 'nitroglycerin', name: 'Nitroglycerin', formula: 'C₃H₅N₃O₉', description: 'Explosive and medicine', uses: ['Dynamite', 'Heart medicine'], emoji: '💔' },
  { id: 'gunpowder', name: 'Gunpowder', formula: 'KNO₃ + C + S', description: 'Black powder', uses: ['Fireworks', 'Ammunition', 'Historical explosives'], emoji: '🎆' },
  
  // Food additives
  { id: 'monosodium-glutamate', name: 'MSG', formula: 'C₅H₈NO₄Na', description: 'Flavor enhancer', uses: ['Food flavoring', 'Umami taste'], emoji: '🍜' },
  { id: 'sodium-benzoate', name: 'Sodium Benzoate', formula: 'C₇H₅NaO₂', description: 'Food preservative', uses: ['Preservative', 'Soft drinks', 'Cosmetics'], emoji: '🥫' },
  { id: 'aspartame', name: 'Aspartame', formula: 'C₁₄H₁₈N₂O₅', description: 'Artificial sweetener', uses: ['Diet drinks', 'Sugar-free foods'], emoji: '🥤' },
  { id: 'saccharin', name: 'Saccharin', formula: 'C₇H₅NO₃S', description: 'Artificial sweetener', uses: ['Sugar substitute', 'Diet foods'], emoji: '🍬' },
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

export function getCompoundById(id: string): Compound | undefined {
  return compounds.find((c) => c.id === id);
}
