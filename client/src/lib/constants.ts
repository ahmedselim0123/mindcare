import type { Exercise, Badge } from "@shared/schema";

export const MOODS = [
  { id: "joyful", label: "Joyful", emoji: "😊", color: "from-yellow-200 to-orange-200" },
  { id: "calm", label: "Calm", emoji: "😌", color: "from-blue-200 to-cyan-200" },
  { id: "anxious", label: "Anxious", emoji: "😰", color: "from-purple-200 to-pink-200" },
  { id: "sad", label: "Sad", emoji: "😢", color: "from-indigo-200 to-blue-200" },
  { id: "energized", label: "Energized", emoji: "⚡", color: "from-green-200 to-teal-200" },
  { id: "neutral", label: "Neutral", emoji: "😐", color: "from-gray-200 to-slate-200" },
] as const;

export const EXERCISES: Exercise[] = [
  {
    id: "box-breathing",
    title: "Box Breathing",
    description: "4-4-4-4 breathing technique to reduce stress and anxiety",
    category: "breathing",
    duration: 240,
    difficulty: "beginner",
  },
  {
    id: "deep-breathing",
    title: "Deep Breathing",
    description: "Simple deep breathing exercise for instant calm",
    category: "breathing",
    duration: 180,
    difficulty: "beginner",
  },
  {
    id: "4-7-8-breathing",
    title: "4-7-8 Breathing",
    description: "Relaxing breath technique to help you fall asleep",
    category: "breathing",
    duration: 300,
    difficulty: "intermediate",
  },
  {
    id: "morning-meditation",
    title: "Morning Meditation",
    description: "Start your day with mindful presence",
    category: "meditation",
    duration: 600,
    difficulty: "beginner",
  },
  {
    id: "body-scan",
    title: "Body Scan Meditation",
    description: "Progressive relaxation through body awareness",
    category: "meditation",
    duration: 900,
    difficulty: "intermediate",
  },
  {
    id: "loving-kindness",
    title: "Loving Kindness",
    description: "Cultivate compassion for yourself and others",
    category: "meditation",
    duration: 720,
    difficulty: "intermediate",
  },
  {
    id: "daily-affirmations",
    title: "Daily Affirmations",
    description: "Positive statements to boost your mindset",
    category: "affirmations",
    duration: 180,
    difficulty: "beginner",
  },
  {
    id: "self-compassion",
    title: "Self-Compassion Practice",
    description: "Be kind to yourself with guided affirmations",
    category: "affirmations",
    duration: 240,
    difficulty: "beginner",
  },
];

export const BADGES: Badge[] = [
  {
    id: "first_journal",
    title: "First Steps",
    description: "Write your first journal entry",
    icon: "📝",
    requirement: "Write 1 journal entry",
  },
  {
    id: "week_streak",
    title: "Week Warrior",
    description: "Maintain a 7-day streak",
    icon: "🔥",
    requirement: "7-day streak",
  },
  {
    id: "month_streak",
    title: "Consistency Champion",
    description: "Maintain a 30-day streak",
    icon: "⭐",
    requirement: "30-day streak",
  },
  {
    id: "community_supporter",
    title: "Community Heart",
    description: "Share in the community",
    icon: "💝",
    requirement: "Share 1 post",
  },
  {
    id: "breathe_master",
    title: "Breath Master",
    description: "Complete 10 breathing exercises",
    icon: "🌬️",
    requirement: "10 breathing exercises",
  },
  {
    id: "meditation_guru",
    title: "Meditation Guru",
    description: "Complete 20 meditation sessions",
    icon: "🧘",
    requirement: "20 meditation sessions",
  },
  {
    id: "level_5",
    title: "Rising Star",
    description: "Reach level 5",
    icon: "🌟",
    requirement: "Level 5",
  },
  {
    id: "level_10",
    title: "Wellness Master",
    description: "Reach level 10",
    icon: "👑",
    requirement: "Level 10",
  },
];

export const JOURNAL_PROMPTS = [
  "What made you smile today?",
  "What are you grateful for right now?",
  "How are you feeling in this moment?",
  "What's one thing you learned about yourself today?",
  "Describe a moment of peace you experienced recently",
  "What would you tell your past self from a year ago?",
  "What are three things going well in your life?",
  "How did you show kindness today?",
  "What emotions are you experiencing right now?",
  "What do you need to let go of?",
];

export const WELLNESS_GOALS = [
  "Reduce anxiety and stress",
  "Improve sleep quality",
  "Build healthy habits",
  "Increase self-awareness",
  "Practice gratitude",
  "Develop emotional resilience",
  "Improve relationships",
  "Find inner peace",
  "Boost confidence",
  "Manage emotions better",
];

export const PERSONALITY_TYPES = [
  { id: "mindful", label: "Mindful", description: "You seek peace through present-moment awareness" },
  { id: "reflective", label: "Reflective", description: "You grow through deep self-examination" },
  { id: "social", label: "Social", description: "You thrive through connection with others" },
  { id: "structured", label: "Structured", description: "You find comfort in routines and plans" },
];
