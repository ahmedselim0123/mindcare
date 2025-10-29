import { 
  type User, 
  type InsertUser,
  type MoodEntry,
  type InsertMoodEntry,
  type JournalEntry,
  type InsertJournalEntry,
  type ChatMessage,
  type InsertChatMessage,
  type CommunityPost,
  type InsertCommunityPost,
  type Achievement,
  type InsertAchievement,
  type ExerciseCompletion,
  type InsertExerciseCompletion,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Mood entry methods
  getMoodEntries(userId: string, limit?: number): Promise<MoodEntry[]>;
  createMoodEntry(entry: InsertMoodEntry): Promise<MoodEntry>;
  
  // Journal entry methods
  getJournalEntries(userId: string): Promise<JournalEntry[]>;
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  
  // Chat message methods
  getChatMessages(userId: string, limit?: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Community post methods
  getCommunityPosts(category?: string, limit?: number): Promise<CommunityPost[]>;
  createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost>;
  reactToPost(postId: string): Promise<CommunityPost | undefined>;
  
  // Achievement methods
  getUserAchievements(userId: string): Promise<Achievement[]>;
  unlockAchievement(achievement: InsertAchievement): Promise<Achievement>;
  
  // Exercise completion methods
  getExerciseCompletions(userId: string): Promise<ExerciseCompletion[]>;
  createExerciseCompletion(completion: InsertExerciseCompletion): Promise<ExerciseCompletion>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private moodEntries: Map<string, MoodEntry>;
  private journalEntries: Map<string, JournalEntry>;
  private chatMessages: Map<string, ChatMessage>;
  private communityPosts: Map<string, CommunityPost>;
  private achievements: Map<string, Achievement>;
  private exerciseCompletions: Map<string, ExerciseCompletion>;

  constructor() {
    this.users = new Map();
    this.moodEntries = new Map();
    this.journalEntries = new Map();
    this.chatMessages = new Map();
    this.communityPosts = new Map();
    this.achievements = new Map();
    this.exerciseCompletions = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const now = new Date();
    const user: User = { 
      ...insertUser,
      personalityType: insertUser.personalityType ?? null,
      wellnessGoals: insertUser.wellnessGoals ?? null,
      id,
      joinedAt: now,
      currentStreak: 0,
      bestStreak: 0,
      totalXP: 0,
      level: 1,
      onboardingComplete: true,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Mood entry methods
  async getMoodEntries(userId: string, limit = 100): Promise<MoodEntry[]> {
    return Array.from(this.moodEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createMoodEntry(insertEntry: InsertMoodEntry): Promise<MoodEntry> {
    const id = randomUUID();
    const entry: MoodEntry = {
      ...insertEntry,
      note: insertEntry.note ?? null,
      id,
      createdAt: new Date(),
    };
    this.moodEntries.set(id, entry);
    return entry;
  }

  // Journal entry methods
  async getJournalEntries(userId: string): Promise<JournalEntry[]> {
    return Array.from(this.journalEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createJournalEntry(insertEntry: InsertJournalEntry): Promise<JournalEntry> {
    const id = randomUUID();
    const entry: JournalEntry = {
      ...insertEntry,
      title: insertEntry.title ?? null,
      prompt: insertEntry.prompt ?? null,
      mood: insertEntry.mood ?? null,
      id,
      createdAt: new Date(),
    };
    this.journalEntries.set(id, entry);
    return entry;
  }

  // Chat message methods
  async getChatMessages(userId: string, limit = 50): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.userId === userId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
      .slice(-limit);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  // Community post methods
  async getCommunityPosts(category?: string, limit = 50): Promise<CommunityPost[]> {
    let posts = Array.from(this.communityPosts.values());
    
    if (category) {
      posts = posts.filter(post => post.category === category);
    }
    
    return posts
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createCommunityPost(insertPost: InsertCommunityPost): Promise<CommunityPost> {
    const id = randomUUID();
    const post: CommunityPost = {
      ...insertPost,
      anonymous: insertPost.anonymous ?? true,
      id,
      reactions: 0,
      createdAt: new Date(),
    };
    this.communityPosts.set(id, post);
    return post;
  }

  async reactToPost(postId: string): Promise<CommunityPost | undefined> {
    const post = this.communityPosts.get(postId);
    if (!post) return undefined;
    
    const updatedPost = { ...post, reactions: post.reactions + 1 };
    this.communityPosts.set(postId, updatedPost);
    return updatedPost;
  }

  // Achievement methods
  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values())
      .filter(achievement => achievement.userId === userId)
      .sort((a, b) => b.unlockedAt.getTime() - a.unlockedAt.getTime());
  }

  async unlockAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = {
      ...insertAchievement,
      id,
      unlockedAt: new Date(),
    };
    this.achievements.set(id, achievement);
    return achievement;
  }

  // Exercise completion methods
  async getExerciseCompletions(userId: string): Promise<ExerciseCompletion[]> {
    return Array.from(this.exerciseCompletions.values())
      .filter(completion => completion.userId === userId)
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
  }

  async createExerciseCompletion(insertCompletion: InsertExerciseCompletion): Promise<ExerciseCompletion> {
    const id = randomUUID();
    const completion: ExerciseCompletion = {
      ...insertCompletion,
      duration: insertCompletion.duration ?? null,
      id,
      completedAt: new Date(),
    };
    this.exerciseCompletions.set(id, completion);
    return completion;
  }
}

export const storage = new MemStorage();
