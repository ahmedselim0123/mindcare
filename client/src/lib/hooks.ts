import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "./queryClient";
import type { User, MoodEntry, JournalEntry, ChatMessage, CommunityPost, Achievement, ExerciseCompletion, Exercise } from "@shared/schema";
import { EXERCISES } from "./constants";

// User hooks
export function useUser(userId: string | null) {
  return useQuery<User>({
    queryKey: ["/api/user", userId],
    enabled: !!userId,
  });
}

export function useCreateUser() {
  return useMutation({
    mutationFn: async (data: { displayName: string; username: string; personalityType?: string; wellnessGoals?: string[] }) => {
      const res = await apiRequest("POST", "/api/user", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
    },
  });
}

export function useUpdateUser(userId: string) {
  return useMutation({
    mutationFn: async (updates: Partial<User>) => {
      const res = await apiRequest("PATCH", `/api/user/${userId}`, updates);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user", userId] });
    },
  });
}

// Mood hooks
export function useMoods(userId: string | null) {
  return useQuery<MoodEntry[]>({
    queryKey: ["/api/moods", userId],
    queryFn: async () => {
      const response = await fetch(`/api/moods/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch moods");
      return response.json();
    },
    enabled: !!userId,
  });
}

export function useCreateMood() {
  return useMutation({
    mutationFn: async (data: { userId: string; mood: string; intensity: number; note?: string }) => {
      const res = await apiRequest("POST", "/api/moods", data);
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/moods", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["/api/gamification", variables.userId] });
    },
  });
}

// Journal hooks
export function useJournalEntries(userId: string | null) {
  return useQuery<JournalEntry[]>({
    queryKey: ["/api/journal", userId],
    queryFn: async () => {
      const response = await fetch(`/api/journal/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch journal entries");
      return response.json();
    },
    enabled: !!userId,
  });
}

export function useCreateJournalEntry() {
  return useMutation({
    mutationFn: async (data: { userId: string; title?: string; content: string; prompt?: string; mood?: string }) => {
      const res = await apiRequest("POST", "/api/journal", data);
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["/api/gamification", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["/api/achievements", variables.userId] });
    },
  });
}

// Chat hooks
export function useChatMessages(userId: string | null) {
  return useQuery<ChatMessage[]>({
    queryKey: ["/api/chat", userId],
    queryFn: async () => {
      const response = await fetch(`/api/chat/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch chat messages");
      return response.json();
    },
    enabled: !!userId,
  });
}

export function useSendChatMessage() {
  return useMutation({
    mutationFn: async (data: { userId: string; content: string }) => {
      const res = await apiRequest("POST", "/api/chat", { ...data, role: "user" });
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["/api/gamification", variables.userId] });
    },
  });
}

// Community hooks
export function useCommunityPosts(category?: string) {
  return useQuery<CommunityPost[]>({
    queryKey: ["/api/community", category],
    queryFn: async () => {
      const url = category ? `/api/community?category=${category}` : "/api/community";
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch community posts");
      return response.json();
    },
  });
}

export function useCreateCommunityPost() {
  return useMutation({
    mutationFn: async (data: { userId: string; content: string; category: string; anonymous?: boolean }) => {
      const res = await apiRequest("POST", "/api/community", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/community"] });
    },
  });
}

export function useReactToPost() {
  return useMutation({
    mutationFn: async (postId: string) => {
      const res = await apiRequest("POST", `/api/community/${postId}/react`, {});
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/community"] });
    },
  });
}

// Exercise hooks
export function useExercises() {
  return useQuery<Exercise[]>({
    queryKey: ["/exercises"],
    queryFn: () => Promise.resolve(EXERCISES),
  });
}

export function useExerciseCompletions(userId: string | null) {
  return useQuery<ExerciseCompletion[]>({
    queryKey: ["/api/exercises", userId, "completions"],
    queryFn: async () => {
      const response = await fetch(`/api/exercises/${userId}/completions`);
      if (!response.ok) throw new Error("Failed to fetch exercise completions");
      return response.json();
    },
    enabled: !!userId,
  });
}

export function useCompleteExercise() {
  return useMutation({
    mutationFn: async (data: { userId: string; exerciseId: string; duration?: number }) => {
      const res = await apiRequest("POST", "/api/exercises/complete", data);
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/exercises", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["/api/gamification", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["/api/achievements", variables.userId] });
    },
  });
}

// Achievement hooks
export function useAchievements(userId: string | null) {
  return useQuery<Achievement[]>({
    queryKey: ["/api/achievements", userId],
    queryFn: async () => {
      const response = await fetch(`/api/achievements/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch achievements");
      return response.json();
    },
    enabled: !!userId,
  });
}

// Gamification hooks
export function useGamificationStats(userId: string | null) {
  return useQuery<{
    level: number;
    totalXP: number;
    xpForNextLevel: number;
    currentStreak: number;
    bestStreak: number;
    achievements: string[];
  }>({
    queryKey: ["/api/gamification", userId],
    queryFn: async () => {
      const response = await fetch(`/api/gamification/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch gamification stats");
      return response.json();
    },
    enabled: !!userId,
  });
}
