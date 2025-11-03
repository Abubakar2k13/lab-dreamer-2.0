export type BiologyCategory = 'organisms' | 'cells' | 'genetics' | 'anatomy' | 'ecology' | 'biochemistry';

export interface BiologyComponent {
  id: string;
  name: string;
  category: BiologyCategory;
  scientificName?: string;
  description: string;
  characteristics: string[];
  applications: string[];
  relatedProcesses: string[];
  imageUrl?: string;
}
