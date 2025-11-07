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
      id: 'chem-sodium-water',
      title: 'Alkali Metal Reactivity Demonstration',
      category: 'chemistry',
      difficulty: 'advanced',
      duration: '20 minutes',
      ageRange: '16-18 years',
      learningObjectives: [
        'Observe highly exothermic reactions',
        'Understand alkali metal reactivity trends',
        'Practice advanced safety protocols'
      ],
      description: 'Safely demonstrate the vigorous reaction between alkali metals and water under controlled conditions (teacher demonstration only).',
      materials: [
        'Small piece of sodium metal (5mm cube)',
        'Large glass trough with water',
        'Safety screen',
        'Tongs',
        'Mineral oil for storage',
        'Universal indicator solution',
        'Safety goggles and gloves'
      ],
      steps: [
        'Set up demonstration area with safety screen between students and trough.',
        'Fill large glass trough with water and add universal indicator.',
        'Ensure all students are wearing safety goggles and are at safe distance.',
        'Using tongs, remove small sodium piece from mineral oil and dry with paper.',
        'Drop sodium into water from safe distance behind safety screen.',
        'Observe violent reaction: fizzing, heat production, hydrogen gas release, and flame.',
        'Note color change of indicator showing production of sodium hydroxide (base).',
        'Wait for reaction to complete before approaching trough.'
      ],
      expectedResults: 'Sodium reacts violently with water, producing hydrogen gas (visible bubbles and flame), sodium hydroxide (indicator turns blue/purple), and significant heat. The sodium piece melts and moves rapidly across water surface.',
      safetyNotes: 'TEACHER DEMONSTRATION ONLY. Use safety screen. All observers must wear goggles. Keep fire extinguisher nearby. Use only small amounts of sodium. Never allow student contact with alkali metals.',
      formulas: ['2Na + 2H₂O → 2NaOH + H₂ + heat', 'ΔH = -368 kJ/mol'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'caution',
        scientificAccuracy: 98,
        actualOutcome: 'Vigorous exothermic reaction produces hydrogen gas, sodium hydroxide solution, and significant heat. May ignite hydrogen gas creating flame.',
        comparedToExpected: 'Reaction is more violent than many expect - emphasizing need for safety precautions.',
        stepByStepPredictions: [
          'Sodium immediately begins reacting upon water contact',
          'Heat from reaction melts sodium (melting point 98°C)',
          'Hydrogen gas bubbles form and may ignite',
          'Sodium hydroxide dissolves making solution strongly basic',
          'Reaction completes within 30-60 seconds'
        ],
        corrections: [],
        safetyWarnings: [
          'NEVER perform without proper safety equipment',
          'Use only minimal amounts of sodium',
          'Ensure adequate ventilation',
          'Keep water source nearby for emergency',
          'Students must maintain safe distance'
        ],
        improvements: [
          'Compare with lithium (less reactive) for trend analysis',
          'Collect and test hydrogen gas separately',
          'Measure temperature increase quantitatively'
        ],
        materialAnalysis: 'Sodium metal is highly reactive and must be stored under mineral oil. Requires specialized handling and disposal protocols.',
        formulaValidation: 'Balanced equation correctly shows 2:1 sodium to water ratio. Enthalpy change accurately reflects highly exothermic nature of reaction.'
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
    }
  ],
  physics: [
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
        'Analyze relationship between length and period',
        'Practice data collection and graphing'
      ],
      description: 'Investigate the relationship between pendulum length and period of oscillation to experimentally determine gravitational acceleration.',
      materials: [
        'String or thread (1 meter)',
        'Metal washers or small masses (50-100g)',
        'Stopwatch or timer',
        'Meter stick',
        'Protractor',
        'Support stand or doorframe',
        'Graph paper or computer for plotting'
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
      expectedResults: 'Period squared is directly proportional to length. Graph shows linear relationship with slope ≈ 4.0 s²/m. Calculated gravitational acceleration should be close to 9.8 m/s².',
      safetyNotes: 'Ensure mass is securely attached. Keep clear of swinging pendulum. Use area where dropped mass cannot cause injury.',
      formulas: ['T = 2π√(L/g)', 'T² = (4π²/g)L', 'g = 4π²L/T²'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 94,
        actualOutcome: 'Linear T² vs L relationship confirmed. Experimental g values typically range from 9.5-10.1 m/s² depending on measurement precision.',
        comparedToExpected: 'Results closely match theoretical predictions. Small deviations due to air resistance and measurement uncertainty.',
        stepByStepPredictions: [
          'Longer pendulums have longer periods',
          'Period independent of mass (for small angles)',
          'Period independent of amplitude (for small angles)',
          'T² vs L graph is linear through origin',
          'Slope yields gravitational acceleration'
        ],
        corrections: [],
        safetyWarnings: ['Secure mass firmly', 'Use small angles only', 'Clear area of obstacles'],
        improvements: [
          'Use photogate timer for better precision',
          'Test with different masses to verify independence',
          'Calculate percent error compared to accepted g value',
          'Investigate effect of large angles'
        ],
        materialAnalysis: 'Simple household materials sufficient. Any dense mass works. String should be non-elastic.',
        formulaValidation: 'Period formula derived from energy conservation and small angle approximation. Linearized equation allows easy determination of g from slope.'
      }
    },
    {
      id: 'phys-lens-1',
      title: 'Converging Lens and Image Formation',
      category: 'physics',
      difficulty: 'intermediate',
      duration: '50 minutes',
      ageRange: '15-18 years',
      learningObjectives: [
        'Understand real and virtual images',
        'Apply thin lens equation',
        'Measure focal length experimentally',
        'Investigate magnification'
      ],
      description: 'Explore image formation by converging lenses using various object distances and verify the thin lens equation.',
      materials: [
        'Converging lens (focal length 10-20cm)',
        'Optical bench or meter stick',
        'Object (small illuminated arrow or LED)',
        'White screen',
        'Lens holder',
        'Ruler or measuring tape',
        'Dark room or dim lighting'
      ],
      steps: [
        'Set up optical bench with object holder, lens holder, and screen in line.',
        'Place bright object at one end of bench.',
        'Position lens approximately 2 focal lengths from object.',
        'Move screen until sharp inverted image appears.',
        'Measure object distance (u) and image distance (v) from lens center.',
        'Measure object and image heights to calculate magnification.',
        'Repeat for object distances: 3f, 2f, 1.5f, 1.2f, where f is focal length.',
        'For each position, calculate 1/u + 1/v and compare to 1/f.',
        'Try to form image with object at focal point and closer than focal point.'
      ],
      expectedResults: 'Real inverted images form when object is beyond focal point. Image is same size as object when both are at 2f. No real image forms when object is at f or closer. Thin lens equation 1/f = 1/u + 1/v is verified for all cases.',
      safetyNotes: 'Do not use direct sunlight with lens (fire hazard). Handle glass lenses carefully. Keep electrical components away from water.',
      formulas: ['1/f = 1/u + 1/v', 'm = v/u = h_i/h_o', 'Power (P) = 1/f (in meters)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 97,
        actualOutcome: 'Clear demonstration of image formation. Thin lens equation verified within experimental error (typically <5%).',
        comparedToExpected: 'Results match ray optics predictions. Real images observed beyond focal point, virtual images closer than focal point.',
        stepByStepPredictions: [
          'Object beyond 2f produces smaller, inverted real image',
          'Object at 2f produces same-size, inverted real image',
          'Object between f and 2f produces larger, inverted real image',
          'Object at f produces no image (parallel rays)',
          'Object closer than f produces magnified, upright virtual image',
          'Thin lens equation holds for all real image positions'
        ],
        corrections: [],
        safetyWarnings: ['Never use direct sunlight through lens', 'Handle glass carefully', 'Ensure stable setup to prevent falls'],
        improvements: [
          'Plot 1/v vs 1/u graph (should be linear)',
          'Determine focal length from multiple methods',
          'Investigate chromatic aberration',
          'Compare with diverging lens behavior'
        ],
        materialAnalysis: 'Convex lens can be obtained from old cameras or ordered from science suppliers. LED provides bright point source. Optical bench aids precise measurements.',
        formulaValidation: 'Thin lens equation derived from paraxial ray approximation and is fundamental to geometric optics. Magnification formula follows from similar triangles.'
      }
    },
    {
      id: 'phys-electric-motor',
      title: 'Simple DC Motor Construction',
      category: 'physics',
      difficulty: 'intermediate',
      duration: '60 minutes',
      ageRange: '13-16 years',
      learningObjectives: [
        'Understand electromagnetic induction',
        'Apply Lorentz force principle',
        'Build functional electric motor',
        'Investigate factors affecting motor speed'
      ],
      description: 'Build a simple DC motor using wire coils and permanent magnets to demonstrate the conversion of electrical energy to mechanical energy.',
      materials: [
        'Insulated copper wire (1 meter, 24-26 gauge)',
        'AA battery (1.5V)',
        'Two safety pins',
        'Small neodymium magnets (2)',
        'Battery holder or tape',
        'Sandpaper or knife',
        'Cork or clay for base'
      ],
      steps: [
        'Wrap copper wire around battery 10-15 times to form coil, leaving 5cm leads on each end.',
        'Remove coil carefully and wrap wire ends around coil to secure shape.',
        'Sand insulation completely off one wire end. On other end, sand only top half of insulation.',
        'Insert safety pins into cork/clay base on each side of battery.',
        'Place battery between pins and position coil so ends rest in safety pin loops.',
        'Position magnets directly under coil, poles facing up.',
        'Give coil gentle spin to start - it should continue rotating.',
        'Observe direction of rotation and speed.',
        'Test effect of: more battery voltage, stronger magnets, more coil turns.'
      ],
      expectedResults: 'Coil spins continuously when powered. Half-sanded wire acts as commutator, breaking circuit during half rotation. Stronger magnets and more voltage increase speed. Rotation direction reverses if magnet polarity or current direction reversed.',
      safetyNotes: 'Battery and wire may become warm with extended use - allow cooling periods. Use fresh batteries only. Adult supervision recommended when using knife for sanding.',
      formulas: ['F = BIL (Lorentz force)', 'τ = NIAB (Torque)', 'P = IV (Electrical power)', 'ε = -dΦ/dt (Induced EMF)'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 93,
        actualOutcome: 'Functional DC motor demonstrating energy conversion. Rotation speed depends on magnetic field strength, current, and number of coil turns.',
        comparedToExpected: 'Motor operates as predicted. Half-sanded commutator successfully creates discontinuous contact.',
        stepByStepPredictions: [
          'Current flows through coil creating magnetic field',
          'Magnetic field interacts with permanent magnet field',
          'Lorentz force causes rotational torque on coil',
          'Half-sanded commutator breaks circuit at vertical position',
          'Momentum carries coil through de-energized half-rotation',
          'Current resumes as bare wire contacts pin, continuing rotation'
        ],
        corrections: [],
        safetyWarnings: ['Monitor battery and wire temperature', 'Use insulated wire only', 'Keep magnets away from electronic devices'],
        improvements: [
          'Add multiple coils for smoother operation',
          'Construct proper commutator with split ring',
          'Measure rotational speed with tachometer',
          'Calculate efficiency comparing electrical and mechanical power',
          'Attach load to measure torque'
        ],
        materialAnalysis: 'All materials are common and inexpensive. Neodymium magnets provide strong field in small size. Safety pins serve as low-friction bearings.',
        formulaValidation: 'Lorentz force equation correctly describes force on current-carrying wire in magnetic field. Torque formula accounts for multiple turns and coil area.'
      }
    }
  ],
  biology: [
    {
      id: 'bio-osmosis-1',
      title: 'Osmosis in Plant Cells with Potato Cylinders',
      category: 'biology',
      difficulty: 'beginner',
      duration: '90 minutes (including 60 min observation)',
      ageRange: '12-16 years',
      learningObjectives: [
        'Understand osmosis and water potential',
        'Observe turgidity and plasmolysis',
        'Calculate percentage mass change',
        'Relate cell structure to function'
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
        'Prepare six salt/sugar solutions: 0% (distilled water), 0.2%, 0.4%, 0.6%, 0.8%, 1.0%.',
        'Label six beakers with concentrations and pour 50ml of each solution.',
        'Cut 6 potato cylinders using cork borer, each 5cm long.',
        'Blot cylinders dry and measure mass of each to 0.01g. Record initial masses.',
        'Place one cylinder in each beaker, ensuring fully submerged.',
        'Leave for 60 minutes.',
        'Remove cylinders, blot dry, and measure final mass of each.',
        'Calculate percentage mass change: [(final-initial)/initial] × 100',
        'Plot graph of concentration vs. percentage mass change.'
      ],
      expectedResults: 'Cylinders in dilute solutions gain mass (water enters by osmosis). Cylinders in concentrated solutions lose mass (water exits). Graph shows negative correlation. Zero mass change point indicates isotonic concentration.',
      safetyNotes: 'Use caution with cork borer and knives. Wash hands after handling potatoes. Clean all equipment after use.',
      formulas: ['% change = [(final mass - initial mass) / initial mass] × 100', 'Water potential (Ψ) = Ψs + Ψp'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 96,
        actualOutcome: 'Clear demonstration of osmosis. Mass changes correlate with solution concentration. Students can determine isotonic point where net osmosis is zero.',
        comparedToExpected: 'Results closely match predictions. Slight variations due to potato variety and cell membrane integrity.',
        stepByStepPredictions: [
          'In hypotonic solutions, water enters potato cells by osmosis',
          'Cells become turgid, increasing mass',
          'In hypertonic solutions, water leaves cells',
          'Cells become plasmolyzed, decreasing mass',
          'Isotonic solution shows minimal mass change',
          'Graph intersection with x-axis indicates potato cell sap concentration'
        ],
        corrections: [],
        safetyWarnings: ['Adult supervision for cutting', 'Ensure cork borer is sharp to avoid slipping'],
        improvements: [
          'Use microscope to observe plasmolysis',
          'Test multiple vegetables for comparison',
          'Measure length changes as well as mass',
          'Calculate water potential values',
          'Investigate temperature effects'
        ],
        materialAnalysis: 'Potatoes are ideal as cells are large and tissue is uniform. All materials are household items. Balance accuracy affects precision.',
        formulaValidation: 'Percentage change formula is standard for comparing relative changes. Water potential equation combines solute and pressure components correctly.'
      }
    },
    {
      id: 'bio-photosynthesis',
      title: 'Rate of Photosynthesis Using Elodea',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '45 minutes',
      ageRange: '14-18 years',
      learningObjectives: [
        'Measure photosynthetic rate',
        'Investigate limiting factors',
        'Understand light-dependent reactions',
        'Practice quantitative data collection'
      ],
      description: 'Measure the rate of photosynthesis in aquatic plants by counting oxygen bubbles produced under different light intensities.',
      materials: [
        'Elodea or pondweed sprigs (3-4)',
        'Large beaker or glass container',
        'Lamp with adjustable position',
        'Funnel',
        'Test tube',
        'Sodium bicarbonate (baking soda)',
        'Water',
        'Ruler',
        'Stopwatch',
        'Thermometer'
      ],
      steps: [
        'Fill beaker with water and dissolve 1/2 teaspoon baking soda (CO₂ source).',
        'Place several Elodea sprigs in beaker with cut ends pointing up.',
        'Place inverted funnel over plants with stem above water level.',
        'Fill test tube with water and invert over funnel stem.',
        'Position lamp 10cm from beaker. Allow 5 minutes for plant to adjust.',
        'Count oxygen bubbles rising from cut stems for 1 minute. Repeat 3 times.',
        'Move lamp to 20cm, 30cm, 40cm distances and repeat counting.',
        'Monitor water temperature throughout (should remain constant).',
        'Plot graph of bubble rate vs. light distance.'
      ],
      expectedResults: 'Bubble production rate decreases as lamp distance increases (inverse square law). Rate is highest closest to light source. Graph shows exponential decrease. Temperature increase may also affect rate.',
      safetyNotes: 'Lamp may become hot - do not touch during experiment. Ensure electrical safety around water. Use LED lamp to minimize heating.',
      formulas: ['6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂', 'Light intensity ∝ 1/distance²', 'Rate of photosynthesis = bubbles per minute'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 92,
        actualOutcome: 'Bubble production provides measurable indicator of photosynthetic rate. Light intensity significantly affects rate, demonstrating limiting factor principle.',
        comparedToExpected: 'Clear relationship between light and photosynthetic rate. Bubble counting may have variability but trend is evident.',
        stepByStepPredictions: [
          'Light energy drives photosynthesis in chloroplasts',
          'Water is split producing oxygen gas',
          'Oxygen dissolves in water and forms bubbles at cut ends',
          'Higher light intensity increases rate up to saturation point',
          'Rate decreases with distance following inverse square law',
          'Temperature and CO₂ may also limit rate'
        ],
        corrections: [],
        safetyWarnings: ['Keep lamp away from water', 'Monitor temperature', 'Use care with glass equipment'],
        improvements: [
          'Collect oxygen gas in graduated tube for volume measurement',
          'Test different CO₂ concentrations',
          'Investigate temperature effects',
          'Use light meter for precise intensity measurement',
          'Test different wavelengths of light',
          'Calculate rate per gram of plant tissue'
        ],
        materialAnalysis: 'Elodea is ideal as it photosynthesizes rapidly and produces visible bubbles. Baking soda provides sufficient CO₂. Fresh, healthy plants are essential.',
        formulaValidation: 'Photosynthesis equation correctly represents overall process. Inverse square law applies to light intensity from point source.'
      }
    },
    {
      id: 'bio-enzyme-catalase',
      title: 'Catalase Enzyme Activity and Substrate Concentration',
      category: 'biology',
      difficulty: 'intermediate',
      duration: '50 minutes',
      ageRange: '15-18 years',
      learningObjectives: [
        'Understand enzyme function and specificity',
        'Investigate effect of substrate concentration',
        'Measure reaction rate',
        'Analyze enzyme kinetics'
      ],
      description: 'Investigate how catalase enzyme from liver breaks down hydrogen peroxide at different substrate concentrations, measuring oxygen production.',
      materials: [
        'Fresh liver (chicken or beef, 20g)',
        'Hydrogen peroxide 3% (50ml)',
        'Distilled water',
        'Blender or mortar and pestle',
        'Filter paper or cheesecloth',
        'Test tubes (5)',
        'Measuring cylinders',
        'Stopwatch',
        'Ruler',
        'Dish soap (1 drop per tube)'
      ],
      steps: [
        'Blend liver with 50ml water to create enzyme solution. Filter to remove solids.',
        'Prepare hydrogen peroxide dilutions: 3%, 2%, 1%, 0.5%, 0.25% in labeled test tubes.',
        'Add one drop of dish soap to each tube (helps visualize oxygen as foam).',
        'Add 2ml enzyme solution to first tube and immediately start timer.',
        'Measure foam height at 1 minute. Record value.',
        'Repeat for each concentration, using fresh enzyme solution each time.',
        'Plot graph of foam height (reaction rate) vs. substrate concentration.',
        'Calculate initial rate of reaction for each concentration.'
      ],
      expectedResults: 'Higher hydrogen peroxide concentrations produce more oxygen (taller foam) initially. Reaction rate increases with substrate concentration but may level off at high concentrations (enzyme saturation). Graph shows hyperbolic curve characteristic of Michaelis-Menten kinetics.',
      safetyNotes: 'Wear safety goggles and gloves. Handle hydrogen peroxide with care - it can bleach skin and clothing. Wash hands after handling liver. Dispose of biological waste properly.',
      formulas: ['2H₂O₂ → 2H₂O + O₂ (catalase enzyme)', 'v = Vmax[S] / (Km + [S]) (Michaelis-Menten)', 'Initial rate = Δ[product] / Δtime'],
      preValidation: {
        isFeasible: true,
        safetyLevel: 'safe',
        scientificAccuracy: 95,
        actualOutcome: 'Clear demonstration of enzyme activity. Foam height correlates with reaction rate. Substrate concentration significantly affects rate up to saturation point.',
        comparedToExpected: 'Results match enzyme kinetics theory. Hyperbolic relationship observed between substrate concentration and rate.',
        stepByStepPredictions: [
          'Catalase enzyme binds to hydrogen peroxide substrate',
          'Enzyme-substrate complex forms',
          'Hydrogen peroxide is broken down into water and oxygen',
          'Oxygen gas creates foam with dish soap',
          'Higher substrate concentration increases collision frequency',
          'At high concentrations, all enzyme active sites occupied (saturation)',
          'Rate plateaus when enzyme is saturated'
        ],
        corrections: [],
        safetyWarnings: ['Handle hydrogen peroxide carefully', 'Use gloves when handling liver', 'Ensure good ventilation'],
        improvements: [
          'Test effect of temperature on enzyme activity',
          'Investigate pH effects',
          'Add enzyme inhibitors to demonstrate competitive inhibition',
          'Use oxygen sensor for quantitative measurement',
          'Calculate Vmax and Km from data',
          'Compare catalase activity in different tissues'
        ],
        materialAnalysis: 'Liver is rich source of catalase enzyme. Fresh tissue essential for high activity. Hydrogen peroxide is common household item. Dish soap makes oxygen visible.',
        formulaValidation: 'Catalase reaction equation correctly shows decomposition. Michaelis-Menten equation is fundamental model of enzyme kinetics accurately describing saturation behavior.'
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
