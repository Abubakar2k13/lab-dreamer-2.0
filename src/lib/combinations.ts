export type CombinableItem = {
  id: string;
  name: string;
  type: 'element' | 'compound' | 'physics' | 'biology';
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

// Predefined successful combinations - MASSIVELY EXPANDED
export const combinations: Record<string, CombinationResult> = {
  // ==================== HIGHLY REACTIVE ALKALI METALS ====================
  'sodium-water': { success: true, explosive: true, result: { name: 'Violent Explosion!', description: '2Na + 2H₂O → 2NaOH + H₂↑ + HEAT! Sodium reacts violently with water, producing hydrogen gas that ignites. Never try without safety equipment!', emoji: '💥🔥' }},
  'potassium-water': { success: true, explosive: true, result: { name: 'Extreme Explosion!', description: '2K + 2H₂O → 2KOH + H₂↑ Purple flames and violent explosions! More reactive than sodium.', emoji: '💥💜' }},
  'lithium-water': { success: true, explosive: true, result: { name: 'Fizzing Reaction', description: '2Li + 2H₂O → 2LiOH + H₂↑ Lithium floats and fizzes vigorously, less violent than Na/K.', emoji: '🫧💨' }},
  'rubidium-water': { success: true, explosive: true, result: { name: 'Explosive Ignition!', description: '2Rb + 2H₂O → 2RbOH + H₂↑ Even more violent than potassium! Spontaneous ignition.', emoji: '💥🔴' }},
  'cesium-water': { success: true, explosive: true, result: { name: 'Most Violent Explosion!', description: '2Cs + 2H₂O → 2CsOH + H₂↑ The most reactive alkali metal - EXTREMELY DANGEROUS!', emoji: '💥⚡' }},
  'francium-water': { success: true, explosive: true, result: { name: 'Theoretical Mega-Explosion!', description: 'Francium is so rare and radioactive that this reaction has never been observed, but would be the most violent!', emoji: '☢️💥' }},

  // ==================== ELEMENT + ELEMENT REACTIONS ====================
  'hydrogen-oxygen': { success: true, explosive: true, result: { name: 'Water Formation', description: '2H₂ + O₂ → 2H₂O This is how the Hindenburg exploded! Highly exothermic.', emoji: '💧💥' }},
  'sodium-chlorine': { success: true, explosive: true, result: { name: 'Table Salt Formation', description: '2Na + Cl₂ → 2NaCl Bright yellow light as sodium burns in chlorine!', emoji: '🧂✨' }},
  'carbon-oxygen': { success: true, result: { name: 'Carbon Dioxide', description: 'C + O₂ → CO₂ Combustion reaction producing the gas we exhale!', emoji: '💨' }},
  'hydrogen-carbon': { success: true, result: { name: 'Methane', description: 'C + 2H₂ → CH₄ Forms natural gas - simplest hydrocarbon!', emoji: '⛽' }},
  'iron-oxygen': { success: true, result: { name: 'Rust (Iron Oxide)', description: '4Fe + 3O₂ → 2Fe₂O₃ Oxidation - the slow "burning" of iron!', emoji: '🦀' }},
  'iron-sulfur': { success: true, result: { name: 'Iron Sulfide', description: 'Fe + S → FeS When heated, forms black compound with red-hot glow!', emoji: '🔥⚫' }},
  'magnesium-oxygen': { success: true, explosive: true, result: { name: 'Brilliant White Flash!', description: '2Mg + O₂ → 2MgO Burns with intense white light - used in fireworks and flares!', emoji: '✨💥' }},
  'aluminum-oxygen': { success: true, result: { name: 'Aluminum Oxide', description: '4Al + 3O₂ → 2Al₂O₃ Creates sapphire/ruby crystal structure!', emoji: '💎' }},
  'calcium-oxygen': { success: true, result: { name: 'Quickite', description: '2Ca + O₂ → 2CaO Used to make cement and lime!', emoji: '🏗️' }},
  'copper-sulfur': { success: true, result: { name: 'Copper Sulfide', description: 'Cu + S → CuS Black mineral chalcocite forms!', emoji: '⚫' }},
  'zinc-sulfur': { success: true, explosive: true, result: { name: 'Zinc Sulfide Flash!', description: 'Zn + S → ZnS Bright flash reaction - used in glow-in-dark materials!', emoji: '✨💚' }},
  'nitrogen-hydrogen': { success: true, result: { name: 'Ammonia', description: 'N₂ + 3H₂ → 2NH₃ Haber process - revolutionized fertilizer production!', emoji: '🧪' }},
  'nitrogen-oxygen': { success: true, result: { name: 'Nitric Oxide', description: 'N₂ + O₂ → 2NO Forms in lightning and car engines!', emoji: '⚡' }},
  'sulfur-oxygen': { success: true, result: { name: 'Sulfur Dioxide', description: 'S + O₂ → SO₂ Pungent gas from burning sulfur - volcanic gas!', emoji: '🌋' }},
  'phosphorus-oxygen': { success: true, explosive: true, result: { name: 'White Phosphorus Fire!', description: 'P₄ + 5O₂ → P₄O₁₀ White phosphorus burns spontaneously in air!', emoji: '🔥💀' }},
  'potassium-chlorine': { success: true, result: { name: 'Potassium Chloride', description: '2K + Cl₂ → 2KCl Salt substitute - burns with purple flame!', emoji: '💜🧂' }},
  'silver-sulfur': { success: true, result: { name: 'Silver Tarnish', description: '2Ag + S → Ag₂S Why your silver jewelry turns black!', emoji: '⚫' }},
  'copper-oxygen': { success: true, result: { name: 'Copper Oxide', description: '2Cu + O₂ → 2CuO Black oxide forms - why copper turns dark!', emoji: '⚫🟤' }},
  'hydrogen-nitrogen': { success: true, result: { name: 'Ammonia', description: 'N₂ + 3H₂ → 2NH₃ Essential for fertilizers!', emoji: '🌾' }},
  'hydrogen-chlorine': { success: true, explosive: true, result: { name: 'Hydrogen Chloride', description: 'H₂ + Cl₂ → 2HCl EXPLOSIVE in light! Creates hydrochloric acid.', emoji: '💥🧪' }},
  'hydrogen-sulfur': { success: true, result: { name: 'Hydrogen Sulfide', description: 'H₂ + S → H₂S Rotten egg smell - toxic!', emoji: '🥚☠️' }},
  'tin-chlorine': { success: true, result: { name: 'Tin Chloride', description: 'Sn + 2Cl₂ → SnCl₄ Fuming liquid forms!', emoji: '💨' }},
  'titanium-nitrogen': { success: true, result: { name: 'Titanium Nitride', description: '2Ti + N₂ → 2TiN Golden coating used on tools!', emoji: '🪙' }},
  'tungsten-carbon': { success: true, result: { name: 'Tungsten Carbide', description: 'W + C → WC Extremely hard material for cutting tools!', emoji: '⚙️' }},

  // ==================== COMPOUND + COMPOUND REACTIONS ====================
  'acetic-acid-sodium-bicarbonate': { success: true, explosive: true, result: { name: 'Volcano Eruption!', description: 'CH₃COOH + NaHCO₃ → NaCH₃COO + H₂O + CO₂↑ Classic baking soda volcano!', emoji: '🌋💨' }},
  'ammonia-hydrochloric-acid': { success: true, result: { name: 'White Smoke', description: 'NH₃ + HCl → NH₄Cl Dense white clouds of ammonium chloride!', emoji: '☁️💨' }},
  'calcium-carbonate-hydrochloric-acid': { success: true, result: { name: 'Fizzing Bubbles', description: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ Limestone dissolves!', emoji: '🫧' }},
  'sodium-bicarbonate-citric-acid': { success: true, result: { name: 'Fizzy Reaction', description: 'Bath bomb chemistry! CO₂ bubbles released.', emoji: '🫧🛁' }},
  'hydrogen-peroxide-potassium-iodide': { success: true, explosive: true, result: { name: 'Elephant Toothpaste!', description: '2H₂O₂ → 2H₂O + O₂↑ Rapid decomposition creates foam explosion!', emoji: '🐘🦷' }},
  'hydrogen-peroxide-manganese-dioxide': { success: true, result: { name: 'Oxygen Evolution', description: '2H₂O₂ → 2H₂O + O₂↑ Catalytic decomposition releases oxygen!', emoji: '💨' }},
  'sulfuric-acid-sugar': { success: true, explosive: true, result: { name: 'Carbon Snake!', description: 'H₂SO₄ + C₁₂H₂₂O₁₁ → 12C + 11H₂O + heat Dramatic black carbon tower!', emoji: '🐍⚫' }},
  'sodium-hydroxide-hydrochloric-acid': { success: true, result: { name: 'Neutralization', description: 'NaOH + HCl → NaCl + H₂O Acid-base reaction produces salt and water!', emoji: '⚖️' }},
  'copper-sulfate-iron': { success: true, result: { name: 'Copper Displacement', description: 'CuSO₄ + Fe → FeSO₄ + Cu Iron displaces copper - electroplating!', emoji: '🔄' }},
  'silver-nitrate-sodium-chloride': { success: true, result: { name: 'Silver Chloride Precipitate', description: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃ White precipitate forms instantly!', emoji: '⚪' }},
  'lead-nitrate-potassium-iodide': { success: true, result: { name: 'Golden Rain!', description: 'Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃ Beautiful yellow precipitate!', emoji: '💛🌧️' }},
  'ammonia-copper-sulfate': { success: true, result: { name: 'Deep Blue Solution', description: '[Cu(NH₃)₄]²⁺ Complex ion formation - intense blue color!', emoji: '💙' }},
  'iron-copper-sulfate': { success: true, result: { name: 'Copper Plating', description: 'Fe + CuSO₄ → FeSO₄ + Cu Copper deposits on iron nail!', emoji: '🔩' }},
  'zinc-hydrochloric-acid': { success: true, explosive: true, result: { name: 'Hydrogen Gas', description: 'Zn + 2HCl → ZnCl₂ + H₂↑ Hydrogen bubbles - flammable!', emoji: '🫧⚡' }},
  'magnesium-hydrochloric-acid': { success: true, explosive: true, result: { name: 'Vigorous Hydrogen Evolution', description: 'Mg + 2HCl → MgCl₂ + H₂↑ Much faster than zinc!', emoji: '💥🫧' }},
  'methane-oxygen': { success: true, explosive: true, result: { name: 'Natural Gas Combustion', description: 'CH₄ + 2O₂ → CO₂ + 2H₂O + heat Burns with blue flame!', emoji: '🔥💙' }},
  'ethanol-oxygen': { success: true, result: { name: 'Alcohol Combustion', description: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O Clean burning fuel!', emoji: '🔥' }},
  'glucose-oxygen': { success: true, result: { name: 'Cellular Respiration', description: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP How we get energy from food!', emoji: '🍬⚡' }},
  'water-sodium': { success: true, explosive: true, result: { name: 'Violent Reaction!', description: 'Same as sodium-water - EXPLOSIVE!', emoji: '💥🔥' }},

  // ==================== CHEMISTRY + PHYSICS ====================
  'hydrogen-electricity': { success: true, explosive: true, result: { name: 'Hydrogen Plasma', description: 'Electric discharge ionizes hydrogen creating glowing plasma!', emoji: '⚡💥' }},
  'water-heat': { success: true, result: { name: 'Steam Formation', description: 'H₂O(l) → H₂O(g) Phase transition at 100°C!', emoji: '♨️' }},
  'water-electricity': { success: true, result: { name: 'Electrolysis', description: '2H₂O → 2H₂ + O₂ Splitting water with electricity!', emoji: '⚡💧' }},
  'salt-water': { success: true, result: { name: 'Saltwater Electrolyte', description: 'Conductive solution - essential for batteries and life!', emoji: '🌊🧂' }},
  'carbon-pressure': { success: true, result: { name: 'Diamond Formation', description: 'Extreme pressure transforms carbon into diamond crystals!', emoji: '💎' }},
  'uranium-neutron': { success: true, explosive: true, result: { name: 'Nuclear Fission', description: '²³⁵U + n → fission products + 3n + MASSIVE ENERGY', emoji: '☢️💥' }},
  'copper-electricity': { success: true, result: { name: 'Electric Current Flow', description: 'Copper is the best practical conductor - used in all wiring!', emoji: '⚡🔌' }},
  'iron-magnetism': { success: true, result: { name: 'Ferromagnetic Material', description: 'Iron becomes magnetized - basis of electromagnets!', emoji: '🧲' }},
  'ice-salt': { success: true, result: { name: 'Freezing Point Depression', description: 'Salt lowers ice temperature below 0°C - makes ice cream!', emoji: '🧊🍦' }},
  'nitrogen-temperature': { success: true, result: { name: 'Liquid Nitrogen', description: 'At -196°C, nitrogen becomes liquid - used in cryogenics!', emoji: '🧊💨' }},
  'helium-temperature': { success: true, result: { name: 'Superfluid Helium', description: 'At 2.17K, helium becomes a quantum superfluid!', emoji: '💧✨' }},
  'mercury-temperature': { success: true, result: { name: 'Superconductor', description: 'Mercury was first discovered superconductor at 4.2K!', emoji: '⚡❄️' }},
  'silicon-electricity': { success: true, result: { name: 'Semiconductor', description: 'Silicon conducts when excited - basis of all computers!', emoji: '💻' }},
  'neon-electricity': { success: true, result: { name: 'Neon Light', description: 'Electric discharge makes neon glow orange-red!', emoji: '💡🟠' }},
  'argon-electricity': { success: true, result: { name: 'Blue-Violet Glow', description: 'Argon glows blue-violet when ionized!', emoji: '💡💜' }},
  'xenon-electricity': { success: true, result: { name: 'Bright White Flash', description: 'Xenon flash lamps - used in photography!', emoji: '📸✨' }},
  'glass-light': { success: true, result: { name: 'Refraction', description: 'Light bends through glass - basis of lenses!', emoji: '🔍' }},
  'prism-light': { success: true, result: { name: 'Rainbow Spectrum', description: 'White light separates into colors!', emoji: '🌈' }},

  // ==================== CHEMISTRY + BIOLOGY ====================
  'oxygen-mitochondria': { success: true, result: { name: 'Cellular Respiration', description: 'Mitochondria use O₂ to produce ATP energy - powerhouse of the cell!', emoji: '⚡🔋' }},
  'carbon-dioxide-chloroplast': { success: true, result: { name: 'Photosynthesis', description: '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂', emoji: '🌱☀️' }},
  'nitrogen-bacteria': { success: true, result: { name: 'Nitrogen Fixation', description: 'Bacteria convert N₂ into usable ammonia for plants!', emoji: '🌱🦠' }},
  'water-cell': { success: true, result: { name: 'Cell Hydration', description: 'Water is essential - cells are 70% water!', emoji: '💧🔬' }},
  'water-dna': { success: true, result: { name: 'DNA Hydration Shell', description: 'Water molecules stabilize DNA double helix structure!', emoji: '💧🧬' }},
  'enzyme-substrate': { success: true, result: { name: 'Enzymatic Catalysis', description: 'Lock and key mechanism speeds up reactions!', emoji: '🔐⚡' }},
  'oxygen-hemoglobin': { success: true, result: { name: 'Oxygen Transport', description: 'Hemoglobin carries O₂ through bloodstream - why blood is red!', emoji: '🩸❤️' }},
  'glucose-enzyme': { success: true, result: { name: 'Glycolysis', description: 'Enzymes break down glucose for energy!', emoji: '🍬➡️⚡' }},
  'atp-muscle': { success: true, result: { name: 'Muscle Contraction', description: 'ATP powers actin-myosin sliding for movement!', emoji: '💪⚡' }},
  'calcium-muscle': { success: true, result: { name: 'Muscle Activation', description: 'Ca²⁺ triggers muscle contraction!', emoji: '💪🔔' }},
  'sodium-neuron': { success: true, result: { name: 'Action Potential', description: 'Na⁺ influx creates nerve impulse!', emoji: '⚡🧠' }},
  'potassium-neuron': { success: true, result: { name: 'Repolarization', description: 'K⁺ efflux resets the neuron!', emoji: '🔄🧠' }},
  'iron-hemoglobin': { success: true, result: { name: 'Oxygen Binding', description: 'Fe²⁺ in heme binds oxygen molecules!', emoji: '🔗🩸' }},
  'carbon-dioxide-blood': { success: true, result: { name: 'Bicarbonate Buffer', description: 'CO₂ + H₂O ↔ H₂CO₃ ↔ HCO₃⁻ + H⁺ Maintains blood pH!', emoji: '⚖️🩸' }},
  'caffeine-adenosine': { success: true, result: { name: 'Blocked Sleepiness', description: 'Caffeine blocks adenosine receptors - keeps you awake!', emoji: '☕😃' }},
  'ethanol-brain': { success: true, result: { name: 'GABA Enhancement', description: 'Alcohol enhances GABA inhibition - sedation effect!', emoji: '🍷😴' }},
  'penicillin-bacteria': { success: true, result: { name: 'Cell Wall Destruction', description: 'Penicillin prevents bacterial cell wall synthesis - kills bacteria!', emoji: '💊☠️🦠' }},
  'insulin-glucose': { success: true, result: { name: 'Sugar Uptake', description: 'Insulin signals cells to absorb glucose from blood!', emoji: '💉🍬' }},

  // ==================== PHYSICS + PHYSICS ====================
  'electricity-magnetism': { success: true, result: { name: 'Electromagnetic Wave', description: 'Changing E and B fields create light and radio waves!', emoji: '📡🌊' }},
  'force-mass': { success: true, result: { name: 'Acceleration', description: 'F = ma - Newton\'s Second Law!', emoji: '🚀' }},
  'light-mirror': { success: true, result: { name: 'Reflection', description: 'Angle of incidence = angle of reflection!', emoji: '🪞✨' }},
  'light-lens': { success: true, result: { name: 'Refraction & Focus', description: 'Lens bends light to form images!', emoji: '🔍' }},
  'heat-cold': { success: true, explosive: true, result: { name: 'Thermal Shock', description: 'Rapid temperature change causes materials to crack!', emoji: '💥❄️🔥' }},
  'kinetic-potential': { success: true, result: { name: 'Energy Conservation', description: 'KE + PE = constant (without friction)!', emoji: '🎢' }},
  'velocity-time': { success: true, result: { name: 'Displacement', description: 's = vt for constant velocity!', emoji: '📏' }},
  'frequency-wavelength': { success: true, result: { name: 'Wave Equation', description: 'v = fλ - fundamental wave relationship!', emoji: '🌊' }},
  'voltage-current': { success: true, result: { name: 'Ohm\'s Law', description: 'V = IR - foundation of electronics!', emoji: '⚡' }},
  'mass-energy': { success: true, explosive: true, result: { name: 'E = mc²', description: 'Einstein\'s famous equation - mass-energy equivalence!', emoji: '💥☢️' }},
  'gravity-mass': { success: true, result: { name: 'Gravitational Force', description: 'F = Gm₁m₂/r² - Newton\'s law of gravitation!', emoji: '🌍🌙' }},
  'momentum-velocity': { success: true, result: { name: 'Momentum', description: 'p = mv - conserved in collisions!', emoji: '🎱' }},
  'pressure-volume': { success: true, result: { name: 'Boyle\'s Law', description: 'PV = constant at fixed temperature!', emoji: '🎈' }},
  'temperature-volume': { success: true, result: { name: 'Charles\'s Law', description: 'V/T = constant at fixed pressure!', emoji: '🌡️🎈' }},

  // ==================== PHYSICS + BIOLOGY ====================
  'electricity-neuron': { success: true, result: { name: 'Neural Signal', description: 'Neurons use electrical impulses to communicate!', emoji: '🧠⚡' }},
  'light-chloroplast': { success: true, result: { name: 'Photosynthesis Activation', description: 'Light energy captured by chlorophyll!', emoji: '🌞🌱' }},
  'light-retina': { success: true, result: { name: 'Vision', description: 'Photoreceptors convert light to neural signals!', emoji: '👁️✨' }},
  'pressure-cell': { success: true, explosive: true, result: { name: 'Cell Lysis', description: 'Osmotic pressure can rupture cells!', emoji: '💥🔬' }},
  'heat-enzyme': { success: true, result: { name: 'Enzyme Activity', description: 'Temperature affects enzyme efficiency - optimal around 37°C!', emoji: '🌡️🧬' }},
  'sound-ear': { success: true, result: { name: 'Hearing', description: 'Sound waves vibrate hair cells in cochlea!', emoji: '👂🎵' }},
  'gravity-bone': { success: true, result: { name: 'Bone Density', description: 'Weight-bearing exercise strengthens bones!', emoji: '🦴💪' }},
  'radiation-dna': { success: true, explosive: true, result: { name: 'Mutation', description: 'Ionizing radiation can damage DNA causing mutations!', emoji: '☢️🧬' }},
  'uv-light-skin': { success: true, result: { name: 'Vitamin D Production', description: 'UV light triggers vitamin D synthesis in skin!', emoji: '☀️🧴' }},
  'magnetism-brain': { success: true, result: { name: 'MRI Imaging', description: 'Magnetic resonance reveals brain structure!', emoji: '🧲🧠' }},

  // ==================== BIOLOGY + BIOLOGY ====================
  'bacteria-virus': { success: true, explosive: true, result: { name: 'Bacteriophage Infection', description: 'Viruses hijack bacterial cells to replicate!', emoji: '🦠💀' }},
  'dna-rna': { success: true, result: { name: 'Transcription', description: 'DNA → mRNA - first step of gene expression!', emoji: '🧬📝' }},
  'rna-ribosome': { success: true, result: { name: 'Translation', description: 'mRNA → Protein at the ribosome!', emoji: '📝🔧' }},
  'cell-cell': { success: true, result: { name: 'Tissue Formation', description: 'Similar cells organize into functional tissue!', emoji: '🧫🧬' }},
  'dna-enzyme': { success: true, result: { name: 'DNA Replication', description: 'DNA polymerase copies genetic material!', emoji: '🧬📋' }},
  'sperm-egg': { success: true, result: { name: 'Fertilization', description: 'Gametes fuse to form zygote - new life begins!', emoji: '🥚✨' }},
  'mitochondria-chloroplast': { success: true, result: { name: 'Endosymbiosis Evidence', description: 'Both have own DNA - were once free bacteria!', emoji: '🦠🔬' }},
  'antibody-antigen': { success: true, result: { name: 'Immune Response', description: 'Y-shaped antibodies bind to pathogens!', emoji: '🛡️🦠' }},
  'white-blood-cell-bacteria': { success: true, result: { name: 'Phagocytosis', description: 'Immune cells engulf and destroy bacteria!', emoji: '⚪👊🦠' }},
  'neuron-neuron': { success: true, result: { name: 'Synapse Formation', description: 'Neural networks form through synaptic connections!', emoji: '🧠🔗' }},
  'stem-cell-signal': { success: true, result: { name: 'Differentiation', description: 'Stem cells become specialized cell types!', emoji: '🔬➡️❤️' }},
  'hormone-receptor': { success: true, result: { name: 'Signal Transduction', description: 'Chemical messenger triggers cellular response!', emoji: '📬🔔' }},
  'predator-prey': { success: true, result: { name: 'Food Chain', description: 'Energy flows through ecosystem!', emoji: '🦁🦌' }},
  'plant-pollinator': { success: true, result: { name: 'Mutualism', description: 'Both species benefit - flowers get pollinated, insects get nectar!', emoji: '🌸🐝' }},
  'fungus-plant': { success: true, result: { name: 'Mycorrhizae', description: 'Fungal networks help plants absorb nutrients!', emoji: '🍄🌳' }},

  // ==================== SPECIAL COMBINATIONS ====================
  'mentos-diet-coke': { success: true, explosive: true, result: { name: 'Geyser Eruption!', description: 'Nucleation sites cause rapid CO₂ release - fountain of foam!', emoji: '🌋🥤' }},
  'baking-soda-vinegar': { success: true, result: { name: 'Classic Volcano', description: 'NaHCO₃ + CH₃COOH → CO₂ bubbles - every kid\'s first experiment!', emoji: '🌋🧪' }},
  'milk-food-coloring': { success: true, result: { name: 'Color Explosion', description: 'Add soap and watch colors dance on milk surface!', emoji: '🌈🥛' }},
  'cornstarch-water': { success: true, result: { name: 'Oobleck', description: 'Non-Newtonian fluid - solid when hit, liquid when poured!', emoji: '🧪💧' }},
  'lemon-baking-soda': { success: true, result: { name: 'Fizzy Reaction', description: 'Citric acid + sodium bicarbonate = carbon dioxide bubbles!', emoji: '🍋🫧' }},
  'oil-water': { success: true, result: { name: 'Density Layers', description: 'Immiscible liquids - oil floats on water!', emoji: '💧🛢️' }},
  'dry-ice-water': { success: true, result: { name: 'Fog Effect', description: 'Sublimating CO₂ creates dramatic fog!', emoji: '🌫️' }},
  'gummy-bear-potassium-chlorate': { success: true, explosive: true, result: { name: 'Screaming Gummy Bear!', description: 'Sugar oxidizes violently - don\'t try at home!', emoji: '🐻🔥💥' }},
  'thermite-reaction': { success: true, explosive: true, result: { name: 'Thermite', description: 'Fe₂O₃ + 2Al → 2Fe + Al₂O₃ Reaches 2500°C - melts through steel!', emoji: '🔥💀' }},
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

export function getAllCombinationNames(): string[] {
  return Object.keys(combinations);
}

export function getSuccessfulCombinations(): string[] {
  return Object.entries(combinations)
    .filter(([_, result]) => result.success)
    .map(([key, _]) => key);
}

export function getExplosiveCombinations(): string[] {
  return Object.entries(combinations)
    .filter(([_, result]) => result.explosive)
    .map(([key, _]) => key);
}
