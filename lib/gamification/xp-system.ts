// XP and leveling system

export interface LevelInfo {
  level: number;
  currentXp: number;
  xpForNextLevel: number;
  xpForCurrentLevel: number;
  progress: number; // 0-100
}

// XP required for each level (exponential growth)
export function xpRequiredForLevel(level: number): number {
  // Formula: level^2 * 100
  // Level 1: 100 XP
  // Level 2: 400 XP
  // Level 3: 900 XP
  // etc.
  return Math.floor(Math.pow(level, 2) * 100);
}

// Calculate total XP needed to reach a level
export function totalXpForLevel(level: number): number {
  let total = 0;
  for (let i = 1; i <= level; i++) {
    total += xpRequiredForLevel(i);
  }
  return total;
}

// Get level info from total XP
export function getLevelInfo(totalXp: number): LevelInfo {
  let level = 1;
  let xpRemaining = totalXp;

  // Find current level
  while (xpRemaining >= xpRequiredForLevel(level + 1)) {
    xpRemaining -= xpRequiredForLevel(level + 1);
    level++;
  }

  const xpForCurrentLevel = xpRequiredForLevel(level);
  const xpForNextLevel = xpRequiredForLevel(level + 1);
  const progress = (xpRemaining / xpForNextLevel) * 100;

  return {
    level,
    currentXp: xpRemaining,
    xpForNextLevel,
    xpForCurrentLevel,
    progress,
  };
}

// Calculate XP rewards based on performance
export interface PerformanceMetrics {
  accuracy: number;      // 0-100
  duration: number;      // seconds
  notesPlayed: number;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  firstTime: boolean;    // First time completing
}

export function calculateXpReward(metrics: PerformanceMetrics): number {
  let baseXp = 10;

  // Difficulty multiplier
  const difficultyMultiplier = {
    BEGINNER: 1,
    INTERMEDIATE: 1.5,
    ADVANCED: 2,
  }[metrics.difficulty];

  // Accuracy bonus (50-100% = 1x-2x multiplier)
  const accuracyMultiplier = 1 + (metrics.accuracy / 100);

  // Duration bonus (more practice = more XP, capped at 5 minutes)
  const durationBonus = Math.min(metrics.duration / 60, 5) * 2;

  // First-time completion bonus
  const firstTimeBonus = metrics.firstTime ? 20 : 0;

  const totalXp = Math.floor(
    (baseXp * difficultyMultiplier * accuracyMultiplier) +
    durationBonus +
    firstTimeBonus
  );

  return Math.max(totalXp, 5); // Minimum 5 XP
}

// Streak system
export function calculateStreakXp(streakDays: number): number {
  if (streakDays < 3) return 0;
  if (streakDays < 7) return 10;
  if (streakDays < 14) return 25;
  if (streakDays < 30) return 50;
  return 100; // 30+ days
}

export function shouldUpdateStreak(lastPractice: Date | null): {
  shouldIncrement: boolean;
  shouldReset: boolean;
} {
  if (!lastPractice) {
    return { shouldIncrement: true, shouldReset: false };
  }

  const now = new Date();
  const hoursSinceLastPractice = (now.getTime() - lastPractice.getTime()) / (1000 * 60 * 60);

  // Reset if more than 48 hours
  if (hoursSinceLastPractice > 48) {
    return { shouldIncrement: false, shouldReset: true };
  }

  // Increment if more than 20 hours (new day)
  if (hoursSinceLastPractice > 20) {
    return { shouldIncrement: true, shouldReset: false };
  }

  // Same day, no change
  return { shouldIncrement: false, shouldReset: false };
}

// Achievement unlock criteria
export interface AchievementCriteria {
  type: 'streak' | 'xp' | 'lessons_completed' | 'practice_time' | 'accuracy';
  value: number;
}

export function checkAchievementUnlock(
  criteria: AchievementCriteria,
  userStats: {
    streak?: number;
    xp?: number;
    lessonsCompleted?: number;
    totalPracticeTime?: number;
    averageAccuracy?: number;
  }
): boolean {
  switch (criteria.type) {
    case 'streak':
      return (userStats.streak || 0) >= criteria.value;
    case 'xp':
      return (userStats.xp || 0) >= criteria.value;
    case 'lessons_completed':
      return (userStats.lessonsCompleted || 0) >= criteria.value;
    case 'practice_time':
      return (userStats.totalPracticeTime || 0) >= criteria.value;
    case 'accuracy':
      return (userStats.averageAccuracy || 0) >= criteria.value;
    default:
      return false;
  }
}
