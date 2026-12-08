export type ExperimentCategory = 'biology' | 'physics' | 'chemistry';

export interface Experiment {
  id: string;
  title: string;
  category: ExperimentCategory;
  description: string;
  materials: string[];
  steps: string[];
  expectedResults: string;
  safetyNotes?: string;
  formulas?: string[];
  createdAt: number;
  validation?: unknown; // AI validation results
  isFavorite?: boolean;
  isBookmarked?: boolean;
}

export interface ExperimentSuggestion {
  title: string;
  description: string;
  materials: string[];
  steps: string[];
  expectedResults: string;
  safetyNotes?: string;
  formulas?: string[];
}
