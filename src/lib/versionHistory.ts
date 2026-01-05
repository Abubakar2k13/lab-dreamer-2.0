import { Experiment } from '@/types/experiment';

const VERSION_KEY_PREFIX = 'experiment-versions-';

export interface ExperimentVersion {
  id: string;
  experimentId: string;
  data: Experiment;
  timestamp: number;
  description: string;
}

export const versionHistory = {
  getVersions: (experimentId: string): ExperimentVersion[] => {
    try {
      const data = localStorage.getItem(`${VERSION_KEY_PREFIX}${experimentId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading versions:', error);
      return [];
    }
  },

  saveVersion: (experiment: Experiment, description: string = 'Auto-saved'): ExperimentVersion => {
    const versions = versionHistory.getVersions(experiment.id);
    const newVersion: ExperimentVersion = {
      id: Date.now().toString(),
      experimentId: experiment.id,
      data: { ...experiment },
      timestamp: Date.now(),
      description
    };
    
    // Keep only last 20 versions
    const updated = [...versions, newVersion].slice(-20);
    localStorage.setItem(`${VERSION_KEY_PREFIX}${experiment.id}`, JSON.stringify(updated));
    
    return newVersion;
  },

  revertToVersion: (versionId: string, experimentId: string): Experiment | null => {
    const versions = versionHistory.getVersions(experimentId);
    const version = versions.find(v => v.id === versionId);
    return version ? version.data : null;
  },

  deleteVersionHistory: (experimentId: string): void => {
    localStorage.removeItem(`${VERSION_KEY_PREFIX}${experimentId}`);
  }
};

