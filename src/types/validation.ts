export interface ExperimentValidation {
  isFeasible: boolean;
  safetyLevel: 'safe' | 'caution' | 'dangerous';
  scientificAccuracy: number;
  actualOutcome: string;
  comparedToExpected: string;
  stepByStepPredictions: string[];
  corrections: string[];
  safetyWarnings: string[];
  improvements: string[];
  materialAnalysis: string;
  formulaValidation: string;
}
