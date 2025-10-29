import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  MessageCircle, 
  BookOpen, 
  Wind, 
  Users, 
  Sparkles, 
  TrendingUp,
  Calendar,
  Award
} from "lucide-react";
import { MOODS } from "@/lib/constants";
import { useCurrentUser } from "@/lib/user-context";
import { useGamificationStats, useMoods } from "@/lib/hooks";

export default function Home() {
  const { userId } = useCurrentUser();
  const { data: gamificationStats } = useGamificationStats(userId);
  const { data: moods = [] } = useMoods(userId);
  
  const now = new Date();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 18 ? "Good afternoon" : "Good evening";
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  
  const currentStreak = gamificationStats?.currentStreak || 0;
  const totalXP = gamificationStats?.totalXP || 0;
  const level = gamificationStats?.level || 1;
  const xpForNextLevel = gamificationStats?.xpForNextLevel || 100;
  const xpProgress = (totalXP / xpForNextLevel) * 100;

  const latestMood = moods[0];
  const todayMood = latestMood ? MOODS.find(m => m.id === latestMood.mood) || MOODS[1] : MOODS[1];

  const quickActions = [
    { icon: MessageCircle, label: "AI Companion", path: "/chat", color: "from-purple-400 to-blue-400" },
    { icon: BookOpen, label: "Journal", path: "/journal", color: "from-blue-400 to-cyan-400" },
    { icon: Wind, label: "Breathe", path: "/exercises", color: "from-cyan-400 to-teal-400" },
    { icon: Users, label: "Community", path: "/community", color: "from-teal-400 to-green-400" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2" data-testid="text-greeting">
            {greeting} 👋
          </h1>
          <p className="text-muted-foreground" data-testid="text-date">{date}</p>
        </div>

        {/* Today's Mood Hero Card */}
        <Card className="rounded-3xl border-0 bg-gradient-to-br from-purple-100 via-blue-100 to-cyan-100 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-cyan-900/20 backdrop-blur-xl shadow-xl animate-scale-in">
          <CardContent className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Today's Mood</p>
                <h2 className="text-3xl md:text-4xl font-semibold" data-testid="text-mood-label">{todayMood.label}</h2>
              </div>
              <div className="text-7xl md:text-8xl animate-breathe" data-testid="text-mood-emoji">
                {todayMood.emoji}
              </div>
            </div>
            <Link href="/mood">
              <Button variant="outline" className="rounded-xl bg-white/50 dark:bg-background/50" data-testid="button-update-mood">
                Update Mood
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={action.path} href={action.path}>
              <Card 
                className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl hover-elevate cursor-pointer transition-all animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
                data-testid={`card-action-${action.label.toLowerCase().replace(' ', '-')}`}
              >
                <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                    <action.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="font-medium text-sm">{action.label}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Progress Section */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Streak */}
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
                  <p className="text-2xl font-semibold" data-testid="text-streak">{currentStreak} days 🔥</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Level */}
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Level</p>
                  <p className="text-2xl font-semibold" data-testid="text-level">Level {level}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* XP Progress */}
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Total XP</p>
                  <p className="text-2xl font-semibold" data-testid="text-xp">{totalXP}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* XP Progress Bar */}
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">Progress to Level {level + 1}</p>
              <p className="text-sm text-muted-foreground">{totalXP} / {xpForNextLevel} XP</p>
            </div>
            <Progress value={xpProgress} className="h-3" data-testid="progress-xp" />
          </CardContent>
        </Card>

        {/* Daily Quote */}
        <Card className="rounded-3xl border-0 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900/20 dark:via-purple-900/20 dark:to-pink-900/20 backdrop-blur-xl">
          <CardContent className="p-6 md:p-8">
            <div className="flex gap-4">
              <Sparkles className="w-8 h-8 text-purple-500 flex-shrink-0" />
              <div>
                <p className="text-lg md:text-xl font-medium mb-2 italic">
                  "The present moment is filled with joy and happiness. If you are attentive, you will see it."
                </p>
                <p className="text-sm text-muted-foreground">— Thich Nhat Hanh</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Completed journal entry</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
              <Badge variant="secondary" className="rounded-full">+50 XP</Badge>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center">
                <Wind className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Breathing exercise completed</p>
                <p className="text-xs text-muted-foreground">5 hours ago</p>
              </div>
              <Badge variant="secondary" className="rounded-full">+30 XP</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
