export interface Achievement {
  id: string;
  name: string;
  description: string;
  emoji: string;
  requirement: number;
  type: 'discoveries' | 'combinations' | 'category' | 'special';
  category?: string;
  unlocked?: boolean;
  unlockedAt?: string;
}

export const achievements: Achievement[] = [
  // Discovery milestones
  { id: 'first-discovery', name: 'First Discovery', description: 'Make your first discovery', emoji: '🎉', requirement: 1, type: 'discoveries' },
  { id: 'curious-mind', name: 'Curious Mind', description: 'Discover 5 new elements', emoji: '🧐', requirement: 5, type: 'discoveries' },
  { id: 'scientist', name: 'Scientist', description: 'Discover 10 new elements', emoji: '🔬', requirement: 10, type: 'discoveries' },
  { id: 'researcher', name: 'Researcher', description: 'Discover 25 new elements', emoji: '📚', requirement: 25, type: 'discoveries' },
  { id: 'professor', name: 'Professor', description: 'Discover 50 new elements', emoji: '🎓', requirement: 50, type: 'discoveries' },
  { id: 'genius', name: 'Genius', description: 'Discover 100 new elements', emoji: '🧠', requirement: 100, type: 'discoveries' },
  { id: 'mastermind', name: 'Mastermind', description: 'Discover 150 new elements', emoji: '🏆', requirement: 150, type: 'discoveries' },
  
  // Combination milestones
  { id: 'mixer', name: 'Mixer', description: 'Perform 10 combinations', emoji: '🔄', requirement: 10, type: 'combinations' },
  { id: 'experimenter', name: 'Experimenter', description: 'Perform 50 combinations', emoji: '⚗️', requirement: 50, type: 'combinations' },
  { id: 'alchemist', name: 'Alchemist', description: 'Perform 100 combinations', emoji: '✨', requirement: 100, type: 'combinations' },
  { id: 'mad-scientist', name: 'Mad Scientist', description: 'Perform 250 combinations', emoji: '🤪', requirement: 250, type: 'combinations' },
  
  // Special discoveries
  { id: 'space-explorer', name: 'Space Explorer', description: 'Discover a Star', emoji: '⭐', requirement: 1, type: 'special', category: 'star' },
  { id: 'cosmologist', name: 'Cosmologist', description: 'Discover a Galaxy', emoji: '🌌', requirement: 1, type: 'special', category: 'galaxy' },
  { id: 'life-creator', name: 'Life Creator', description: 'Discover an Organism', emoji: '🧬', requirement: 1, type: 'special', category: 'organism' },
  { id: 'tech-pioneer', name: 'Tech Pioneer', description: 'Discover AI', emoji: '🤖', requirement: 1, type: 'special', category: 'ai' },
  { id: 'universe-master', name: 'Universe Master', description: 'Discover the Universe', emoji: '🌌✨', requirement: 1, type: 'special', category: 'universe' },
  { id: 'diamond-hands', name: 'Diamond Hands', description: 'Discover a Diamond', emoji: '💎', requirement: 1, type: 'special', category: 'diamond' },
  { id: 'explosive-personality', name: 'Explosive Personality', description: 'Create an Explosion', emoji: '💥', requirement: 1, type: 'special', category: 'explosion' },
  { id: 'rocket-scientist', name: 'Rocket Scientist', description: 'Build a Rocket', emoji: '🚀', requirement: 1, type: 'special', category: 'rocket' },
];

const ACHIEVEMENTS_KEY = 'infinite-mode-achievements';
const STATS_KEY = 'infinite-mode-stats';

export interface GameStats {
  totalCombinations: number;
  totalDiscoveries: number;
  specialDiscoveries: string[];
}

export const getGameStats = (): GameStats => {
  const saved = localStorage.getItem(STATS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    totalCombinations: 0,
    totalDiscoveries: 0,
    specialDiscoveries: []
  };
};

export const saveGameStats = (stats: GameStats) => {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const getUnlockedAchievements = (): Achievement[] => {
  const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
};

export const saveAchievement = (achievement: Achievement): void => {
  const unlocked = getUnlockedAchievements();
  if (!unlocked.find(a => a.id === achievement.id)) {
    unlocked.push({ ...achievement, unlocked: true, unlockedAt: new Date().toISOString() });
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlocked));
  }
};

export const checkAchievements = (stats: GameStats, discoveries: string[]): Achievement[] => {
  const unlocked = getUnlockedAchievements();
  const newlyUnlocked: Achievement[] = [];

  for (const achievement of achievements) {
    if (unlocked.find(a => a.id === achievement.id)) continue;

    let shouldUnlock = false;

    switch (achievement.type) {
      case 'discoveries':
        shouldUnlock = stats.totalDiscoveries >= achievement.requirement;
        break;
      case 'combinations':
        shouldUnlock = stats.totalCombinations >= achievement.requirement;
        break;
      case 'special':
        if (achievement.category) {
          shouldUnlock = discoveries.some(d => 
            d.toLowerCase().includes(achievement.category!)
          );
        }
        break;
    }

    if (shouldUnlock) {
      saveAchievement(achievement);
      newlyUnlocked.push(achievement);
    }
  }

  return newlyUnlocked;
};

export const getAchievementProgress = (): { unlocked: number; total: number; percentage: number } => {
  const unlocked = getUnlockedAchievements();
  const total = achievements.length;
  return {
    unlocked: unlocked.length,
    total,
    percentage: Math.round((unlocked.length / total) * 100)
  };
};
