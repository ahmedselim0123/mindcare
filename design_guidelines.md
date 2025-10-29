# CalmCompanion Design Guidelines

## Design Philosophy
**Inspiration**: Headspace's soft animations, Calm's immersion, Finch's gamified care, Stoic's clean journaling. Prioritize emotional safety and spiritual calmness over clinical aesthetics.

**Core Principles**:
1. Emotional Safety First - nurturing, supportive interactions
2. Soft & Approachable - rounded corners, gentle gradients, breathing motion
3. Privacy-Conscious - visual reinforcement of anonymity
4. Growth-Oriented - visual metaphors (growing plants, sunrise, waves)

---

## Typography & Tone

**Fonts**:
- Primary: 'DM Sans' (headers/UI) - soft, modern, friendly
- Secondary: 'Inter' (body/data) - clean readability

**Scale**:
- Hero: 2.5rem/600 | Headers: 1.75rem/500 | Cards: 1.125rem/500
- Body: 1rem/400/1.6 line-height | Micro: 0.875rem/400

**Voice**: Warm, conversational, first-person ("Your journey", "How are you feeling?")

---

## Layout & Spacing

**Spacing**: Tailwind units - 2, 3, 4, 6, 8, 12, 16
- Padding: p-4, p-6, p-8 | Sections: py-12, py-16 | Gaps: gap-4, gap-6

**Containers**: Max-width 1280px, mobile-first with px-4, breakpoints at 640/768/1024/1280px

**Border Radius**: Cards (rounded-3xl/24px), Buttons (rounded-2xl/16px), Inputs (rounded-xl/12px), Icons (rounded-full)

---

## Visual System

### Glassmorphism
- **Cards**: `bg-white/70 backdrop-blur-[20px] border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.08)]`
- **Modals**: `backdrop-blur-[40px]` with darker overlay
- **Navigation**: Backdrop-blur with soft shadow

### Gradients
**Mood Backgrounds** (top to bottom):
- Calm: Blue → lavender | Energized: Peach → coral
- Reflective: Purple → indigo | Neutral: Sage → sky blue

**Accents** (CTAs/progress): Purple → blue (primary), Green → teal (success)

---

## Components

### Navigation
**Mobile**: Bottom tab (5 icons), glassmorphic bg, active = icon+label+gradient, inactive = gray/low opacity
**Web**: Left sidebar 280px, collapsible, logo top, profile bottom

### Cards
- **Mood**: rounded-3xl, gradient bg, emoji + label + timestamp
- **Progress**: Streak count, animated XP bar, plant visual
- **Journal**: Minimal, timestamp + preview, tap-to-expand
- **Exercise**: 16:9 thumbnail, title, duration, soft shadow hover

### Buttons
- **Primary**: Gradient (purple→blue), white text, rounded-2xl, py-3 px-8, shadow
- **Secondary**: Outline, transparent, border, hover fills gradient
- **Icon**: Circular, glassmorphic, icon only

### Forms
- **Input**: rounded-xl, glassmorphic, inner shadow, focus glow
- **Mood Selector**: Horizontal emoji slider, selected = scale + glow
- **Sliders**: Gradient track, circular thumb with shadow

### Data Viz
- **Mood Graph**: Curved line, gradient fill, emoji data points, 7/30/90-day toggles
- **XP Bar**: Rounded ends, gradient fill, animated, percentage overlay
- **Streak**: Large number + icon, pulse on milestones, current vs. best

### AI Chat
- **User**: Right-aligned, purple gradient, rounded except bottom-right
- **AI**: Left-aligned, glassmorphic, rounded except bottom-left
- **Typing**: Three pulsing dots | **Input**: Fixed bottom, glassmorphic, voice + send icons

### Community
- **Post**: Anonymous pastel avatar, text, reactions (heart/support), rounded-3xl
- **Safety**: "Anonymous" badge, "Moderated" icon, "Safe Space" green label

### Gamification
- **Badges**: Illustrated, circular, gradient borders, locked = grayscale
- **Level**: Circular progress ring around avatar
- **Rewards**: Confetti, soft bounce, gradient shimmer

---

## Animations (300-400ms ease-in-out)

**Micro-Interactions**:
- Breathing Motion: Scale 1.0→1.02, 3s loop
- Mood Select: Scale up + glow
- Streak Update: Count-up + confetti
- Journal Save: Checkmark + expanding circle
- AI Response: Typing → fade-in from bottom
- Breathing Exercise: Concentric circles (4-7-8 rhythm)
- Plant Growth: Gradual height + leaf appearance

**Transitions**: Page = fade + 20px upward slide

**Loading**: Shimmer gradient (skeletons), circular gradient spinner, smooth % fills

---

## Key Screens

### 1. Onboarding (3-4 screens)
- Welcome: Large illustration (sunrise/plant, 60% viewport), hero headline, gradient CTA
- Quiz: One Q/screen, 2x3 emoji grid, progress dots
- Mood: Emotion wheel, "How are you feeling?"
- Permissions: Cards explaining notifications, etc.

### 2. Home Dashboard
- Header: Greeting + date + bell
- Hero: Today's mood (gradient, large emoji)
- Quick Actions: 4 cards (Journal/Chat/Breathing/Community)
- Progress: Streak + XP + level
- Recent Activity: Scrollable timeline
- Daily Quote: Glassmorphic card

### 3. AI Chat
- Full-screen: Pulsing AI avatar, "Your Companion"
- Suggested Prompts: Bubble buttons above input
- History: Chronological + timestamps
- Input: Bottom-fixed, voice/text toggle

### 4. Mood Tracker
- Graph: 7-day curved line, emoji markers
- Calendar: Monthly grid, emoji per day
- Insights: Pattern visualization ("Best on Wednesdays")
- Filters: Week/Month/Quarter

### 5. Journal
- Minimal editor: UI hidden until typing
- Prompt: Gentle question ("What made you smile?")
- Text: Large line-height
- Floating: Save, voice-to-text, mood tag
- Previous: Collapsed below

### 6. Gamification
- Hero Stats: XP/Level/Streak in gradient cards
- Achievements: 3-column grid
- Leaderboard: Anonymous, you vs. average
- Shop: Unlockable themes/sounds/customizations

### 7. Community
- Posts: Stacked, avatar + name + time + text
- Reactions: Heart/hug/support with counts
- Filters: Support/progress/wins tags
- Safety: Sticky top banner

### 8. Exercises
- Cards: 16:9 thumbnail, duration, difficulty, category
- Active: Breathing (expanding circle), Meditation (gradient + audio), Affirmations (swipeable)

### 9. Profile
- Header: Avatar, username, join date, days active
- Wellness Plan: Goal cards, AI recommendations
- Privacy: Anonymity toggle, data preferences

---

## Visual Assets

**Illustrations** (watercolor style, pastel):
- Onboarding: Sunrise (60% viewport), sprouting plant (40%)
- Exercise Thumbnails: Abstract lungs (blue), zen stones, yoga silhouette (16:9, rounded-2xl)
- Empty States: Open book, speech bubbles, grayscale locked badges

**Backgrounds** (5% opacity): Dashboard (waves), Community (dot grid), Profile (radial gradient)

---

## Accessibility

- **Touch Targets**: Min 44px
- **Contrast**: 4.5:1 ratio minimum
- **Focus**: 2px gradient border glow
- **Motion**: Respect `prefers-reduced-motion`
- **Screen Readers**: Descriptive aria-labels
- **Validation**: Inline soft-red errors with guidance

---

**Guiding Principle**: Every element whispers encouragement. Emotional comfort > stark efficiency. Design as gentle companion.