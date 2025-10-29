// Gamification logic for XP, levels, and streaks

export function calculateXP(action: string): number {
  const xpValues: Record<string, number> = {
    mood_entry: 30,
    journal_entry: 50,
    chat_message: 10,
    community_post: 40,
    exercise_breathing: 30,
    exercise_meditation: 50,
    exercise_affirmations: 20,
    daily_login: 10,
  };
  
  return xpValues[action] || 0;
}

export function calculateLevel(totalXP: number): number {
  // Level progression: Level 1 = 0 XP, Level 2 = 100 XP, Level 3 = 300 XP, etc.
  // Formula: XP required = level^2 * 100
  let level = 1;
  let xpRequired = 0;
  
  while (xpRequired <= totalXP) {
    level++;
    xpRequired = level * level * 100;
  }
  
  return level - 1;
}

export function getXPForNextLevel(currentLevel: number): number {
  const nextLevel = currentLevel + 1;
  return nextLevel * nextLevel * 100;
}

export function checkBadgeUnlock(
  badgeId: string, 
  stats: {
    journalCount: number;
    currentStreak: number;
    communityPosts: number;
    exerciseCompletions: { breathing: number; meditation: number };
    level: number;
  }
): boolean {
  const requirements: Record<string, () => boolean> = {
    first_journal: () => stats.journalCount >= 1,
    week_streak: () => stats.currentStreak >= 7,
    month_streak: () => stats.currentStreak >= 30,
    community_supporter: () => stats.communityPosts >= 1,
    breathe_master: () => stats.exerciseCompletions.breathing >= 10,
    meditation_guru: () => stats.exerciseCompletions.meditation >= 20,
    level_5: () => stats.level >= 5,
    level_10: () => stats.level >= 10,
  };
  
  return requirements[badgeId]?.() || false;
}

export function updateStreak(lastActivityDate: Date | null, currentDate: Date): {
  currentStreak: number;
  bestStreak: number;
  shouldUpdate: boolean;
} {
  if (!lastActivityDate) {
    return {
      currentStreak: 1,
      bestStreak: 1,
      shouldUpdate: true,
    };
  }
  
  const daysDiff = Math.floor(
    (currentDate.getTime() - lastActivityDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  if (daysDiff === 0) {
    // Same day, no streak update
    return {
      currentStreak: 0,
      bestStreak: 0,
      shouldUpdate: false,
    };
  } else if (daysDiff === 1) {
    // Consecutive day, increment streak
    return {
      currentStreak: 1,
      bestStreak: 0,
      shouldUpdate: true,
    };
  } else {
    // Streak broken, reset to 1
    return {
      currentStreak: 1,
      bestStreak: 0,
      shouldUpdate: true,
    };
  }
}
