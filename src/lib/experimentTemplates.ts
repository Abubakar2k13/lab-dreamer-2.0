import { ExperimentCategory } from '@/types/experiment';
import { ExperimentValidation } from '@/types/validation';

export interface ExperimentTemplate {
  id: string;
  title: string;
  category: ExperimentCategory;
  description: string;
  materials: string[];
  steps: string[];
  expectedResults: string;
  safetyNotes: string;
  formulas?: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  ageRange: string;
  learningObjectives: string[];
  preValidation: ExperimentValidation;
  isSaved?: boolean;
  isShared?: boolean;
  shareToken?: string;
}

export const experimentTemplates: Record<ExperimentCategory, ExperimentTemplate[]> = {
  chemistry: [
    {
      id: 'chem-baking-soda-volcano',
      title: 'Baking Soda Volcano Eruption',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '20 minutes',
      ageRange: '6-12 years',
      learningObjectives: [
        'Understand acid-base reactions',
        'Observe gas production',
        'Learn about chemical reactions'
      ],
      description: 'Create a classic volcanic eruption using baking soda and vinegar to demonstrate acid-base reactions.',
      materials: [
        'Baking soda (2 tablespoons)',
        'Vinegar (1/2 cup)',
        'Dish soap (few drops)',
        'Food coloring',
        'Container or bottle',
        'Tray to catch overflow'
      ],
      steps: [
        'Place container on tray to catch overflow.',
        'Add 2 tablespoons of baking soda to container.',
        'Add few drops of dish soap and food coloring.',
        'Pour vinegar into container.',
        'Observe the eruption as CO₂ gas is produced.',
        'Discuss what happened chemically.'
      ],
      expectedResults: 'Vigorous fizzing and foaming as CO₂ gas is released. The soap helps create dramatic foam. The reaction produces sodium acetate, water, and carbon dioxide.',
      safetyNotes: 'Perform in well-ventilated area. Keep away from eyes. Clean spills promptly.',
      formulas: ['NaHCO₃ + CH₃COOH → NaCH₃COO + H₂O + CO₂'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Dramatic fizzing reaction producing carbon dioxide gas, creating volcanic eruption effect.',
        comparedToExpected: 'Results match expectations perfectly.',
        stepByStepPredictions: [
          'Vinegar (acid) contacts baking soda (base)',
          'Acid-base neutralization occurs',
          'CO₂ gas is produced rapidly',
          'Soap creates foam from the gas',
          'Foam overflows like lava'
        ],
        corrections: [],
        safetyWarnings: ['Keep away from eyes'],
        improvements: ['Add more soap for bigger eruption', 'Try warm vinegar for faster reaction'],
        materialAnalysis: 'Common household items, completely safe.',
        formulaValidation: 'Equation correctly shows acid-base neutralization producing CO₂.'
      }
    },
    {
      id: 'chem-invisible-ink',
      title: 'Invisible Ink with Lemon Juice',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '25 minutes',
      ageRange: '8-14 years',
      learningObjectives: [
        'Learn about oxidation reactions',
        'Understand heat-activated chemical changes',
        'Explore organic chemistry basics'
      ],
      description: 'Create secret messages using lemon juice that only appear when heated.',
      materials: [
        'Lemon juice (fresh or bottled)',
        'White paper',
        'Cotton swab or brush',
        'Heat source (lamp or iron)',
        'Small bowl'
      ],
      steps: [
        'Pour lemon juice into small bowl.',
        'Dip cotton swab into lemon juice.',
        'Write message on white paper.',
        'Let the paper dry completely (invisible).',
        'Apply heat carefully using lamp or iron.',
        'Watch message appear in brown color.'
      ],
      expectedResults: 'Message remains invisible until heated. Heat causes oxidation of citric acid, turning it brown and revealing the message.',
      safetyNotes: 'Adult supervision required with heat source. Do not overheat paper.',
      formulas: ['C₆H₈O₇ + O₂ + heat → oxidized products (brown)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 90,
        actualOutcome: 'Heat oxidizes citric acid in lemon juice, creating brown compounds that reveal the message.',
        comparedToExpected: 'Works as expected when proper heat is applied.',
        stepByStepPredictions: [
          'Lemon juice contains citric acid',
          'Writing dries clear on paper',
          'Heat causes oxidation of organic acids',
          'Oxidized compounds are brown/black',
          'Message becomes visible'
        ],
        corrections: [],
        safetyWarnings: ['Use heat carefully', 'Do not leave paper unattended near heat'],
        improvements: ['Try milk or onion juice as alternatives'],
        materialAnalysis: 'Safe household materials.',
        formulaValidation: 'Oxidation reaction is simplified but accurate in principle.'
      }
    },
    {
      id: 'chem-crystal-growing',
      title: 'Growing Sugar Crystals',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '7-14 days',
      ageRange: '8-16 years',
      learningObjectives: [
        'Understand supersaturation',
        'Learn about crystal formation',
        'Practice patience in science'
      ],
      description: 'Grow beautiful sugar crystals by creating a supersaturated solution.',
      materials: [
        'Sugar (3 cups)',
        'Water (1 cup)',
        'Glass jar',
        'Wooden stick or string',
        'Food coloring (optional)',
        'Pencil'
      ],
      steps: [
        'Heat water to boiling.',
        'Slowly add sugar, stirring until dissolved (supersaturated).',
        'Add food coloring if desired.',
        'Pour into glass jar and let cool slightly.',
        'Suspend stick/string from pencil into solution.',
        'Place in undisturbed location.',
        'Check daily for crystal growth over 1-2 weeks.'
      ],
      expectedResults: 'Large sugar crystals form on the stick as water evaporates and solution becomes more concentrated, forcing sugar out of solution.',
      safetyNotes: 'Adult supervision with hot water. Handle carefully.',
      formulas: ['Saturation point increases with temperature', 'Crystal growth: nucleation → growth'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Crystals grow slowly as supersaturated solution deposits sugar on nucleation sites.',
        comparedToExpected: 'Results depend on patience and stable conditions.',
        stepByStepPredictions: [
          'Hot water dissolves more sugar than cold',
          'Cooling creates supersaturated solution',
          'Sugar deposits on string/stick (nucleation sites)',
          'Crystals grow larger over time',
          'Evaporation accelerates growth'
        ],
        corrections: [],
        safetyWarnings: ['Careful with boiling water'],
        improvements: ['Try different colors', 'Compare salt vs sugar crystals'],
        materialAnalysis: 'Common kitchen ingredients.',
        formulaValidation: 'Crystallization principles correctly described.'
      }
    },
    {
      id: 'chem-density-tower',
      title: 'Liquid Density Tower',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '8-14 years',
      learningObjectives: [
        'Understand density differences',
        'Learn about liquid layering',
        'Observe immiscible liquids'
      ],
      description: 'Create a colorful tower of liquids that stack based on their different densities.',
      materials: [
        'Honey',
        'Corn syrup',
        'Dish soap',
        'Water (colored)',
        'Vegetable oil',
        'Rubbing alcohol (colored)',
        'Tall clear container'
      ],
      steps: [
        'Pour honey slowly into container.',
        'Tilt container and add corn syrup down the side.',
        'Add dish soap the same way.',
        'Add colored water carefully.',
        'Pour vegetable oil down the side.',
        'Finally add colored rubbing alcohol.',
        'Observe the distinct layers.'
      ],
      expectedResults: 'Each liquid forms a distinct layer based on density. Denser liquids sink, less dense float. Immiscible liquids maintain separation.',
      safetyNotes: 'Do not drink any liquids. Rubbing alcohol is flammable - keep away from flames.',
      formulas: ['Density = mass/volume', 'Buoyancy: less dense floats on more dense'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Clear visible layers form based on density differences.',
        comparedToExpected: 'Works beautifully when liquids added slowly.',
        stepByStepPredictions: [
          'Honey sinks to bottom (densest)',
          'Each liquid floats on denser liquid below',
          'Immiscible liquids maintain distinct boundaries',
          'Oil and water naturally separate',
          'Final tower shows density gradient'
        ],
        corrections: [],
        safetyWarnings: ['Keep rubbing alcohol away from heat/flames'],
        improvements: ['Drop small objects to see where they float'],
        materialAnalysis: 'Household items with varying densities.',
        formulaValidation: 'Density formula and buoyancy principles correctly applied.'
      }
    },
    {
      id: 'chem-slime-polymer',
      title: 'Making Polymer Slime',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '20 minutes',
      ageRange: '8-14 years',
      learningObjectives: [
        'Learn about polymers',
        'Understand cross-linking',
        'Observe non-Newtonian fluids'
      ],
      description: 'Create stretchy slime by cross-linking PVA glue with borax to form a polymer network.',
      materials: [
        'White PVA glue (4 oz)',
        'Borax powder (1 tsp)',
        'Water (1 cup)',
        'Food coloring',
        'Two bowls',
        'Mixing spoon'
      ],
      steps: [
        'In bowl 1, mix 1 tsp borax with 1 cup warm water until dissolved.',
        'In bowl 2, pour 4 oz of glue.',
        'Add food coloring to glue and mix.',
        'Slowly add borax solution to glue while stirring.',
        'Keep mixing as slime forms.',
        'Knead with hands until smooth.',
        'Test slime properties - stretch, bounce, flow.'
      ],
      expectedResults: 'Slime forms as borax cross-links the PVA polymer chains. Result is stretchy, bouncy, and exhibits non-Newtonian behavior.',
      safetyNotes: 'Do not eat slime. Wash hands after playing. Borax can irritate eyes.',
      formulas: ['PVA + Borate ions → Cross-linked polymer network'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 93,
        actualOutcome: 'Successful polymer cross-linking creates classic slime texture.',
        comparedToExpected: 'Results match expectations when ratios are correct.',
        stepByStepPredictions: [
          'PVA glue contains long polymer chains',
          'Borax provides borate ions',
          'Borate ions form bridges between polymer chains',
          'Cross-linking creates gel network',
          'Result is non-Newtonian fluid'
        ],
        corrections: [],
        safetyWarnings: ['Keep away from eyes', 'Do not ingest'],
        improvements: ['Add glitter', 'Try different glue-to-borax ratios'],
        materialAnalysis: 'Common craft supplies.',
        formulaValidation: 'Cross-linking mechanism correctly described.'
      }
    },
    {
      id: 'chem-acid-base-1',
      title: 'Acid-Base Indicator with Red Cabbage',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand pH scale and acid-base reactions',
        'Create and use natural pH indicators',
        'Classify substances as acids or bases'
      ],
      description: 'Create a natural pH indicator from red cabbage to test common household substances and learn about acids and bases.',
      materials: [
        'Red cabbage (1/4 head)',
        'Water (2 cups)',
        'Strainer',
        'Clear containers (6-8)',
        'Test substances (lemon juice, vinegar, baking soda, soap, milk)',
        'Spoon for mixing'
      ],
      steps: [
        'Chop the red cabbage into small pieces and place in a pot with 2 cups of water.',
        'Boil the cabbage for 10 minutes until the water turns dark purple.',
        'Strain the liquid into a clear container - this is your pH indicator.',
        'Pour small amounts of indicator into separate clear containers.',
        'Add a small amount of each test substance to different containers.',
        'Observe and record the color changes: pink/red indicates acid, blue/green indicates base.',
        'Create a pH chart organizing substances from most acidic to most basic.'
      ],
      expectedResults: 'Acidic substances (lemon juice, vinegar) will turn the indicator pink or red. Basic substances (baking soda, soap) will turn it blue or green. Neutral substances will remain purple.',
      safetyNotes: 'Adult supervision required when using stove. Do not taste any substances. Wash hands after handling chemicals.',
      formulas: ['pH = -log[H+]', 'Neutralization: Acid + Base → Salt + Water'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Natural anthocyanin pigments in red cabbage change color based on pH, providing clear visual indication of acidity/alkalinity.',
        comparedToExpected: 'Results closely match expectations with distinct color changes across pH range.',
        stepByStepPredictions: [
          'Boiling extracts anthocyanin pigments from cabbage cells',
          'Purple indicator contains pH-sensitive anthocyanins',
          'Acidic substances donate H+ ions, causing red/pink color',
          'Basic substances accept H+ ions, causing blue/green color',
          'Neutral substances maintain purple color'
        ],
        corrections: [],
        safetyWarnings: ['Use heat-resistant containers', 'Adult supervision for boiling'],
        improvements: ['Test a wider range of household items', 'Create a reference color chart'],
        materialAnalysis: 'All materials are common household items. Red cabbage anthocyanins are safe, non-toxic natural indicators.',
        formulaValidation: 'pH formula correctly represents hydrogen ion concentration on logarithmic scale. Neutralization equation accurately shows acid-base reaction products.'
      }
    },
    {
      id: 'chem-electrolysis',
      title: 'Water Electrolysis and Gas Collection',
      category: 'chemistry',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '14-16 years',
      learningObjectives: [
        'Understand decomposition reactions',
        'Observe electrolysis process',
        'Collect and identify gases',
        'Learn about stoichiometry in reactions'
      ],
      description: 'Use electrical energy to decompose water into hydrogen and oxygen gases, demonstrating energy conversion and chemical decomposition.',
      materials: [
        '9V battery',
        'Two pencils (sharpened at both ends)',
        'Two test tubes',
        'Container with water',
        'Baking soda (1 teaspoon)',
        'Electrical wires with alligator clips',
        'Matches or splint for testing gases'
      ],
      steps: [
        'Fill container with water and dissolve baking soda to improve conductivity.',
        'Insert pencils into water as electrodes, keeping erasers above water.',
        'Fill two test tubes with water and invert over each pencil tip.',
        'Connect battery positive terminal to one pencil, negative to the other.',
        'Observe gas bubbles collecting in test tubes - note the different volumes.',
        'After 20-30 minutes, test gases: hydrogen (pops with flame) at negative electrode, oxygen (relights glowing splint) at positive electrode.',
        'Measure and compare gas volumes to verify 2:1 hydrogen to oxygen ratio.'
      ],
      expectedResults: 'Gas bubbles form at both electrodes. Hydrogen gas (2 volumes) collects at negative electrode, oxygen gas (1 volume) at positive electrode. Hydrogen ignites with "pop" sound, oxygen relights glowing splint.',
      safetyNotes: 'Adult supervision required. Perform in well-ventilated area. Be cautious when testing hydrogen (flammable). Do not create large amounts of hydrogen. Wear safety goggles.',
      formulas: ['2H₂O → 2H₂ + O₂', 'At cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻', 'At anode: 2H₂O → O₂ + 4H⁺ + 4e⁻'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Electrolysis successfully decomposes water into hydrogen and oxygen gases in 2:1 volume ratio.',
        comparedToExpected: 'Results match theoretical predictions with visible gas collection and successful gas tests.',
        stepByStepPredictions: [
          'Baking soda increases water conductivity',
          'Current flows through solution between electrodes',
          'Reduction occurs at cathode producing hydrogen gas',
          'Oxidation occurs at anode producing oxygen gas',
          'Gas volumes reflect 2:1 stoichiometric ratio'
        ],
        corrections: [],
        safetyWarnings: ['Test only small amounts of hydrogen', 'Ensure good ventilation', 'Keep flames away from apparatus during collection'],
        improvements: ['Use DC power supply for better control', 'Add salt bridge for clearer separation', 'Measure current to calculate theoretical yield'],
        materialAnalysis: 'All materials are readily available. Pencil graphite serves as inert electrode. Baking soda is safe electrolyte.',
        formulaValidation: 'Overall equation and half-reactions correctly represent electrolysis process. Electron balance and stoichiometry are accurate.'
      }
    },
    {
      id: 'chem-exothermic-endothermic',
      title: 'Exothermic vs Endothermic Reactions',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '25 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand energy changes in reactions',
        'Differentiate exothermic and endothermic',
        'Measure temperature changes'
      ],
      description: 'Compare heat-releasing (exothermic) and heat-absorbing (endothermic) reactions using household materials.',
      materials: [
        'Baking soda',
        'Vinegar',
        'Citric acid',
        'Water',
        'Hand warmers (iron-based)',
        'Instant cold pack',
        'Thermometer',
        'Cups or beakers'
      ],
      steps: [
        'Measure initial room temperature water in each container.',
        'For exothermic: activate hand warmer and record temperature increase over time.',
        'For exothermic: mix vinegar and baking soda, measure temperature.',
        'For endothermic: activate cold pack and record temperature decrease.',
        'For endothermic: dissolve citric acid in water, measure temperature.',
        'Compare and graph temperature changes.',
        'Discuss energy flow in each reaction.'
      ],
      expectedResults: 'Exothermic reactions release heat (temperature increases). Endothermic reactions absorb heat (temperature decreases). Hand warmers can reach 40°C+, cold packs drop below 5°C.',
      safetyNotes: 'Do not overhandle activated hand warmers. Cold packs can cause mild frostbite with prolonged contact.',
      formulas: ['Exothermic: ΔH < 0 (heat released)', 'Endothermic: ΔH > 0 (heat absorbed)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Clear temperature differences demonstrate energy flow in chemical reactions.',
        comparedToExpected: 'Results clearly show heat release vs absorption.',
        stepByStepPredictions: [
          'Chemical bonds break and form during reactions',
          'Breaking bonds requires energy',
          'Forming bonds releases energy',
          'Net energy determines exothermic or endothermic',
          'Temperature change is measurable evidence'
        ],
        corrections: [],
        safetyWarnings: ['Avoid prolonged skin contact with extreme temperatures'],
        improvements: ['Calculate energy released using specific heat capacity'],
        materialAnalysis: 'Common household and pharmacy items.',
        formulaValidation: 'Enthalpy sign conventions correctly explained.'
      }
    },
    {
      id: 'chem-rusting-iron',
      title: 'Iron Rusting and Oxidation',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '5-7 days observation',
      ageRange: '10-16 years',
      learningObjectives: [
        'Understand oxidation reactions',
        'Learn factors affecting corrosion',
        'Practice scientific observation'
      ],
      description: 'Investigate the conditions required for iron to rust by exposing steel wool to different environments.',
      materials: [
        'Steel wool pads (4)',
        'Glass jars (4)',
        'Water',
        'Salt',
        'Vegetable oil',
        'Vinegar',
        'Labels'
      ],
      steps: [
        'Label jars: A) Dry, B) Water only, C) Salt water, D) Oil-covered water.',
        'Place steel wool in each jar according to label.',
        'For jar D, coat steel wool with oil before adding water.',
        'Observe daily for 5-7 days.',
        'Record rust formation in each condition.',
        'Compare results and determine factors affecting rust.'
      ],
      expectedResults: 'Salt water causes fastest rusting. Plain water causes moderate rusting. Dry conditions show minimal rusting. Oil coating prevents rusting by blocking oxygen.',
      safetyNotes: 'Handle steel wool carefully to avoid cuts. Dispose of rusty materials properly.',
      formulas: ['4Fe + 3O₂ + 6H₂O → 4Fe(OH)₃ (rust)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Clear demonstration of oxidation conditions and prevention methods.',
        comparedToExpected: 'Results clearly show oxygen and water requirements for rust.',
        stepByStepPredictions: [
          'Iron requires oxygen and water to rust',
          'Salt accelerates electron transfer (galvanic corrosion)',
          'Oil blocks oxygen access, preventing oxidation',
          'Dry conditions lack water for electrochemical reaction',
          'Rust is hydrated iron oxide'
        ],
        corrections: [],
        safetyWarnings: ['Steel wool can cause cuts'],
        improvements: ['Test other rust prevention methods', 'Measure rust mass'],
        materialAnalysis: 'Common household items.',
        formulaValidation: 'Rust formation equation correctly shows oxidation products.'
      }
    },
    {
      id: 'chem-milk-plastic',
      title: 'Making Plastic from Milk',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '30 minutes + drying time',
      ageRange: '8-14 years',
      learningObjectives: [
        'Learn about polymers in nature',
        'Understand protein denaturation',
        'Create biodegradable plastic'
      ],
      description: 'Create casein plastic from milk, demonstrating how polymers can be derived from natural sources.',
      materials: [
        'Whole milk (1 cup)',
        'White vinegar (4 tablespoons)',
        'Pot for heating',
        'Strainer or cheesecloth',
        'Spoon',
        'Paper towels',
        'Molds (optional)'
      ],
      steps: [
        'Heat milk in pot until hot but not boiling.',
        'Add vinegar slowly while stirring.',
        'Continue stirring as curds form and separate from whey.',
        'Pour through strainer to collect curds.',
        'Press curds with paper towels to remove moisture.',
        'Knead curds while still warm to form moldable mass.',
        'Shape into desired form and let dry for 2 days.',
        'Result: hard, plastic-like material.'
      ],
      expectedResults: 'Acid denatures casein proteins, causing them to clump together. The resulting material can be molded when warm and hardens when dry.',
      safetyNotes: 'Adult supervision with heat. Handle hot milk carefully.',
      formulas: ['Casein (protein) + Acid → Denatured casein polymer'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 92,
        actualOutcome: 'Successful formation of biodegradable casein plastic.',
        comparedToExpected: 'Results produce moldable material that hardens well.',
        stepByStepPredictions: [
          'Milk contains casein protein',
          'Acid causes protein denaturation',
          'Denatured proteins aggregate into curds',
          'Kneading aligns polymer chains',
          'Drying creates hard plastic material'
        ],
        corrections: [],
        safetyWarnings: ['Hot liquids can cause burns'],
        improvements: ['Add food coloring', 'Try different mold shapes'],
        materialAnalysis: 'Kitchen ingredients only.',
        formulaValidation: 'Protein denaturation process correctly described.'
      }
    },
    {
      id: 'chem-chromatography',
      title: 'Paper Chromatography',
      category: 'chemistry',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-16 years',
      learningObjectives: [
        'Understand separation techniques',
        'Learn about solubility differences',
        'Analyze mixtures'
      ],
      description: 'Separate ink colors using paper chromatography to reveal the pigments in black markers.',
      materials: [
        'Filter paper or coffee filters',
        'Black water-soluble markers (various brands)',
        'Cups or jars',
        'Water',
        'Pencils',
        'Tape',
        'Ruler'
      ],
      steps: [
        'Cut filter paper into strips about 2cm wide.',
        'Draw a line with black marker 2cm from bottom of each strip.',
        'Tape strips to pencils and rest across cup openings.',
        'Add water to cups until it just touches bottom of paper (below ink line).',
        'Watch water rise up paper, carrying pigments.',
        'Remove when water is near top.',
        'Compare separation patterns between marker brands.'
      ],
      expectedResults: 'Black ink separates into component colors (blues, purples, reds, yellows) based on different solubilities and molecular sizes. Different brands show different compositions.',
      safetyNotes: 'Use water-soluble markers. Keep paper dry until experiment starts.',
      formulas: ['Rf = distance traveled by pigment / distance traveled by solvent'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Clear separation of pigments showing composite nature of black ink.',
        comparedToExpected: 'Results clearly demonstrate chromatographic separation.',
        stepByStepPredictions: [
          'Water is absorbed by paper through capillary action',
          'Water carries dissolved pigments up the paper',
          'Different pigments have different solubilities',
          'More soluble pigments travel further',
          'Pigments separate into distinct bands'
        ],
        corrections: [],
        safetyWarnings: [],
        improvements: ['Try different solvents (rubbing alcohol)', 'Test food coloring'],
        materialAnalysis: 'Common household and school supplies.',
        formulaValidation: 'Rf value calculation correctly defined.'
      }
    },
    {
      id: 'chem-elephant-toothpaste',
      title: 'Elephant Toothpaste',
      category: 'chemistry',
      difficulty: 'intermediate',
      duration: '20 minutes',
      ageRange: '12-16 years',
      learningObjectives: [
        'Understand catalysis',
        'Observe rapid decomposition',
        'Learn about reaction rates'
      ],
      description: 'Create a dramatic foam eruption by rapidly decomposing hydrogen peroxide with a catalyst.',
      materials: [
        'Hydrogen peroxide 12% (1/2 cup)',
        'Dry yeast packet',
        'Warm water (3 tablespoons)',
        'Dish soap (squirt)',
        'Food coloring',
        'Plastic bottle',
        'Tray to catch foam'
      ],
      steps: [
        'Place bottle on tray to catch overflow.',
        'Pour hydrogen peroxide into bottle.',
        'Add dish soap and food coloring to bottle.',
        'In separate container, mix yeast with warm water.',
        'Pour yeast mixture into bottle.',
        'Stand back and watch the dramatic foam eruption!',
        'Discuss the catalytic action of yeast enzyme (catalase).'
      ],
      expectedResults: 'Rapid foam production as yeast catalase enzyme decomposes hydrogen peroxide into water and oxygen. Foam is warm due to exothermic reaction.',
      safetyNotes: 'Use 12% or higher H₂O₂ with caution. Wear gloves and goggles. Do not touch foam immediately - it is warm.',
      formulas: ['2H₂O₂ → 2H₂O + O₂ (catalyzed by catalase)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 95,
        actualOutcome: 'Dramatic rapid foam production demonstrating catalysis.',
        comparedToExpected: 'Results are visually impressive and clearly show catalytic effect.',
        stepByStepPredictions: [
          'Yeast contains catalase enzyme',
          'Catalase rapidly breaks down H₂O₂',
          'Oxygen gas is released quickly',
          'Dish soap traps oxygen in foam',
          'Exothermic reaction warms the foam'
        ],
        corrections: [],
        safetyWarnings: ['Higher concentration H₂O₂ can burn skin', 'Foam may be hot'],
        improvements: ['Try different catalysts (potassium iodide)'],
        materialAnalysis: 'Hydrogen peroxide available at beauty supply stores.',
        formulaValidation: 'Decomposition equation correctly balanced.'
      }
    },
    {
      id: 'chem-copper-sulfate-crystals',
      title: 'Copper Sulfate Crystal Growing',
      category: 'chemistry',
      difficulty: 'intermediate',
      duration: '1-2 weeks',
      ageRange: '12-18 years',
      learningObjectives: [
        'Grow geometric crystals',
        'Understand ionic compounds',
        'Practice crystallography'
      ],
      description: 'Grow beautiful blue copper sulfate crystals through controlled crystallization.',
      materials: [
        'Copper sulfate powder (100g)',
        'Distilled water (200ml)',
        'Glass beaker or jar',
        'Stirring rod',
        'String or wire',
        'Pencil',
        'Hot plate or stove',
        'Filter paper'
      ],
      steps: [
        'Heat distilled water to near boiling.',
        'Slowly add copper sulfate while stirring until no more dissolves.',
        'Filter the hot solution to remove impurities.',
        'Let solution cool slowly overnight.',
        'Select best seed crystal that forms.',
        'Tie seed crystal to string, suspend in fresh saturated solution.',
        'Check daily, remove and dry crystal to view progress.',
        'Continue growing for 1-2 weeks for large crystals.'
      ],
      expectedResults: 'Deep blue triclinic crystals form with characteristic geometric faces. Slow cooling and undisturbed conditions produce the largest, most perfect crystals.',
      safetyNotes: 'Copper sulfate is toxic - do not ingest. Wash hands thoroughly. Adult supervision required.',
      formulas: ['CuSO₄·5H₂O (copper sulfate pentahydrate)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 96,
        actualOutcome: 'Beautiful geometric blue crystals form with proper technique.',
        comparedToExpected: 'Results produce museum-quality crystals with patience.',
        stepByStepPredictions: [
          'Hot water dissolves more copper sulfate',
          'Cooling creates supersaturated solution',
          'Ions organize into crystal lattice',
          'Crystal grows as more ions deposit',
          'Slow growth produces better crystal faces'
        ],
        corrections: [],
        safetyWarnings: ['Toxic if ingested', 'Keep away from children and pets'],
        improvements: ['Control temperature precisely for perfect crystals'],
        materialAnalysis: 'Copper sulfate available from garden/pool supply stores.',
        formulaValidation: 'Hydrated formula correctly shown.'
      }
    },
    {
      id: 'chem-titration-basics',
      title: 'Acid-Base Titration',
      category: 'chemistry',
      difficulty: 'advanced',
      duration: '45 minutes',
      ageRange: '15-18 years',
      learningObjectives: [
        'Learn quantitative analysis',
        'Calculate unknown concentrations',
        'Use indicators to find endpoints'
      ],
      description: 'Determine the concentration of an acid using a standardized base solution and indicator.',
      materials: [
        'Vinegar (unknown concentration)',
        'Sodium hydroxide solution (0.1M)',
        'Phenolphthalein indicator',
        'Burette or graduated dropper',
        'Conical flask',
        'Pipette or syringe (10ml)',
        'Stand and clamp'
      ],
      steps: [
        'Set up burette with NaOH solution.',
        'Measure 10ml of vinegar into conical flask.',
        'Add 2-3 drops of phenolphthalein indicator.',
        'Slowly add NaOH from burette, swirling constantly.',
        'Stop when solution turns pale pink (endpoint).',
        'Record volume of NaOH used.',
        'Repeat 3 times for accuracy.',
        'Calculate acetic acid concentration using stoichiometry.'
      ],
      expectedResults: 'Pink color appears at equivalence point when all acid is neutralized. Typical vinegar is about 5% acetic acid (0.8-0.9M).',
      safetyNotes: 'NaOH is corrosive - wear goggles and gloves. Handle carefully. Neutralize spills.',
      formulas: ['CH₃COOH + NaOH → CH₃COONa + H₂O', 'C₁V₁ = C₂V₂ (for 1:1 reactions)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 97,
        actualOutcome: 'Accurate determination of acid concentration through stoichiometric calculation.',
        comparedToExpected: 'Results should give 4-6% acetic acid for commercial vinegar.',
        stepByStepPredictions: [
          'Phenolphthalein is colorless in acid',
          'NaOH neutralizes acetic acid',
          'At equivalence, moles acid = moles base',
          'Phenolphthalein turns pink in excess base',
          'Calculation gives acid concentration'
        ],
        corrections: [],
        safetyWarnings: ['NaOH causes chemical burns', 'Wear protective equipment'],
        improvements: ['Use pH meter for more precise endpoint'],
        materialAnalysis: 'Chemicals available from science suppliers.',
        formulaValidation: 'Stoichiometric calculations correctly applied.'
      }
    }
  ],
  physics: [
    {
      id: 'phys-balloon-rocket',
      title: 'Balloon Rocket - Newton\'s Third Law',
      category: 'physics',
      difficulty: 'beginner',
      duration: '20 minutes',
      ageRange: '6-12 years',
      learningObjectives: [
        'Understand action-reaction forces',
        'Learn Newton\'s Third Law',
        'Observe thrust propulsion'
      ],
      description: 'Demonstrate Newton\'s Third Law by creating a balloon-powered rocket on a string.',
      materials: [
        'Balloon',
        'String (5-10 meters)',
        'Drinking straw',
        'Tape',
        'Two chairs or posts'
      ],
      steps: [
        'Tie string between two chairs, keeping it taut.',
        'Thread straw onto string.',
        'Blow up balloon and pinch neck (don\'t tie).',
        'Tape balloon to straw.',
        'Release balloon and watch it rocket along string.',
        'Measure distance traveled.',
        'Repeat with different balloon sizes.'
      ],
      expectedResults: 'Balloon shoots along string as air escapes backward. Demonstrates action (air exits) creates reaction (balloon moves forward).',
      safetyNotes: 'Supervise young children with balloons (choking hazard).',
      formulas: ['F(action) = -F(reaction)', 'Momentum: p = mv'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Clear demonstration of Newton\'s Third Law with visible thrust effect.',
        comparedToExpected: 'Works reliably with proper setup.',
        stepByStepPredictions: [
          'Air pressure inside balloon is high',
          'Released air accelerates backward',
          'Reaction force pushes balloon forward',
          'Balloon travels until air is exhausted',
          'Larger balloons travel further'
        ],
        corrections: [],
        safetyWarnings: ['Balloon pieces can be choking hazard'],
        improvements: ['Race multiple rockets', 'Add fins to balloon'],
        materialAnalysis: 'Simple household items.',
        formulaValidation: 'Newton\'s Third Law correctly applied.'
      }
    },
    {
      id: 'phys-static-electricity',
      title: 'Static Electricity with Balloons',
      category: 'physics',
      difficulty: 'beginner',
      duration: '15 minutes',
      ageRange: '6-12 years',
      learningObjectives: [
        'Understand static charge',
        'Learn about electron transfer',
        'Observe attractive forces'
      ],
      description: 'Explore static electricity by charging balloons and observing their attraction to neutral objects.',
      materials: [
        'Balloon',
        'Wool sweater or hair',
        'Small paper pieces',
        'Empty aluminum can',
        'Wall'
      ],
      steps: [
        'Blow up balloon and tie.',
        'Rub balloon vigorously on wool or hair for 30 seconds.',
        'Hold balloon near small paper pieces.',
        'Observe papers jumping to balloon.',
        'Try sticking balloon to wall.',
        'Place charged balloon near aluminum can and watch it roll.'
      ],
      expectedResults: 'Balloon becomes negatively charged through friction. Attracts neutral objects through induced polarization. Sticks to wall.',
      safetyNotes: 'Works best in low humidity. Safe activity.',
      formulas: ['Coulomb\'s Law: F = kq₁q₂/r²', 'Static charge from triboelectric effect'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Strong static charge attracts light objects and sticks to surfaces.',
        comparedToExpected: 'Works well in dry conditions.',
        stepByStepPredictions: [
          'Friction transfers electrons to balloon',
          'Balloon becomes negatively charged',
          'Charged balloon induces polarization in neutral objects',
          'Opposite charges attract',
          'Light objects are pulled toward balloon'
        ],
        corrections: [],
        safetyWarnings: [],
        improvements: ['Try different materials for charging'],
        materialAnalysis: 'Simple household items.',
        formulaValidation: 'Triboelectric effect and Coulomb\'s Law correctly referenced.'
      }
    },
    {
      id: 'phys-egg-drop',
      title: 'Egg Drop Challenge - Momentum & Impulse',
      category: 'physics',
      difficulty: 'beginner',
      duration: '45 minutes',
      ageRange: '10-16 years',
      learningObjectives: [
        'Understand impulse and momentum',
        'Apply engineering design',
        'Learn about force distribution'
      ],
      description: 'Design a protective container to prevent an egg from breaking when dropped from height.',
      materials: [
        'Raw eggs',
        'Cardboard',
        'Bubble wrap',
        'Straws',
        'Tape',
        'Cotton balls',
        'Rubber bands',
        'Scissors'
      ],
      steps: [
        'Research how padding increases impact time.',
        'Design protective container on paper.',
        'Build container using available materials.',
        'Secure egg inside container.',
        'Drop from 1 meter height.',
        'If egg survives, increase height.',
        'Analyze why design succeeded or failed.'
      ],
      expectedResults: 'Successful designs increase impact time, reducing force on egg. Padding, crumple zones, and air resistance all help.',
      safetyNotes: 'Perform drops outside or over protected surface. Clean up broken eggs promptly.',
      formulas: ['Impulse: J = FΔt = Δp', 'F = Δp/Δt (smaller time = larger force)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Demonstrates relationship between impact time and force.',
        comparedToExpected: 'Results vary by design quality.',
        stepByStepPredictions: [
          'Falling egg has momentum',
          'Impact stops egg\'s momentum',
          'Padding extends impact time',
          'Longer impact time = smaller force',
          'Smaller force = egg survives'
        ],
        corrections: [],
        safetyWarnings: ['Clean up egg spills'],
        improvements: ['Competition between designs', 'Weigh containers for efficiency'],
        materialAnalysis: 'Common recyclable materials.',
        formulaValidation: 'Impulse-momentum theorem correctly applied.'
      }
    },
    {
      id: 'phys-rainbow-light',
      title: 'Making Rainbows - Light Dispersion',
      category: 'physics',
      difficulty: 'beginner',
      duration: '20 minutes',
      ageRange: '8-14 years',
      learningObjectives: [
        'Understand white light composition',
        'Learn about refraction',
        'Observe color spectrum'
      ],
      description: 'Create rainbows using prisms or water to demonstrate light dispersion.',
      materials: [
        'Glass prism (or CD/DVD)',
        'Flashlight or sunlight',
        'White paper',
        'Glass of water',
        'Mirror',
        'Dark room (for best results)'
      ],
      steps: [
        'Shine flashlight through prism onto white paper.',
        'Observe spectrum of colors (rainbow).',
        'Alternatively, place mirror in glass of water at angle.',
        'Shine light on submerged mirror.',
        'Catch reflected light on paper to see rainbow.',
        'Identify colors in order: ROYGBIV.'
      ],
      expectedResults: 'White light separates into spectrum because different wavelengths refract at different angles. Red bends least, violet most.',
      safetyNotes: 'Never look directly at bright light sources.',
      formulas: ['n = c/v (refractive index)', 'Snell\'s Law: n₁sin(θ₁) = n₂sin(θ₂)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 97,
        actualOutcome: 'Beautiful rainbow spectrum visible through dispersion.',
        comparedToExpected: 'Works excellently with good light source.',
        stepByStepPredictions: [
          'White light enters prism',
          'Light slows down in glass',
          'Different wavelengths slow different amounts',
          'This causes different refraction angles',
          'Colors separate into spectrum'
        ],
        corrections: [],
        safetyWarnings: ['Avoid looking at bright lights'],
        improvements: ['Use sunlight for brightest rainbow'],
        materialAnalysis: 'Simple optical materials.',
        formulaValidation: 'Snell\'s Law explains refraction correctly.'
      }
    },
    {
      id: 'phys-pendulum-1',
      title: 'Simple Pendulum and Gravitational Acceleration',
      category: 'physics',
      difficulty: 'intermediate',
      duration: '40 minutes',
      ageRange: '14-18 years',
      learningObjectives: [
        'Measure period of oscillation',
        'Calculate gravitational acceleration',
        'Analyze relationship between length and period'
      ],
      description: 'Investigate the relationship between pendulum length and period of oscillation.',
      materials: [
        'String or thread (1 meter)',
        'Metal washers or small masses (50-100g)',
        'Stopwatch or timer',
        'Meter stick',
        'Protractor',
        'Support stand or doorframe',
        'Graph paper'
      ],
      steps: [
        'Attach mass to string to create pendulum. Start with 50cm length.',
        'Secure pendulum to support ensuring it swings freely.',
        'Pull pendulum to small angle (less than 15°) and release.',
        'Time 10 complete oscillations, then divide by 10 to get period.',
        'Repeat timing 3 times and calculate average period.',
        'Change pendulum length to 40cm, 30cm, 20cm and repeat measurements.',
        'Plot period squared (T²) versus length (L) graph.',
        'Calculate slope and determine g using formula: slope = 4π²/g'
      ],
      expectedResults: 'Period squared is directly proportional to length. Graph shows linear relationship with slope ≈ 4.0 s²/m. Calculated g should be close to 9.8 m/s².',
      safetyNotes: 'Ensure mass is securely attached. Keep clear of swinging pendulum.',
      formulas: ['T = 2π√(L/g)', 'T² = (4π²/g)L', 'g = 4π²L/T²'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Linear T² vs L relationship confirmed. Experimental g values typically 9.5-10.1 m/s².',
        comparedToExpected: 'Results closely match theoretical predictions.',
        stepByStepPredictions: [
          'Longer pendulums have longer periods',
          'Period independent of mass',
          'Period independent of amplitude (small angles)',
          'T² vs L graph is linear through origin',
          'Slope yields gravitational acceleration'
        ],
        corrections: [],
        safetyWarnings: ['Secure mass firmly', 'Use small angles only'],
        improvements: ['Use photogate timer for better precision'],
        materialAnalysis: 'Simple household materials sufficient.',
        formulaValidation: 'Period formula correctly derived.'
      }
    },
    {
      id: 'phys-buoyancy',
      title: 'Archimedes Principle and Buoyancy',
      category: 'physics',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand buoyant force',
        'Learn Archimedes principle',
        'Predict floating and sinking'
      ],
      description: 'Investigate why objects float or sink by exploring buoyancy and displaced water.',
      materials: [
        'Large container with water',
        'Various objects (clay, aluminum foil, coins, cork)',
        'Overflow container',
        'Measuring cup',
        'Scale',
        'Modeling clay'
      ],
      steps: [
        'Set up overflow container to catch displaced water.',
        'Predict which objects will float or sink.',
        'Test each object and record results.',
        'Shape clay into ball - observe it sinks.',
        'Reshape same clay into boat shape - observe it floats.',
        'Measure displaced water volume for floating objects.',
        'Compare weight of object to weight of displaced water.'
      ],
      expectedResults: 'Objects float when they displace water equal to their weight. Shape affects displacement volume. Boat-shaped clay floats because it displaces more water.',
      safetyNotes: 'Wipe up water spills promptly.',
      formulas: ['Buoyant force = weight of displaced fluid', 'F_b = ρ_fluid × V_displaced × g'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Clear demonstration of buoyancy principles.',
        comparedToExpected: 'Results match Archimedes principle.',
        stepByStepPredictions: [
          'Object pushes water aside when submerged',
          'Displaced water creates upward force',
          'If buoyant force > weight, object floats',
          'Shape determines displacement volume',
          'Same mass can float or sink depending on shape'
        ],
        corrections: [],
        safetyWarnings: [],
        improvements: ['Calculate density of floating objects'],
        materialAnalysis: 'Common household items.',
        formulaValidation: 'Archimedes principle correctly stated.'
      }
    },
    {
      id: 'phys-simple-motor',
      title: 'Building a Simple Electric Motor',
      category: 'physics',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '12-16 years',
      learningObjectives: [
        'Understand electromagnetic principles',
        'Learn about motors and generators',
        'Build a working device'
      ],
      description: 'Construct a simple DC motor using wire, magnets, and a battery to demonstrate electromagnetic principles.',
      materials: [
        'Insulated copper wire (about 1 meter)',
        'D battery',
        'Strong magnets (neodymium preferred)',
        'Two safety pins or paper clips',
        'Rubber bands',
        'Sandpaper',
        'Tape'
      ],
      steps: [
        'Wind copper wire into tight coil (10-15 loops, about 3cm diameter).',
        'Leave straight ends extending from coil.',
        'Sand off insulation completely from one end.',
        'Sand off insulation from only one side of the other end.',
        'Attach safety pins to battery terminals using rubber bands.',
        'Rest coil ends in safety pin loops.',
        'Place magnets on battery under the coil.',
        'Give coil a gentle push to start rotation.'
      ],
      expectedResults: 'Coil rotates continuously as magnetic field from magnet interacts with electromagnetic field from current-carrying coil. Half-sanded wire acts as commutator.',
      safetyNotes: 'Battery may get warm with extended use. Handle magnets carefully - they can pinch.',
      formulas: ['F = BIL (force on current-carrying wire)', 'Torque creates rotation'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 93,
        actualOutcome: 'Working motor demonstrates electromagnetic force.',
        comparedToExpected: 'Requires fine-tuning but works reliably.',
        stepByStepPredictions: [
          'Current flows through wire coil',
          'Magnetic field forms around current-carrying wire',
          'Permanent magnet interacts with electromagnet',
          'Force causes coil to rotate',
          'Half-sanded wire reverses current at right time'
        ],
        corrections: [],
        safetyWarnings: ['Battery may heat up', 'Strong magnets can pinch'],
        improvements: ['Try different coil sizes', 'Add more magnets'],
        materialAnalysis: 'Simple electronics supplies.',
        formulaValidation: 'Electromagnetic force equation correct.'
      }
    },
    {
      id: 'phys-sound-waves',
      title: 'Visualizing Sound Waves',
      category: 'physics',
      difficulty: 'beginner',
      duration: '25 minutes',
      ageRange: '8-14 years',
      learningObjectives: [
        'Understand sound as vibration',
        'Observe wave patterns',
        'Explore frequency and amplitude'
      ],
      description: 'Visualize sound waves using simple materials to see how sound travels through air.',
      materials: [
        'Bluetooth speaker or phone',
        'Plastic wrap',
        'Large bowl or container',
        'Salt or rice grains',
        'Rubber band',
        'Tuning forks (optional)'
      ],
      steps: [
        'Stretch plastic wrap tightly over bowl opening.',
        'Secure with rubber band.',
        'Sprinkle salt or rice on plastic wrap surface.',
        'Hold speaker near (not touching) the plastic wrap.',
        'Play low frequency tones and observe grain movement.',
        'Change frequency and amplitude; observe differences.',
        'Try speaking or singing near the surface.'
      ],
      expectedResults: 'Grains bounce and form patterns as sound waves vibrate the plastic. Lower frequencies create larger movements. Louder sounds move grains more.',
      safetyNotes: 'Keep volume at reasonable levels to protect hearing.',
      formulas: ['v = fλ (wave speed = frequency × wavelength)', 'Sound travels at ~343 m/s in air'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Clear visualization of sound waves through grain movement.',
        comparedToExpected: 'Works well with proper setup and bass frequencies.',
        stepByStepPredictions: [
          'Sound waves are pressure variations in air',
          'Pressure waves hit plastic wrap',
          'Wrap vibrates at sound frequency',
          'Grains bounce due to vibration',
          'Pattern reflects wave characteristics'
        ],
        corrections: [],
        safetyWarnings: ['Protect hearing from loud sounds'],
        improvements: ['Use strobe light to freeze patterns'],
        materialAnalysis: 'Kitchen items and common electronics.',
        formulaValidation: 'Wave equation correctly stated.'
      }
    },
    {
      id: 'phys-friction',
      title: 'Investigating Friction',
      category: 'physics',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand friction forces',
        'Compare different surfaces',
        'Measure coefficient of friction'
      ],
      description: 'Investigate how different surfaces affect friction using inclined planes.',
      materials: [
        'Smooth board (for ramp)',
        'Various surfaces (sandpaper, carpet, plastic)',
        'Small wooden block or toy car',
        'Protractor',
        'Ruler',
        'Books for stacking'
      ],
      steps: [
        'Create inclined plane using board and books.',
        'Place block on surface at low angle.',
        'Gradually increase angle until block starts sliding.',
        'Measure and record the angle for different surfaces.',
        'Calculate coefficient of friction: μ = tan(θ).',
        'Repeat with different block weights.',
        'Compare static vs kinetic friction.'
      ],
      expectedResults: 'Rougher surfaces require steeper angles to cause sliding. Coefficient of friction is tangent of the critical angle. Weight doesnt affect coefficient.',
      safetyNotes: 'Ensure ramp is stable. Catch falling objects.',
      formulas: ['μ = tan(θ) at point of sliding', 'F_friction = μN'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Clear measurement of friction differences between surfaces.',
        comparedToExpected: 'Results demonstrate friction principles effectively.',
        stepByStepPredictions: [
          'Gravity component parallel to ramp increases with angle',
          'Friction opposes motion',
          'Sliding begins when gravity component exceeds friction',
          'At critical angle, forces are balanced',
          'Rougher surfaces have higher friction coefficients'
        ],
        corrections: [],
        safetyWarnings: [],
        improvements: ['Add lubricants to test their effect'],
        materialAnalysis: 'Common household materials.',
        formulaValidation: 'Friction coefficient formula correctly derived.'
      }
    },
    {
      id: 'phys-lens-magnification',
      title: 'Lens Magnification and Image Formation',
      category: 'physics',
      difficulty: 'intermediate',
      duration: '50 minutes',
      ageRange: '15-18 years',
      learningObjectives: [
        'Understand real and virtual images',
        'Apply thin lens equation',
        'Measure focal length experimentally'
      ],
      description: 'Explore image formation by converging lenses using various object distances.',
      materials: [
        'Converging lens (focal length 10-20cm)',
        'Optical bench or meter stick',
        'Small illuminated object (LED)',
        'White screen',
        'Lens holder',
        'Ruler'
      ],
      steps: [
        'Set up optical bench with object, lens, and screen.',
        'Place bright object at one end.',
        'Position lens approximately 2 focal lengths from object.',
        'Move screen until sharp inverted image appears.',
        'Measure object distance (u) and image distance (v).',
        'Calculate 1/u + 1/v and compare to 1/f.',
        'Repeat for different object distances.'
      ],
      expectedResults: 'Real inverted images form when object is beyond focal point. At 2f, image equals object size. Thin lens equation is verified.',
      safetyNotes: 'Do not use direct sunlight with lens. Handle glass carefully.',
      formulas: ['1/f = 1/u + 1/v', 'Magnification: m = -v/u = h_image/h_object'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Thin lens equation verified through measurement.',
        comparedToExpected: 'Results closely match theoretical predictions.',
        stepByStepPredictions: [
          'Light rays from object converge through lens',
          'Real image forms where rays cross',
          'Image inverted and varies in size with distance',
          'Closer objects give larger, more distant images',
          'Lens equation relates object, image distances and focal length'
        ],
        corrections: [],
        safetyWarnings: ['Lens can focus sunlight and start fires'],
        improvements: ['Compare with diverging lens'],
        materialAnalysis: 'Simple optics equipment.',
        formulaValidation: 'Thin lens equation correctly applied.'
      }
    },
    {
      id: 'phys-circuits',
      title: 'Series and Parallel Circuits',
      category: 'physics',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '12-16 years',
      learningObjectives: [
        'Compare circuit configurations',
        'Apply Ohms law',
        'Measure voltage and current'
      ],
      description: 'Build and compare series and parallel circuits to understand current and voltage distribution.',
      materials: [
        'Battery pack (3-6V)',
        'LED bulbs or small light bulbs (3)',
        'Wires with alligator clips',
        'Multimeter (optional)',
        'Switch (optional)',
        'Breadboard (optional)'
      ],
      steps: [
        'Connect two bulbs in series with battery.',
        'Observe brightness and record.',
        'Disconnect one bulb and observe what happens.',
        'Now connect same bulbs in parallel.',
        'Compare brightness to series configuration.',
        'Disconnect one bulb in parallel - observe others.',
        'If multimeter available, measure voltage across each bulb.',
        'Calculate resistance using Ohms law.'
      ],
      expectedResults: 'Series: bulbs are dimmer, removing one breaks circuit. Parallel: bulbs are brighter, removing one doesnt affect others. Voltage divides in series, current divides in parallel.',
      safetyNotes: 'Use low voltage batteries. Check for short circuits.',
      formulas: ['V = IR (Ohms law)', 'Series: R_total = R1 + R2', 'Parallel: 1/R_total = 1/R1 + 1/R2'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 97,
        actualOutcome: 'Clear demonstration of circuit configuration effects.',
        comparedToExpected: 'Results match theoretical predictions.',
        stepByStepPredictions: [
          'Series: same current through all components',
          'Series: voltage divides between components',
          'Parallel: same voltage across all components',
          'Parallel: current divides between branches',
          'Parallel provides multiple paths for current'
        ],
        corrections: [],
        safetyWarnings: ['Avoid short circuits which heat wires'],
        improvements: ['Calculate power consumption'],
        materialAnalysis: 'Basic electronics components.',
        formulaValidation: 'Ohms law and resistance formulas correct.'
      }
    },
    {
      id: 'phys-catapult',
      title: 'Catapult Physics - Projectile Motion',
      category: 'physics',
      difficulty: 'beginner',
      duration: '45 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand projectile motion',
        'Investigate launch angle effects',
        'Apply kinetic and potential energy concepts'
      ],
      description: 'Build a simple catapult to investigate projectile motion and the optimal launch angle.',
      materials: [
        'Popsicle sticks (10-15)',
        'Rubber bands',
        'Plastic spoon',
        'Small pompoms or marshmallows',
        'Tape',
        'Measuring tape',
        'Protractor'
      ],
      steps: [
        'Stack 8 popsicle sticks and secure with rubber bands at each end.',
        'Place one stick through the bundle perpendicular to it.',
        'Attach spoon to the top stick using rubber bands.',
        'Adjust angle of launch arm.',
        'Launch projectile and measure distance.',
        'Test different pull-back distances.',
        'Test different angles and find optimal angle.',
        'Graph distance vs angle.'
      ],
      expectedResults: '45° gives maximum horizontal distance for ideal projectile motion. More pull-back gives more distance. Higher angles give more height but less distance.',
      safetyNotes: 'Use soft projectiles. Never aim at people or fragile objects.',
      formulas: ['Range: R = v²sin(2θ)/g', 'Maximum range at θ = 45°'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 92,
        actualOutcome: 'Projectile motion principles demonstrated.',
        comparedToExpected: 'Results may deviate from ideal due to air resistance.',
        stepByStepPredictions: [
          'Pulling back spoon stores elastic potential energy',
          'Release converts to kinetic energy',
          'Projectile follows parabolic path',
          'Angle determines trajectory shape',
          '45° balances height and horizontal speed'
        ],
        corrections: [],
        safetyWarnings: ['Use soft projectiles only'],
        improvements: ['Add launcher power measurement'],
        materialAnalysis: 'Craft supplies readily available.',
        formulaValidation: 'Range equation correctly given.'
      }
    },
    {
      id: 'phys-thermal-conductivity',
      title: 'Comparing Thermal Conductivity',
      category: 'physics',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand heat conduction',
        'Compare materials thermal properties',
        'Learn about insulators and conductors'
      ],
      description: 'Compare how quickly different materials conduct heat using butter and metal/wood/plastic rods.',
      materials: [
        'Metal rod or spoon',
        'Wooden rod or spoon',
        'Plastic rod or spoon',
        'Butter or margarine',
        'Hot water in container',
        'Timer',
        'Peas or small beads'
      ],
      steps: [
        'Attach small pieces of butter at same distance from end on each rod.',
        'Press peas into butter pieces.',
        'Place all rods in hot water simultaneously (butter end up).',
        'Start timer.',
        'Record when butter melts and pea falls on each rod.',
        'Compare conduction times.',
        'Classify materials as conductors or insulators.'
      ],
      expectedResults: 'Metal conducts heat fastest (pea falls first). Plastic and wood are poor conductors (insulators). Temperature difference drives heat flow.',
      safetyNotes: 'Use caution with hot water. Do not touch heated metal.',
      formulas: ['Q/t = kA(T₂-T₁)/L', 'k = thermal conductivity'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Clear ranking of thermal conductivities.',
        comparedToExpected: 'Results clearly show metal > plastic > wood.',
        stepByStepPredictions: [
          'Hot water heats rod ends',
          'Heat travels through material',
          'Metals have free electrons that transfer energy quickly',
          'Insulators have tightly bound electrons',
          'Butter melts when sufficient heat arrives'
        ],
        corrections: [],
        safetyWarnings: ['Hot metal can burn'],
        improvements: ['Use thermometers for quantitative data'],
        materialAnalysis: 'Kitchen utensils work well.',
        formulaValidation: 'Fouriers law correctly referenced.'
      }
    },
    {
      id: 'phys-center-of-mass',
      title: 'Finding Center of Mass',
      category: 'physics',
      difficulty: 'beginner',
      duration: '25 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Locate center of mass experimentally',
        'Understand stability and balance',
        'Apply to irregular shapes'
      ],
      description: 'Find the center of mass of irregular shapes using the plumb line method.',
      materials: [
        'Cardboard shapes (irregular)',
        'String',
        'Small weight (washer or clip)',
        'Push pin',
        'Cork board',
        'Pencil',
        'Ruler'
      ],
      steps: [
        'Cut an irregular shape from cardboard.',
        'Poke hole near one edge.',
        'Hang shape freely from pin through hole.',
        'Hang plumb line (string with weight) from same pin.',
        'Draw line along string on cardboard.',
        'Repeat from 2-3 different holes.',
        'Center of mass is where all lines intersect.',
        'Verify by balancing shape on finger at that point.'
      ],
      expectedResults: 'All plumb lines intersect at a single point - the center of mass. Shape balances perfectly when supported at this point.',
      safetyNotes: 'Use care with push pins.',
      formulas: ['Center of mass: weighted average of positions', 'Σmᵢrᵢ / Σmᵢ'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Center of mass accurately located.',
        comparedToExpected: 'Method works for any shape.',
        stepByStepPredictions: [
          'Hanging object rotates until center of mass is below support',
          'Plumb line shows vertical direction',
          'Center of mass lies along plumb line',
          'Multiple lines narrow down exact location',
          'Object balances at center of mass'
        ],
        corrections: [],
        safetyWarnings: ['Careful with sharp pins'],
        improvements: ['Try 3D objects'],
        materialAnalysis: 'Simple craft supplies.',
        formulaValidation: 'Center of mass definition correct.'
      }
    }
  ],
  biology: [
    {
      id: 'bio-photosynthesis-leaf',
      title: 'Testing for Starch in Leaves',
      category: 'biology',
      difficulty: 'beginner',
      duration: '45 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand photosynthesis produces glucose',
        'Learn starch storage in leaves',
        'Perform iodine test'
      ],
      description: 'Test leaves for the presence of starch to demonstrate photosynthesis has occurred.',
      materials: [
        'Green leaf (exposed to light)',
        'Green leaf (kept in dark 24-48 hours)',
        'Boiling water',
        'Ethanol (rubbing alcohol)',
        'Iodine solution',
        'Petri dish',
        'Forceps',
        'Heat source'
      ],
      steps: [
        'Boil leaf in water for 1 minute to stop reactions.',
        'Transfer to hot ethanol to remove chlorophyll (adult supervision).',
        'Wait until leaf turns pale/white.',
        'Rinse in water to soften.',
        'Place in petri dish and add iodine solution.',
        'Observe color change - blue/black indicates starch.',
        'Compare light-exposed and dark-kept leaves.',
        'Record and explain differences.'
      ],
      expectedResults: 'Light-exposed leaves turn blue/black (starch present). Dark-kept leaves remain brown (no starch). This proves photosynthesis requires light.',
      safetyNotes: 'Adult supervision required. Ethanol is flammable - no open flames nearby. Use water bath to heat ethanol.',
      formulas: ['6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂', 'Glucose → Starch (storage)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 96,
        actualOutcome: 'Clear distinction between light and dark treated leaves.',
        comparedToExpected: 'Results clearly demonstrate photosynthesis requirements.',
        stepByStepPredictions: [
          'Photosynthesis produces glucose in light',
          'Excess glucose converted to starch for storage',
          'No light = no photosynthesis = no starch',
          'Iodine turns blue/black with starch',
          'Color difference proves light requirement'
        ],
        corrections: [],
        safetyWarnings: ['Ethanol is flammable', 'Use water bath not direct heat'],
        improvements: ['Test variegated leaves to show chlorophyll requirement'],
        materialAnalysis: 'Standard lab supplies.',
        formulaValidation: 'Photosynthesis equation correct.'
      }
    },
    {
      id: 'bio-seed-germination',
      title: 'Seed Germination Conditions',
      category: 'biology',
      difficulty: 'beginner',
      duration: '7-14 days observation',
      ageRange: '8-12 years',
      learningObjectives: [
        'Identify germination requirements',
        'Set up controlled experiments',
        'Practice data collection over time'
      ],
      description: 'Investigate which conditions are necessary for seeds to germinate.',
      materials: [
        'Bean or cress seeds (20+)',
        'Cotton wool or paper towels',
        'Plastic containers (4)',
        'Water',
        'Refrigerator access',
        'Labels',
        'Ruler'
      ],
      steps: [
        'Set up 4 containers with cotton wool and 5 seeds each.',
        'Container A: Water + Light + Warmth (control)',
        'Container B: No water + Light + Warmth',
        'Container C: Water + Light + Cold (refrigerator)',
        'Container D: Water + Dark + Warmth',
        'Observe daily for 1-2 weeks.',
        'Measure and record root/shoot length.',
        'Compare germination rates.'
      ],
      expectedResults: 'Seeds need water and warmth to germinate. Light is not essential initially. Cold slows/prevents germination. Dry seeds do not germinate.',
      safetyNotes: 'Wash hands after handling seeds. Mold may grow - avoid inhaling.',
      formulas: ['Germination rate = (germinated seeds / total seeds) × 100%'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Clear identification of essential germination factors.',
        comparedToExpected: 'Results demonstrate water and temperature requirements.',
        stepByStepPredictions: [
          'Water activates enzymes in seed',
          'Enzymes break down stored food',
          'Energy released for growth',
          'Temperature affects enzyme activity',
          'Light not needed until leaves develop'
        ],
        corrections: [],
        safetyWarnings: ['Dispose of moldy containers properly'],
        improvements: ['Try different seed types', 'Test soil vs no soil'],
        materialAnalysis: 'Kitchen and garden supplies.',
        formulaValidation: 'Germination rate calculation correct.'
      }
    },
    {
      id: 'bio-heart-rate',
      title: 'Exercise and Heart Rate',
      category: 'biology',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-16 years',
      learningObjectives: [
        'Measure pulse rate accurately',
        'Understand cardiovascular response',
        'Analyze fitness through recovery time'
      ],
      description: 'Investigate how different types and intensities of exercise affect heart rate.',
      materials: [
        'Stopwatch or timer',
        'Notebook',
        'Graph paper',
        'Space for exercise',
        'Water for hydration'
      ],
      steps: [
        'Learn to find pulse at wrist or neck.',
        'Rest for 5 minutes, then measure resting heart rate (15 sec × 4).',
        'Do light walking for 2 minutes, measure heart rate.',
        'Rest until heart rate returns to normal.',
        'Do jumping jacks for 2 minutes, measure heart rate.',
        'Rest and measure recovery time.',
        'Graph heart rate vs. activity level.'
      ],
      expectedResults: 'Heart rate increases with exercise intensity. More intense exercise = higher heart rate. Fitter individuals recover faster.',
      safetyNotes: 'Stop if feeling dizzy or unwell. Have water available.',
      formulas: ['Heart rate (bpm) = beats in 15 seconds × 4', 'Max HR ≈ 220 - age'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 97,
        actualOutcome: 'Clear correlation between exercise and heart rate.',
        comparedToExpected: 'Results consistently show expected pattern.',
        stepByStepPredictions: [
          'Exercise increases oxygen demand',
          'Heart pumps faster to deliver oxygen',
          'More intense exercise = higher heart rate',
          'After exercise, heart rate gradually decreases',
          'Recovery time indicates fitness level'
        ],
        corrections: [],
        safetyWarnings: ['Dont overexert', 'Stay hydrated'],
        improvements: ['Compare different exercises', 'Track over weeks'],
        materialAnalysis: 'No special equipment needed.',
        formulaValidation: 'Heart rate formulas are medically standard.'
      }
    },
    {
      id: 'bio-osmosis-1',
      title: 'Osmosis in Plant Cells with Potato Cylinders',
      category: 'biology',
      difficulty: 'beginner',
      duration: '90 minutes',
      ageRange: '12-16 years',
      learningObjectives: [
        'Understand osmosis and water potential',
        'Observe turgidity and plasmolysis',
        'Calculate percentage mass change'
      ],
      description: 'Investigate osmosis by measuring mass changes in potato cylinders placed in solutions of different concentrations.',
      materials: [
        'Large potato',
        'Cork borer or knife',
        'Ruler',
        'Balance (0.01g precision)',
        'Salt or sugar',
        'Distilled water',
        'Beakers or cups (6)',
        'Paper towels',
        'Labels'
      ],
      steps: [
        'Prepare six salt/sugar solutions: 0%, 0.2%, 0.4%, 0.6%, 0.8%, 1.0%.',
        'Cut 6 potato cylinders using cork borer, each 5cm long.',
        'Blot cylinders dry and measure mass to 0.01g.',
        'Place one cylinder in each beaker, fully submerged.',
        'Leave for 60 minutes.',
        'Remove cylinders, blot dry, measure final mass.',
        'Calculate percentage mass change: [(final-initial)/initial] × 100',
        'Plot graph of concentration vs. percentage mass change.'
      ],
      expectedResults: 'Cylinders in dilute solutions gain mass. Cylinders in concentrated solutions lose mass. Zero mass change indicates isotonic concentration.',
      safetyNotes: 'Use caution with cork borer and knives. Wash hands after handling potatoes.',
      formulas: ['% change = [(final - initial) / initial] × 100', 'Water potential (Ψ) = Ψs + Ψp'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Clear demonstration of osmosis with mass changes.',
        comparedToExpected: 'Results closely match predictions.',
        stepByStepPredictions: [
          'Water enters cells in hypotonic solutions',
          'Cells become turgid, increasing mass',
          'Water leaves cells in hypertonic solutions',
          'Cells become plasmolyzed, decreasing mass',
          'Isotonic solution shows minimal change'
        ],
        corrections: [],
        safetyWarnings: ['Adult supervision for cutting'],
        improvements: ['Use microscope to observe plasmolysis'],
        materialAnalysis: 'Common kitchen items.',
        formulaValidation: 'Percentage change formula correctly applied.'
      }
    },
    {
      id: 'bio-photosynthesis-elodea',
      title: 'Rate of Photosynthesis Using Elodea',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '14-18 years',
      learningObjectives: [
        'Measure photosynthetic rate',
        'Investigate limiting factors',
        'Understand light-dependent reactions'
      ],
      description: 'Measure the rate of photosynthesis in aquatic plants by counting oxygen bubbles.',
      materials: [
        'Elodea or pondweed sprigs',
        'Large beaker',
        'Lamp with adjustable position',
        'Sodium bicarbonate (baking soda)',
        'Water',
        'Ruler',
        'Stopwatch'
      ],
      steps: [
        'Fill beaker with water and dissolve 1/2 teaspoon baking soda.',
        'Place Elodea sprigs with cut ends pointing up.',
        'Position lamp 10cm from beaker. Allow 5 minutes adjustment.',
        'Count oxygen bubbles for 1 minute. Repeat 3 times.',
        'Move lamp to 20cm, 30cm, 40cm and repeat counting.',
        'Plot graph of bubble rate vs. light distance.'
      ],
      expectedResults: 'Bubble production decreases as lamp distance increases. Rate is highest closest to light source.',
      safetyNotes: 'Lamp may become hot. Ensure electrical safety around water.',
      formulas: ['6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂', 'Light intensity ∝ 1/distance²'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 92,
        actualOutcome: 'Bubble production indicates photosynthetic rate.',
        comparedToExpected: 'Clear relationship between light and rate.',
        stepByStepPredictions: [
          'Light energy drives photosynthesis',
          'Water is split producing oxygen gas',
          'Higher light intensity increases rate',
          'Rate decreases with distance',
          'CO₂ may also limit rate'
        ],
        corrections: [],
        safetyWarnings: ['Keep lamp away from water'],
        improvements: ['Test different CO₂ concentrations'],
        materialAnalysis: 'Pet store supplies and household items.',
        formulaValidation: 'Photosynthesis equation correct.'
      }
    },
    {
      id: 'bio-enzyme-catalase',
      title: 'Catalase Enzyme Activity',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '50 minutes',
      ageRange: '15-18 years',
      learningObjectives: [
        'Understand enzyme function',
        'Investigate substrate concentration effects',
        'Analyze enzyme kinetics'
      ],
      description: 'Investigate how catalase breaks down hydrogen peroxide at different concentrations.',
      materials: [
        'Fresh liver (20g)',
        'Hydrogen peroxide 3% (50ml)',
        'Distilled water',
        'Blender or mortar',
        'Test tubes (5)',
        'Stopwatch',
        'Ruler',
        'Dish soap'
      ],
      steps: [
        'Blend liver with 50ml water. Filter to remove solids.',
        'Prepare H₂O₂ dilutions: 3%, 2%, 1%, 0.5%, 0.25%.',
        'Add one drop dish soap to each tube.',
        'Add 2ml enzyme solution to first tube, start timer.',
        'Measure foam height at 1 minute.',
        'Repeat for each concentration.',
        'Plot foam height vs. substrate concentration.'
      ],
      expectedResults: 'Higher H₂O₂ concentrations produce more foam initially. Rate levels off at high concentrations (enzyme saturation).',
      safetyNotes: 'Wear goggles and gloves. Handle H₂O₂ carefully. Wash hands after handling liver.',
      formulas: ['2H₂O₂ → 2H₂O + O₂', 'v = Vmax[S] / (Km + [S])'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Foam height correlates with reaction rate.',
        comparedToExpected: 'Hyperbolic relationship observed.',
        stepByStepPredictions: [
          'Catalase binds to H₂O₂ substrate',
          'H₂O₂ broken into water and oxygen',
          'Oxygen creates foam',
          'Higher substrate = faster rate (initially)',
          'Enzyme saturates at high concentrations'
        ],
        corrections: [],
        safetyWarnings: ['Handle H₂O₂ carefully', 'Use gloves'],
        improvements: ['Test temperature effects'],
        materialAnalysis: 'Liver is rich source of catalase.',
        formulaValidation: 'Michaelis-Menten kinetics correctly referenced.'
      }
    },
    {
      id: 'bio-dna-extraction',
      title: 'DNA Extraction from Fruit',
      category: 'biology',
      difficulty: 'beginner',
      duration: '30 minutes',
      ageRange: '10-16 years',
      learningObjectives: [
        'Understand DNA is in all living cells',
        'Learn basic extraction techniques',
        'Observe DNA precipitation'
      ],
      description: 'Extract visible DNA from strawberries or bananas using household materials.',
      materials: [
        'Strawberries or banana (ripe)',
        'Dish soap',
        'Salt',
        'Rubbing alcohol (cold)',
        'Zip-lock bag',
        'Coffee filter',
        'Clear glass',
        'Wooden skewer'
      ],
      steps: [
        'Chill rubbing alcohol in freezer for 30 minutes.',
        'Mash fruit in zip-lock bag until smooth.',
        'Add 1 tbsp dish soap and 1/2 tsp salt, mix gently.',
        'Filter mixture through coffee filter into glass.',
        'Add equal volume of cold rubbing alcohol slowly.',
        'Let layers separate for 2-3 minutes.',
        'Use wooden skewer to spool out white stringy DNA.',
        'Observe the extracted DNA.'
      ],
      expectedResults: 'White, stringy material (DNA) precipitates at interface between layers. Can be spooled out on skewer.',
      safetyNotes: 'Do not drink any solutions. Wash hands after experiment.',
      formulas: ['DNA structure: sugar-phosphate backbone with nucleotide bases'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 93,
        actualOutcome: 'Visible DNA strands can be collected.',
        comparedToExpected: 'Works well with ripe strawberries.',
        stepByStepPredictions: [
          'Mashing breaks cell walls',
          'Soap dissolves cell membranes',
          'Salt neutralizes DNA charge',
          'DNA precipitates in cold alcohol',
          'White strands are DNA clumped together'
        ],
        corrections: [],
        safetyWarnings: ['Alcohol can irritate eyes'],
        improvements: ['Try different fruits', 'Compare quantities'],
        materialAnalysis: 'Kitchen ingredients only.',
        formulaValidation: 'DNA structure correctly described.'
      }
    },
    {
      id: 'bio-respiration',
      title: 'Measuring Respiration Rate',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '40 minutes',
      ageRange: '14-18 years',
      learningObjectives: [
        'Understand cellular respiration',
        'Measure CO₂ production',
        'Compare germinating and dormant seeds'
      ],
      description: 'Compare respiration rates by measuring carbon dioxide production from germinating seeds.',
      materials: [
        'Germinating pea seeds',
        'Dry pea seeds (same quantity)',
        'Glass beads (control)',
        'Limewater or indicator solution',
        'Test tubes',
        'Rubber stoppers with tubing',
        'Thermometer'
      ],
      steps: [
        'Soak germinating seeds for 24-48 hours beforehand.',
        'Set up three tubes: germinating seeds, dry seeds, glass beads.',
        'Connect tubes to limewater via tubing.',
        'Leave in warm place for 30 minutes.',
        'Observe limewater for cloudiness (CO₂ indicator).',
        'Compare CO₂ production between groups.',
        'Relate results to respiration rates.'
      ],
      expectedResults: 'Germinating seeds produce most CO₂ (cloudy limewater). Dry seeds produce little. Glass beads produce none.',
      safetyNotes: 'Do not drink limewater. Wash hands after handling.',
      formulas: ['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP', 'Limewater: Ca(OH)₂ + CO₂ → CaCO₃ (cloudy)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Clear difference in CO₂ production between groups.',
        comparedToExpected: 'Results demonstrate respiration in living cells.',
        stepByStepPredictions: [
          'Germinating seeds are metabolically active',
          'Active cells respire to produce energy',
          'Respiration produces CO₂',
          'CO₂ turns limewater cloudy',
          'Dormant seeds have minimal respiration'
        ],
        corrections: [],
        safetyWarnings: ['Limewater is mildly corrosive'],
        improvements: ['Measure CO₂ quantitatively'],
        materialAnalysis: 'Science lab supplies.',
        formulaValidation: 'Respiration equation correctly balanced.'
      }
    },
    {
      id: 'bio-diffusion',
      title: 'Diffusion in Agar',
      category: 'biology',
      difficulty: 'beginner',
      duration: '60 minutes',
      ageRange: '12-16 years',
      learningObjectives: [
        'Understand diffusion',
        'Measure diffusion rates',
        'Apply to biological membranes'
      ],
      description: 'Observe diffusion of dye through agar gel to understand passive transport.',
      materials: [
        'Agar powder',
        'Water',
        'Petri dishes',
        'Food coloring (different colors)',
        'Ruler',
        'Timer',
        'Toothpicks or straws'
      ],
      steps: [
        'Prepare agar according to package directions.',
        'Pour into petri dishes and let solidify.',
        'Make small wells in agar using straw.',
        'Add drops of different food colors to wells.',
        'Measure initial well diameter.',
        'Record color spread at 10, 20, 30, 60 minutes.',
        'Calculate rate of diffusion.',
        'Compare different dye colors.'
      ],
      expectedResults: 'Dye spreads outward from wells at measurable rate. Smaller molecules diffuse faster. Temperature affects diffusion speed.',
      safetyNotes: 'Agar gets hot when preparing. Food coloring stains.',
      formulas: ['Diffusion rate ∝ concentration gradient', 'Rate ∝ 1/√(molecular weight)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Clear visualization of diffusion process.',
        comparedToExpected: 'Results show predictable diffusion patterns.',
        stepByStepPredictions: [
          'Dye molecules are concentrated in well',
          'Random molecular motion causes spreading',
          'Molecules move from high to low concentration',
          'Diffusion continues until equilibrium',
          'Larger molecules diffuse more slowly'
        ],
        corrections: [],
        safetyWarnings: ['Hot agar can burn'],
        improvements: ['Test temperature effects'],
        materialAnalysis: 'Cooking supplies readily available.',
        formulaValidation: 'Diffusion principles correctly stated.'
      }
    },
    {
      id: 'bio-yeast-fermentation',
      title: 'Yeast Fermentation',
      category: 'biology',
      difficulty: 'beginner',
      duration: '45 minutes',
      ageRange: '10-14 years',
      learningObjectives: [
        'Understand fermentation',
        'Observe CO₂ production',
        'Compare sugar types'
      ],
      description: 'Investigate yeast fermentation by measuring carbon dioxide production with different sugars.',
      materials: [
        'Active dry yeast',
        'Different sugars (table, honey, artificial)',
        'Warm water',
        'Balloons',
        'Plastic bottles (3)',
        'Measuring spoons',
        'Ruler'
      ],
      steps: [
        'Add 1 packet yeast to each bottle with warm water.',
        'Add 2 tbsp of different sugar to each bottle.',
        'Stretch balloon over each bottle opening.',
        'Swirl gently to mix.',
        'Place in warm location.',
        'Measure balloon inflation at 10, 20, 30 minutes.',
        'Compare CO₂ production between sugar types.'
      ],
      expectedResults: 'Real sugars produce significant CO₂ (balloon inflates). Artificial sweeteners produce none. Honey works but may be slower.',
      safetyNotes: 'Use warm, not hot water (40°C/104°F). Supervise young children with balloons.',
      formulas: ['C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + ATP', 'Glucose → Ethanol + Carbon dioxide'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Clear CO₂ production from real sugars.',
        comparedToExpected: 'Dramatic balloon inflation with table sugar.',
        stepByStepPredictions: [
          'Yeast cells activate in warm water',
          'Yeast enzymes break down sugar',
          'Fermentation produces CO₂ and alcohol',
          'CO₂ inflates balloon',
          'Artificial sweeteners cannot be metabolized'
        ],
        corrections: [],
        safetyWarnings: ['Balloons can be choking hazard'],
        improvements: ['Test temperature effects'],
        materialAnalysis: 'Kitchen baking supplies.',
        formulaValidation: 'Fermentation equation correct.'
      }
    },
    {
      id: 'bio-microscope-cells',
      title: 'Observing Plant and Animal Cells',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '12-18 years',
      learningObjectives: [
        'Use microscope properly',
        'Identify cell structures',
        'Compare plant and animal cells'
      ],
      description: 'Prepare and observe plant (onion) and animal (cheek) cells under microscope.',
      materials: [
        'Microscope',
        'Onion',
        'Glass slides and coverslips',
        'Iodine solution',
        'Methylene blue stain',
        'Cotton swabs',
        'Dropper',
        'Forceps'
      ],
      steps: [
        'Peel thin transparent layer from onion.',
        'Place flat on slide, add drop of iodine, add coverslip.',
        'View under microscope, start at low power.',
        'Draw and label cells (wall, membrane, nucleus).',
        'Gently scrape inside of cheek with swab.',
        'Smear cells on new slide, add methylene blue, coverslip.',
        'View and draw cheek cells.',
        'Compare plant vs animal cell features.'
      ],
      expectedResults: 'Onion cells show cell wall, rectangular shape. Cheek cells lack wall, irregular shape. Both show nucleus clearly.',
      safetyNotes: 'Handle slides carefully. Iodine stains skin. Dont share cheek swabs.',
      formulas: ['Total magnification = eyepiece × objective'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 97,
        actualOutcome: 'Clear visualization of cellular structures.',
        comparedToExpected: 'Classic cell biology observations.',
        stepByStepPredictions: [
          'Stains bind to cell structures',
          'Iodine stains starch and nuclei',
          'Methylene blue stains nuclei',
          'Plant cells have rigid cell walls',
          'Animal cells have only cell membrane'
        ],
        corrections: [],
        safetyWarnings: ['Broken glass hazard', 'Stains may stain skin'],
        improvements: ['Try other plant tissues'],
        materialAnalysis: 'Basic microscopy supplies.',
        formulaValidation: 'Magnification calculation correct.'
      }
    },
    {
      id: 'bio-food-tests',
      title: 'Testing Foods for Nutrients',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '12-16 years',
      learningObjectives: [
        'Identify macronutrients',
        'Perform biochemical tests',
        'Analyze food composition'
      ],
      description: 'Test various foods for the presence of starch, sugar, protein, and fat.',
      materials: [
        'Food samples (bread, egg, oil, apple)',
        'Iodine solution',
        'Benedicts solution',
        'Biuret reagent',
        'Brown paper',
        'Test tubes',
        'Hot water bath',
        'Droppers'
      ],
      steps: [
        'Starch test: Add iodine to food samples. Blue-black = starch present.',
        'Sugar test: Add Benedicts, heat in water bath. Orange/red = sugar.',
        'Protein test: Add Biuret reagent. Purple = protein present.',
        'Fat test: Rub food on brown paper. Translucent spot = fat.',
        'Test each food sample with all tests.',
        'Record results in table.',
        'Analyze nutritional content of each food.'
      ],
      expectedResults: 'Bread: positive starch. Egg: positive protein. Oil: positive fat. Apple: positive sugar. Results vary by food.',
      safetyNotes: 'Benedicts test requires heating. Chemicals can irritate skin. Wear goggles.',
      formulas: ['Iodine + Starch → Blue-black complex', 'Cu²⁺ + reducing sugar + heat → Cu₂O (orange)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 96,
        actualOutcome: 'Clear identification of nutrients in foods.',
        comparedToExpected: 'Results match known food compositions.',
        stepByStepPredictions: [
          'Each reagent tests for specific nutrient',
          'Color changes indicate positive result',
          'Heating required for Benedicts test',
          'Fat leaves permanent grease mark',
          'Foods contain mixtures of nutrients'
        ],
        corrections: [],
        safetyWarnings: ['Use caution with hot water bath'],
        improvements: ['Test processed vs whole foods'],
        materialAnalysis: 'Standard biology lab reagents.',
        formulaValidation: 'Test reactions correctly described.'
      }
    },
    {
      id: 'bio-transpiration',
      title: 'Transpiration in Plants',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '2-4 hours observation',
      ageRange: '12-16 years',
      learningObjectives: [
        'Understand water movement in plants',
        'Measure transpiration rate',
        'Investigate environmental factors'
      ],
      description: 'Measure water loss through transpiration in plant leaves under different conditions.',
      materials: [
        'Potted plant or cut stems',
        'Plastic bags',
        'Petroleum jelly',
        'Balance or measuring cylinder',
        'Fan (optional)',
        'Lamp',
        'Timer'
      ],
      steps: [
        'Set up several plant samples of same species.',
        'Control: normal conditions.',
        'Cover leaves with petroleum jelly (blocks stomata).',
        'Place bag over plant to catch water vapor.',
        'Put one plant in windy conditions (fan).',
        'Measure water loss over 2-4 hours.',
        'Compare transpiration rates between conditions.'
      ],
      expectedResults: 'Plants lose water through stomata. Blocked stomata reduce water loss. Wind and light increase transpiration.',
      safetyNotes: 'Handle plants gently. Clean up water spills.',
      formulas: ['Transpiration rate = water loss / time', 'Affected by humidity, temperature, wind, light'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 93,
        actualOutcome: 'Measurable water loss demonstrating transpiration.',
        comparedToExpected: 'Environmental factors clearly affect rate.',
        stepByStepPredictions: [
          'Stomata open for gas exchange',
          'Water vapor exits through stomata',
          'Wind removes humid air, increasing rate',
          'Light opens stomata wider',
          'Blocking stomata reduces water loss'
        ],
        corrections: [],
        safetyWarnings: [],
        improvements: ['Use potometer for precise measurement'],
        materialAnalysis: 'Garden and household items.',
        formulaValidation: 'Transpiration factors correctly listed.'
      }
    },
    {
      id: 'bio-bacteria-growth',
      title: 'Factors Affecting Bacterial Growth',
      category: 'biology',
      difficulty: 'advanced',
      duration: '3-5 days observation',
      ageRange: '14-18 years',
      learningObjectives: [
        'Understand microbial growth',
        'Practice aseptic technique',
        'Analyze antibacterial effectiveness'
      ],
      description: 'Investigate how different conditions or substances affect bacterial growth on agar plates.',
      materials: [
        'Nutrient agar plates (4-6)',
        'Sterile cotton swabs',
        'Test substances (soap, salt, garlic, antibiotics)',
        'Paper discs',
        'Incubator or warm place (37°C)',
        'Permanent marker',
        'Tape'
      ],
      steps: [
        'Divide each agar plate into sections with marker.',
        'Swab bacteria from door handle or sink onto plates.',
        'Place paper discs soaked in test substances in sections.',
        'Tape plates closed (do not reopen).',
        'Incubate at warm temperature for 3-5 days.',
        'Observe clear zones around discs (inhibition zones).',
        'Measure zone diameters and compare effectiveness.'
      ],
      expectedResults: 'Antibiotics and antiseptics create clear zones where bacteria cannot grow. Zone size indicates effectiveness.',
      safetyNotes: 'Do not open plates after incubation. Dispose of in bleach solution. Wash hands thoroughly. No mouth pipetting.',
      formulas: ['Zone of inhibition diameter ∝ antimicrobial effectiveness'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 94,
        actualOutcome: 'Clear zones visible around effective antimicrobials.',
        comparedToExpected: 'Results show range of effectiveness.',
        stepByStepPredictions: [
          'Bacteria grow on nutrient-rich agar',
          'Antimicrobials diffuse into agar',
          'Bacteria are killed or inhibited near disc',
          'Clear zone forms where no growth',
          'Larger zones indicate stronger effect'
        ],
        corrections: [],
        safetyWarnings: ['Never open contaminated plates', 'Dispose properly'],
        improvements: ['Test antibiotic resistance'],
        materialAnalysis: 'Microbiology supplies needed.',
        formulaValidation: 'Zone measurement principle correct.'
      }
    }
  ]
};

export const getTemplatesByCategory = (category: ExperimentCategory): ExperimentTemplate[] => {
  return experimentTemplates[category];
};

export const getTemplateById = (id: string): ExperimentTemplate | undefined => {
  for (const category of Object.values(experimentTemplates)) {
    const template = category.find(t => t.id === id);
    if (template) return template;
  }
  return undefined;
};

export const getAllTemplates = (): ExperimentTemplate[] => {
  return Object.values(experimentTemplates).flat();
};

export const getTemplatesByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced'): ExperimentTemplate[] => {
  return getAllTemplates().filter(t => t.difficulty === difficulty);
};