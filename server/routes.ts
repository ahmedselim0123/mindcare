import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAIResponse } from "./openai";
import { calculateXP, calculateLevel, getXPForNextLevel, checkBadgeUnlock } from "./gamification";
import { 
  insertUserSchema,
  insertMoodEntrySchema,
  insertJournalEntrySchema,
  insertChatMessageSchema,
  insertCommunityPostSchema,
  insertExerciseCompletionSchema,
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // User routes
  app.post("/api/user", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/user/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/user/:id", async (req, res) => {
    try {
      const updatedUser = await storage.updateUser(req.params.id, req.body);
      if (!updatedUser) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(updatedUser);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mood entry routes
  app.get("/api/moods/:userId", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const moods = await storage.getMoodEntries(req.params.userId, limit);
      res.json(moods);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/moods", async (req, res) => {
    try {
      const moodData = insertMoodEntrySchema.parse(req.body);
      const mood = await storage.createMoodEntry(moodData);
      
      // Award XP and update user
      const user = await storage.getUser(moodData.userId);
      if (user) {
        const xp = calculateXP("mood_entry");
        const newTotalXP = user.totalXP + xp;
        const newLevel = calculateLevel(newTotalXP);
        
        await storage.updateUser(user.id, {
          totalXP: newTotalXP,
          level: newLevel,
        });
      }
      
      res.json(mood);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Journal entry routes
  app.get("/api/journal/:userId", async (req, res) => {
    try {
      const entries = await storage.getJournalEntries(req.params.userId);
      res.json(entries);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/journal", async (req, res) => {
    try {
      const journalData = insertJournalEntrySchema.parse(req.body);
      const entry = await storage.createJournalEntry(journalData);
      
      // Award XP and check for badge unlock
      const user = await storage.getUser(journalData.userId);
      if (user) {
        const xp = calculateXP("journal_entry");
        const newTotalXP = user.totalXP + xp;
        const newLevel = calculateLevel(newTotalXP);
        
        await storage.updateUser(user.id, {
          totalXP: newTotalXP,
          level: newLevel,
        });
        
        // Check for first journal badge
        const journalCount = (await storage.getJournalEntries(user.id)).length;
        const userAchievements = await storage.getUserAchievements(user.id);
        const hasFirstJournalBadge = userAchievements.some(a => a.badgeId === "first_journal");
        
        if (journalCount === 1 && !hasFirstJournalBadge) {
          await storage.unlockAchievement({
            userId: user.id,
            badgeId: "first_journal",
          });
        }
      }
      
      res.json(entry);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Chat routes
  app.get("/api/chat/:userId", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const messages = await storage.getChatMessages(req.params.userId, limit);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const messageData = insertChatMessageSchema.parse(req.body);
      
      // Save user message
      const userMessage = await storage.createChatMessage(messageData);
      
      // Get conversation history
      const history = await storage.getChatMessages(messageData.userId, 10);
      const conversationHistory = history.map(msg => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      }));
      
      // Get AI response
      const aiResponse = await getAIResponse(messageData.content, conversationHistory);
      
      // Save AI message
      const aiMessage = await storage.createChatMessage({
        userId: messageData.userId,
        role: "assistant",
        content: aiResponse.message,
      });
      
      // Award XP
      const user = await storage.getUser(messageData.userId);
      if (user) {
        const xp = calculateXP("chat_message");
        const newTotalXP = user.totalXP + xp;
        const newLevel = calculateLevel(newTotalXP);
        
        await storage.updateUser(user.id, {
          totalXP: newTotalXP,
          level: newLevel,
        });
      }
      
      res.json({ userMessage, aiMessage });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Community routes
  app.get("/api/community", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const posts = await storage.getCommunityPosts(category, limit);
      res.json(posts);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/community", async (req, res) => {
    try {
      const postData = insertCommunityPostSchema.parse(req.body);
      const post = await storage.createCommunityPost(postData);
      
      // Award XP and check for badge
      const user = await storage.getUser(postData.userId);
      if (user) {
        const xp = calculateXP("community_post");
        const newTotalXP = user.totalXP + xp;
        const newLevel = calculateLevel(newTotalXP);
        
        await storage.updateUser(user.id, {
          totalXP: newTotalXP,
          level: newLevel,
        });
        
        // Check for community supporter badge
        const userPosts = (await storage.getCommunityPosts()).filter(p => p.userId === user.id);
        const userAchievements = await storage.getUserAchievements(user.id);
        const hasCommunityBadge = userAchievements.some(a => a.badgeId === "community_supporter");
        
        if (userPosts.length === 1 && !hasCommunityBadge) {
          await storage.unlockAchievement({
            userId: user.id,
            badgeId: "community_supporter",
          });
        }
      }
      
      res.json(post);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/community/:postId/react", async (req, res) => {
    try {
      const post = await storage.reactToPost(req.params.postId);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.json(post);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Exercise routes
  app.get("/api/exercises/:userId/completions", async (req, res) => {
    try {
      const completions = await storage.getExerciseCompletions(req.params.userId);
      res.json(completions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/exercises/complete", async (req, res) => {
    try {
      const completionData = insertExerciseCompletionSchema.parse(req.body);
      const completion = await storage.createExerciseCompletion(completionData);
      
      // Award XP based on exercise type
      const user = await storage.getUser(completionData.userId);
      if (user) {
        let action = "exercise_breathing";
        if (completionData.exerciseId.includes("meditation")) {
          action = "exercise_meditation";
        } else if (completionData.exerciseId.includes("affirmation")) {
          action = "exercise_affirmations";
        }
        
        const xp = calculateXP(action);
        const newTotalXP = user.totalXP + xp;
        const newLevel = calculateLevel(newTotalXP);
        
        await storage.updateUser(user.id, {
          totalXP: newTotalXP,
          level: newLevel,
        });
        
        // Check for exercise badges
        const allCompletions = await storage.getExerciseCompletions(user.id);
        const breathingCount = allCompletions.filter(c => c.exerciseId.includes("breathing")).length;
        const meditationCount = allCompletions.filter(c => c.exerciseId.includes("meditation")).length;
        const userAchievements = await storage.getUserAchievements(user.id);
        
        if (breathingCount >= 10 && !userAchievements.some(a => a.badgeId === "breathe_master")) {
          await storage.unlockAchievement({
            userId: user.id,
            badgeId: "breathe_master",
          });
        }
        
        if (meditationCount >= 20 && !userAchievements.some(a => a.badgeId === "meditation_guru")) {
          await storage.unlockAchievement({
            userId: user.id,
            badgeId: "meditation_guru",
          });
        }
      }
      
      res.json(completion);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Achievement routes
  app.get("/api/achievements/:userId", async (req, res) => {
    try {
      const achievements = await storage.getUserAchievements(req.params.userId);
      res.json(achievements);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Gamification stats route
  app.get("/api/gamification/:userId", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const xpForNext = getXPForNextLevel(user.level);
      const achievements = await storage.getUserAchievements(user.id);
      
      res.json({
        level: user.level,
        totalXP: user.totalXP,
        xpForNextLevel: xpForNext,
        currentStreak: user.currentStreak,
        bestStreak: user.bestStreak,
        achievements: achievements.map(a => a.badgeId),
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
