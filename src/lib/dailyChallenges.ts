// Daily Challenges System
export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  targetCombinations: string[]; // The specific combinations to discover
  reward: {
    type: 'points' | 'badge' | 'title';
    value: number | string;
  };
  difficulty: 'easy' | 'medium' | 'hard';
  expiresAt: Date;
}

export interface ChallengeProgress {
  challengeId: string;
  completed: string[];
  isComplete: boolean;
  completedAt?: Date;
}

const CHALLENGE_STORAGE_KEY = 'daily-challenge-progress';
const LAST_CHALLENGE_DATE_KEY = 'daily-challenge-date';

// Pool of possible challenges
const challengePool: Omit<DailyChallenge, 'id' | 'expiresAt'>[] = [
  // Easy challenges
  {
    title: 'Basic Chemistry',
    description: 'Create Water, Salt, and Carbon Dioxide',
    targetCombinations: ['water', 'salt', 'carbon-dioxide'],
    reward: { type: 'points', value: 50 },
    difficulty: 'easy'
  },
  {
    title: 'Elemental Mastery',
    description: 'Create Rust, Ammonia, and Methane',
    targetCombinations: ['rust', 'ammonia', 'methane'],
    reward: { type: 'points', value: 50 },
    difficulty: 'easy'
  },
  {
    title: 'Physics Basics',
    description: 'Create Steam, Heat, and Electrolysis',
    targetCombinations: ['steam', 'heat', 'electrolysis'],
    reward: { type: 'points', value: 50 },
    difficulty: 'easy'
  },
  {
    title: 'Nature Study',
    description: 'Create Mud, Rain, and Cloud',
    targetCombinations: ['mud', 'rain', 'cloud'],
    reward: { type: 'points', value: 50 },
    difficulty: 'easy'
  },
  // Medium challenges
  {
    title: 'Material Science',
    description: 'Create Steel, Glass, and Diamond',
    targetCombinations: ['steel', 'glass', 'diamond'],
    reward: { type: 'points', value: 100 },
    difficulty: 'medium'
  },
  {
    title: 'Energy Explorer',
    description: 'Create Engine, Laser, and Plasma',
    targetCombinations: ['engine', 'laser', 'plasma'],
    reward: { type: 'points', value: 100 },
    difficulty: 'medium'
  },
  {
    title: 'Bio Lab',
    description: 'Create Tissue, Organ, and ATP',
    targetCombinations: ['tissue', 'organ', 'atp'],
    reward: { type: 'points', value: 100 },
    difficulty: 'medium'
  },
  {
    title: 'Weather Watcher',
    description: 'Create Lightning, Snow, and Rainbow',
    targetCombinations: ['lightning', 'snow', 'rainbow'],
    reward: { type: 'points', value: 100 },
    difficulty: 'medium'
  },
  // Hard challenges
  {
    title: 'Space Pioneer',
    description: 'Create Star, Black Hole, and Galaxy',
    targetCombinations: ['star', 'black-hole', 'galaxy'],
    reward: { type: 'badge', value: 'Space Pioneer' },
    difficulty: 'hard'
  },
  {
    title: 'Tech Innovator',
    description: 'Create Computer, Internet, and AI',
    targetCombinations: ['computer', 'internet', 'ai'],
    reward: { type: 'badge', value: 'Tech Pioneer' },
    difficulty: 'hard'
  },
  {
    title: 'Life Creator',
    description: 'Create Organism, Population, and Ecosystem',
    targetCombinations: ['organism', 'population', 'ecosystem'],
    reward: { type: 'badge', value: 'Life Creator' },
    difficulty: 'hard'
  },
  {
    title: 'Civilization Builder',
    description: 'Create Society, Science, and Discovery',
    targetCombinations: ['society', 'science', 'discovery'],
    reward: { type: 'badge', value: 'Civilization Builder' },
    difficulty: 'hard'
  }
];

// Generate a seeded random number based on date
const seededRandom = (seed: number): number => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Get today's date string for seeding
const getTodayString = (): string => {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
};

// Generate daily challenges based on today's date
export const getDailyChallenges = (): DailyChallenge[] => {
  const today = getTodayString();
  const seed = today.split('-').reduce((acc, val) => acc + parseInt(val), 0);
  
  // Select one challenge from each difficulty
  const easyPool = challengePool.filter(c => c.difficulty === 'easy');
  const mediumPool = challengePool.filter(c => c.difficulty === 'medium');
  const hardPool = challengePool.filter(c => c.difficulty === 'hard');
  
  const easyIndex = Math.floor(seededRandom(seed) * easyPool.length);
  const mediumIndex = Math.floor(seededRandom(seed + 1) * mediumPool.length);
  const hardIndex = Math.floor(seededRandom(seed + 2) * hardPool.length);
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  return [
    { ...easyPool[easyIndex], id: `easy-${today}`, expiresAt: tomorrow },
    { ...mediumPool[mediumIndex], id: `medium-${today}`, expiresAt: tomorrow },
    { ...hardPool[hardIndex], id: `hard-${today}`, expiresAt: tomorrow }
  ];
};

// Get saved challenge progress
export const getChallengeProgress = (): Record<string, ChallengeProgress> => {
  const lastDate = localStorage.getItem(LAST_CHALLENGE_DATE_KEY);
  const today = getTodayString();
  
  // Reset progress if it's a new day
  if (lastDate !== today) {
    localStorage.setItem(LAST_CHALLENGE_DATE_KEY, today);
    localStorage.removeItem(CHALLENGE_STORAGE_KEY);
    return {};
  }
  
  const saved = localStorage.getItem(CHALLENGE_STORAGE_KEY);
  return saved ? JSON.parse(saved) : {};
};

// Save challenge progress
export const saveChallengeProgress = (progress: Record<string, ChallengeProgress>) => {
  localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(progress));
};

// Check and update progress for a discovery
export const checkChallengeProgress = (
  discoveryId: string,
  challenges: DailyChallenge[],
  currentProgress: Record<string, ChallengeProgress>
): {
  updatedProgress: Record<string, ChallengeProgress>;
  completedChallenge: DailyChallenge | null;
} => {
  const updatedProgress = { ...currentProgress };
  let completedChallenge: DailyChallenge | null = null;
  
  const normalizedId = discoveryId.toLowerCase().replace(/\s+/g, '-');
  
  for (const challenge of challenges) {
    const progress = updatedProgress[challenge.id] || {
      challengeId: challenge.id,
      completed: [],
      isComplete: false
    };
    
    if (progress.isComplete) continue;
    
    // Check if this discovery is part of the challenge
    if (challenge.targetCombinations.includes(normalizedId) && !progress.completed.includes(normalizedId)) {
      progress.completed = [...progress.completed, normalizedId];
      
      // Check if challenge is now complete
      if (progress.completed.length === challenge.targetCombinations.length) {
        progress.isComplete = true;
        progress.completedAt = new Date();
        completedChallenge = challenge;
      }
      
      updatedProgress[challenge.id] = progress;
    }
  }
  
  return { updatedProgress, completedChallenge };
};

// Get time remaining until challenges reset
export const getTimeUntilReset = (): string => {
  const now = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hours}h ${minutes}m`;
};

// Calculate total points earned today
export const getTodayPoints = (
  challenges: DailyChallenge[],
  progress: Record<string, ChallengeProgress>
): number => {
  return challenges.reduce((total, challenge) => {
    const p = progress[challenge.id];
    if (p?.isComplete && challenge.reward.type === 'points') {
      return total + (challenge.reward.value as number);
    }
    return total;
  }, 0);
};
