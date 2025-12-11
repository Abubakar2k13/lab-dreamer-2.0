import { Experiment } from '@/types/experiment';

const STORAGE_KEY = 'scientific-experiments';

export const storage = {
  getExperiments: (): Experiment[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading experiments:', error);
      return [];
    }
  },

  saveExperiments: (experiments: Experiment[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(experiments));
    } catch (error) {
      console.error('Error saving experiments:', error);
    }
  },

  addExperiment: (experiment: Experiment): Experiment[] => {
    const experiments = storage.getExperiments();
    const updated = [...experiments, experiment];
    storage.saveExperiments(updated);
    return updated;
  },

  deleteExperiment: (id: string): Experiment[] => {
    const experiments = storage.getExperiments();
    const updated = experiments.filter(exp => exp.id !== id);
    storage.saveExperiments(updated);
    return updated;
  },

  updateExperiment: (id: string, updates: Partial<Experiment>): Experiment[] => {
    const experiments = storage.getExperiments();
    const updated = experiments.map(exp => 
      exp.id === id ? { ...exp, ...updates } : exp
    );
    storage.saveExperiments(updated);
    return updated;
  },

  toggleFavorite: (id: string): Experiment[] => {
    const experiments = storage.getExperiments();
    const updated = experiments.map(exp => 
      exp.id === id ? { ...exp, isFavorite: !exp.isFavorite } : exp
    );
    storage.saveExperiments(updated);
    return updated;
  },

  toggleBookmark: (id: string): Experiment[] => {
    const experiments = storage.getExperiments();
    const updated = experiments.map(exp => 
      exp.id === id ? { ...exp, isBookmarked: !exp.isBookmarked } : exp
    );
    storage.saveExperiments(updated);
    return updated;
  },

  getFavorites: (): Experiment[] => {
    return storage.getExperiments().filter(exp => exp.isFavorite);
  },

  getBookmarked: (): Experiment[] => {
    return storage.getExperiments().filter(exp => exp.isBookmarked);
  }
};
