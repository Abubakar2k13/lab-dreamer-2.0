export type PhysicsCategory = 'forces' | 'energy' | 'motion' | 'circuits' | 'electromagnetism' | 'optics' | 'thermodynamics';

export interface PhysicsComponent {
  id: string;
  name: string;
  category: PhysicsCategory;
  symbol?: string;
  description: string;
  properties: PhysicsProperty[];
  applications: string[];
  formulas: string[];
  units?: string;
  icon?: string;
}

export interface PhysicsProperty {
  name: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
  unit: string;
}
