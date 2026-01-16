import { ExperimentCategory, ExperimentSuggestion } from '@/types/experiment';

export const experimentSuggestions: Record<ExperimentCategory, ExperimentSuggestion[]> = {
  biology: [
    {
      title: 'Plant Growth with Different Light Sources',
      description: 'Investigate how different colored lights affect plant growth and photosynthesis.',
      materials: ['3 small plants', 'Red LED', 'Blue LED', 'White LED', 'Measuring tape', 'Notebook'],
      steps: [
        'Place three identical plants in separate locations',
        'Expose each plant to different light: red, blue, and white',
        'Ensure equal watering and temperature for all plants',
        'Measure plant height daily for 2 weeks',
        'Record leaf color and overall health',
        'Compare growth rates and appearance'
      ],
      expectedResults: 'Blue light promotes vegetative growth while red light encourages flowering. White light provides balanced growth.',
      safetyNotes: 'Ensure proper electrical safety with LED lights. Avoid overwatering plants.'
    },
    {
      title: 'DNA Extraction from Strawberries',
      description: 'Extract visible DNA strands from strawberries using household items.',
      materials: ['Fresh strawberries', 'Dish soap', 'Salt', 'Water', 'Isopropyl alcohol', 'Ziplock bag', 'Coffee filter', 'Clear glass'],
      steps: [
        'Mix 1 tablespoon dish soap, 2 teaspoons salt in 1 cup water',
        'Place 2 strawberries in ziplock bag and mash thoroughly',
        'Add soap mixture to bag and gently mix for 2 minutes',
        'Filter mixture through coffee filter into glass',
        'Slowly pour cold isopropyl alcohol down side of glass',
        'Watch DNA precipitate at the alcohol-water boundary'
      ],
      expectedResults: 'White, stringy DNA strands will appear at the interface between the alcohol and strawberry mixture.',
      safetyNotes: 'Use 70% isopropyl alcohol. Avoid contact with eyes. Work in ventilated area.'
    },
    {
      title: 'Osmosis in Potato Cells',
      description: 'Observe osmosis by placing potato slices in different salt concentrations.',
      materials: ['Fresh potato', 'Salt', 'Water', 'Measuring cups', '5 bowls', 'Knife', 'Scale'],
      steps: [
        'Cut potato into 5 equal-sized strips',
        'Weigh and measure each strip',
        'Prepare solutions: pure water, 2%, 5%, 10%, 20% salt',
        'Place one strip in each solution',
        'Wait 24 hours',
        'Reweigh and measure strips, note texture changes'
      ],
      expectedResults: 'Strips in pure water absorb water and become rigid. Strips in high salt solutions lose water and become limp.',
      safetyNotes: 'Use care when cutting. Wash hands before and after handling food items.'
    }
  ],
  physics: [
    {
      title: 'Simple Pendulum Period Analysis',
      description: 'Measure how pendulum length affects its oscillation period.',
      materials: ['String', 'Weight (washer or small ball)', 'Stopwatch', 'Ruler', 'Protractor', 'Support stand'],
      steps: [
        'Attach weight to string and hang from support',
        'Start with 20cm string length',
        'Pull weight to 15-degree angle and release',
        'Time 10 complete oscillations, divide by 10',
        'Repeat 3 times and average the results',
        'Repeat experiment with lengths: 40cm, 60cm, 80cm, 100cm',
        'Plot period² vs length'
      ],
      expectedResults: 'Period squared is proportional to length. Graph should be linear. Period = 2π√(L/g)',
      safetyNotes: 'Ensure weight is secure. Use small swing angles. Stand clear of swinging pendulum.'
    },
    {
      title: 'Electromagnetic Induction Demonstration',
      description: 'Generate electricity by moving a magnet through a coil of wire.',
      materials: ['Strong neodymium magnet', 'Copper wire (50 feet)', 'LED or voltmeter', 'Cardboard tube', 'Wire strippers'],
      steps: [
        'Wrap copper wire tightly around cardboard tube (100+ turns)',
        'Leave wire ends free for connections',
        'Connect wire ends to LED or voltmeter',
        'Quickly push magnet through coil center',
        'Observe LED flash or voltage spike',
        'Try different speeds and directions'
      ],
      expectedResults: 'Moving the magnet generates voltage. Faster movement creates more voltage. Direction affects polarity.',
      safetyNotes: 'Strong magnets can pinch skin. Keep magnets away from electronics and credit cards.'
    },
    {
      title: 'Refraction and Lens Properties',
      description: 'Study how lenses bend light and create images.',
      materials: ['Convex lens', 'Light source (flashlight)', 'White screen/paper', 'Ruler', 'Dark room'],
      steps: [
        'Set up light source, lens, and screen in a line',
        'Start with screen far from lens',
        'Move screen until sharp image forms',
        'Measure: object distance, image distance, image size',
        'Repeat with different object distances',
        'Calculate focal length using 1/f = 1/do + 1/di',
        'Verify magnification = image size/object size'
      ],
      expectedResults: 'Focal length remains constant. Magnification increases as object moves closer to focal point.',
      safetyNotes: 'Never look directly at bright light through lens. Handle glass lenses carefully.'
    }
  ],
  chemistry: [
    {
      title: "Vinegar and Baking Soda Volcano Reaction",
      description: "Create a chemical reaction between an acid (vinegar) and a base (baking soda) to produce carbon dioxide gas, demonstrating acid-base reactions and gas production",
      materials: [
        "Baking soda (sodium bicarbonate) - 2 tablespoons",
        "White vinegar (acetic acid) - 100ml",
        "Food coloring (red or orange)",
        "Dish soap - 1 tablespoon",
        "Clear container or beaker",
        "Measuring spoons",
        "Tray to catch overflow",
        "Safety goggles"
      ],
      steps: [
        "Put on safety goggles and place the clear container on a tray",
        "Add 2 tablespoons of baking soda to the container",
        "Add 5-6 drops of red or orange food coloring to the baking soda",
        "Add 1 tablespoon of dish soap to create more foam",
        "In a separate container, measure 100ml of white vinegar",
        "Quickly pour the vinegar into the container with baking soda mixture",
        "Observe the immediate reaction - bubbling, foaming, and 'eruption'",
        "Measure the height of the foam produced and time how long the reaction lasts"
      ],
      expectedResults: "Upon mixing, an immediate fizzing reaction occurs as carbon dioxide gas is rapidly produced. The mixture will foam up and overflow like a volcano, with colored foam cascading down the sides. The reaction produces heat (exothermic), and bubbles of CO2 gas are visible. The reaction typically lasts 30-60 seconds.",
      safetyNotes: "Wear safety goggles to protect eyes from splashing. Perform on a tray or in a sink to contain overflow. Do not taste or ingest the mixture. Wash hands after handling materials. Non-toxic but can irritate skin.",
      formulas: [
        "NaHCO3 + CH3COOH → CH3COONa + H2O + CO2",
        "Sodium bicarbonate + Acetic acid → Sodium acetate + Water + Carbon dioxide"
      ]
    },
    {
      title: 'pH Indicators from Red Cabbage',
      description: 'Create a natural pH indicator and test various household substances.',
      materials: ['Red cabbage', 'Water', 'Pot', 'Strainer', 'Clear cups', 'Various household items (lemon juice, baking soda, vinegar, soap)'],
      steps: [
        'Chop red cabbage and boil in water for 10 minutes',
        'Strain liquid into container (this is your indicator)',
        'Pour indicator into multiple clear cups',
        'Add small amounts of test substances to separate cups',
        'Observe color changes',
        'Create pH color chart: red (acid) → purple (neutral) → green (base)'
      ],
      expectedResults: 'Acids turn indicator pink/red, bases turn it green/yellow, neutral stays purple. Different substances show different pH levels.',
      safetyNotes: 'Handle hot liquid carefully. Avoid mixing chemicals. Wash hands after handling test substances.'
    },
    {
      title: 'Endothermic Reaction: Instant Ice Pack',
      description: 'Observe temperature drop during dissolution of ammonium nitrate.',
      materials: ['Ammonium nitrate (cold pack or fertilizer)', 'Water', 'Thermometer', 'Beaker', 'Stirring rod'],
      steps: [
        'Measure 100ml water temperature (should be room temp)',
        'Record initial temperature',
        'Add 2 tablespoons ammonium nitrate',
        'Stir gently and continuously',
        'Monitor temperature drop',
        'Record lowest temperature reached',
        'Calculate energy absorbed'
      ],
      expectedResults: 'Temperature drops significantly (10-15°C). Solution absorbs heat from surroundings, demonstrating endothermic reaction.',
      safetyNotes: 'Wear gloves and safety glasses. Ammonium nitrate is an oxidizer. Use in ventilated area. Wash hands thoroughly.'
    },
    {
      title: 'Reaction Rate and Temperature',
      description: 'Investigate how temperature affects the rate of chemical reactions.',
      materials: ['Alka-Seltzer tablets', 'Water', 'Thermometer', 'Stopwatch', '3 identical cups', 'Ice', 'Hot plate'],
      steps: [
        'Prepare three water temperatures: cold (5°C), room temp (20°C), hot (40°C)',
        'Pour 200ml of each temperature into separate cups',
        'Measure exact temperatures',
        'Drop one whole tablet into each cup simultaneously',
        'Time how long until fizzing completely stops',
        'Record all times',
        'Repeat experiment twice more and average results'
      ],
      expectedResults: 'Reaction rate increases with temperature. Hot water dissolves tablet fastest, cold water slowest. Rate approximately doubles every 10°C.',
      safetyNotes: 'Handle hot water carefully. Avoid splashing. Do not ingest Alka-Seltzer tablets.'
    }
  ]
};

export function getSuggestionsByCategory(category: ExperimentCategory): ExperimentSuggestion[] {
  return experimentSuggestions[category] || [];
}

export function getRandomSuggestion(category: ExperimentCategory): ExperimentSuggestion {
  const suggestions = getSuggestionsByCategory(category);
  return suggestions[Math.floor(Math.random() * suggestions.length)];
}

// ==================== Infinite Mode Hint System ====================

interface DiscoveredItem {
  id: string;
  name: string;
  emoji: string;
  type: 'element' | 'compound' | 'physics' | 'biology' | 'discovery';
}

interface HintResult {
  item1: DiscoveredItem;
  item2: DiscoveredItem;
  resultName: string;
}

// Get hints based on discovered items and available combinations
export const getHints = (
  discoveries: DiscoveredItem[],
  combinations: Record<string, { name: string; emoji: string }>,
  maxHints: number = 3
): HintResult[] => {
  const hints: HintResult[] = [];
  const discoveredIds = new Set(discoveries.map(d => d.id));
  const discoveredNames = new Set(discoveries.map(d => d.name.toLowerCase()));
  
  // Find valid combinations from current discoveries that result in new items
  for (const item1 of discoveries) {
    for (const item2 of discoveries) {
      if (hints.length >= maxHints) break;
      
      // Try different key formats
      const keys = [
        `${item1.id}+${item2.id}`,
        `${item1.name.toLowerCase()}+${item2.name.toLowerCase()}`
      ];
      
      for (const key of keys) {
        const result = combinations[key];
        if (result) {
          const resultId = result.name.toLowerCase().replace(/\s+/g, '-');
          // Only suggest if the result hasn't been discovered yet
          if (!discoveredIds.has(resultId) && !discoveredNames.has(result.name.toLowerCase())) {
            // Check if this hint already exists
            const exists = hints.some(h => 
              (h.item1.id === item1.id && h.item2.id === item2.id) ||
              (h.item1.id === item2.id && h.item2.id === item1.id)
            );
            
            if (!exists) {
              hints.push({
                item1,
                item2,
                resultName: result.name
              });
              break;
            }
          }
        }
      }
    }
    if (hints.length >= maxHints) break;
  }
  
  return hints;
};

// Get a random hint from available combinations
export const getRandomHint = (
  discoveries: DiscoveredItem[],
  combinations: Record<string, { name: string; emoji: string }>
): HintResult | null => {
  const allHints = getHints(discoveries, combinations, 100);
  if (allHints.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * allHints.length);
  return allHints[randomIndex];
};

// Check how many undiscovered combinations are available
export const getUndiscoveredCount = (
  discoveries: DiscoveredItem[],
  combinations: Record<string, { name: string; emoji: string }>
): number => {
  const discoveredIds = new Set(discoveries.map(d => d.id));
  const discoveredNames = new Set(discoveries.map(d => d.name.toLowerCase()));
  let count = 0;
  const counted = new Set<string>();
  
  for (const item1 of discoveries) {
    for (const item2 of discoveries) {
      const keys = [
        `${item1.id}+${item2.id}`,
        `${item1.name.toLowerCase()}+${item2.name.toLowerCase()}`
      ];
      
      for (const key of keys) {
        const result = combinations[key];
        if (result) {
          const resultId = result.name.toLowerCase().replace(/\s+/g, '-');
          if (!discoveredIds.has(resultId) && !discoveredNames.has(result.name.toLowerCase())) {
            const sortedKey = [item1.id, item2.id].sort().join('+');
            if (!counted.has(sortedKey)) {
              counted.add(sortedKey);
              count++;
            }
          }
        }
      }
    }
  }
  
  return count;
};
