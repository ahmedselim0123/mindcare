# CalmCompanion

An AI-powered mental health and wellness companion app designed with emotional safety, soft aesthetics, and spiritual calmness at its core.

## Overview

CalmCompanion is a comprehensive mental wellness platform that combines AI-powered emotional support, mood tracking, journaling, gamification, community features, and self-care exercises in a calming, supportive interface.

## Design Philosophy

- **Emotional Safety First**: Nurturing, supportive interactions with privacy-conscious design
- **Soft & Approachable**: Rounded corners, gentle gradients (soft blues, purples, pastels), breathing motion
- **Privacy-Conscious**: Visual reinforcement of anonymity in community features
- **Growth-Oriented**: Visual metaphors of growth (plants, sunrise, waves)

## Tech Stack

### Frontend
- React + TypeScript
- Tailwind CSS with custom design tokens
- Framer Motion for smooth animations
- Recharts for mood visualization
- Wouter for routing
- React Query for data fetching
- Shadcn UI component library

### Backend
- Express.js
- OpenAI GPT-5 for AI companion chat
- In-memory storage (MemStorage)

## Features

### 1. Onboarding Flow
- Multi-step personality assessment
- Initial mood check-in
- Wellness goals selection
- Smooth progress indicators

### 2. Home Dashboard
- Daily mood summary with large emoji display
- Quick action cards for main features
- Streak tracking and gamification metrics
- XP progress visualization
- Recent activity feed
- Daily inspirational quotes

### 3. AI Chat Companion
- Empathy-focused conversational UI
- GPT-5 powered responses
- Suggested conversation prompts
- Typing indicators
- Glassmorphic message bubbles

### 4. Mood Tracker
- Interactive mood timeline visualization
- Mood logging with intensity slider
- Weekly/monthly/quarterly views
- Emoji-based mood selection
- Optional notes for context

### 5. Journaling
- Distraction-free writing experience
- Guided prompts for inspiration
- Mood tagging
- Previous entries archive
- Minimal, calming interface

### 6. Gamification Dashboard
- Level progression system
- XP tracking and visualization
- Daily streak counter
- Achievement badges with unlock requirements
- Stats overview

### 7. Anonymous Community
- Safe space for sharing experiences
- Category filtering (Support, Progress, Wins)
- Anonymous posting with pastel avatars
- Reaction system (hearts, support)
- Moderation indicators

### 8. Self-Care Exercises
- Breathing exercises with animated guidance
- Meditation sessions
- Affirmations practice
- Difficulty levels and duration info
- Interactive breathing visualization

### 9. Profile & Wellness Plan
- User stats and achievements
- Wellness goals management
- AI-powered recommendations
- Progress tracking

## Color Palette

### Light Mode
- Background: Soft sky blue (220 40% 98%)
- Primary: Purple gradient (270 60% 65%)
- Accent: Cyan blue (200 50% 88%)
- Cards: White with 70% opacity + backdrop blur

### Dark Mode
- Background: Deep navy (240 20% 12%)
- Primary: Lighter purple (270 60% 70%)
- Accent: Darker cyan (200 45% 25%)
- Cards: Dark with backdrop blur

## Animations

- **Breathe**: 3s infinite scale animation for calming elements
- **Float**: 6s infinite vertical motion for hero elements
- **Pulse-soft**: 2s infinite opacity pulse
- **Fade-in**: 0.4s entrance animation
- **Scale-in**: 0.3s scale entrance

## Data Models

- **Users**: Profile, gamification stats, wellness goals
- **Mood Entries**: Mood type, intensity, notes, timestamp
- **Journal Entries**: Content, optional title, mood tag
- **Chat Messages**: User/AI conversations
- **Community Posts**: Anonymous posts with categories
- **Achievements**: Unlocked badges
- **Exercise Completions**: Tracking self-care practice

## API Routes (Backend Implementation in Progress)

- `/api/chat` - AI companion conversations
- `/api/moods` - Mood entry CRUD
- `/api/journal` - Journal entry CRUD
- `/api/community` - Community posts CRUD
- `/api/user/profile` - User profile management
- `/api/gamification` - XP, streaks, badges
- `/api/exercises` - Exercise library and completions

## Development Guidelines

### Design Tokens
All colors, spacing, and typography are configured in:
- `client/src/index.css` - CSS custom properties
- `tailwind.config.ts` - Tailwind theme extensions

### Component Architecture
- Reusable shadcn components in `client/src/components/ui/`
- Page components in `client/src/pages/`
- Shared constants in `client/src/lib/constants.ts`
- Theme management via ThemeProvider context

### Routing
- Bottom navigation for mobile
- Onboarding flow for first-time users
- Protected routes after onboarding completion

## Current Status

✅ **Phase 1 Complete**: Schema & Frontend
- All data models defined
- Complete design system implemented
- All 9 main screens built with exceptional polish
- Animations and micro-interactions
- Responsive mobile-first design
- Dark mode support

🚧 **Phase 2 In Progress**: Backend Implementation
- API routes setup
- OpenAI integration
- Storage layer implementation

⏳ **Phase 3 Planned**: Integration & Testing
- Connect frontend to backend
- Loading states and error handling
- End-to-end testing

## Notes

- All mock data will be replaced with real API integration
- AI chat currently uses placeholder responses
- Gamification logic will be server-side
- Community moderation to be implemented
