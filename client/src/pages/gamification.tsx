import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BADGES } from "@/lib/constants";
import { Trophy, Zap, Calendar, Award } from "lucide-react";
import { useCurrentUser } from "@/lib/user-context";
import { useGamificationStats } from "@/lib/hooks";

export default function Gamification() {
  const { userId } = useCurrentUser();
  const { data: stats } = useGamificationStats(userId);
  
  const userStats = stats || {
    level: 1,
    totalXP: 0,
    xpForNextLevel: 100,
    currentStreak: 0,
    bestStreak: 0,
    badges: [],
  };

  const xpProgress = (userStats.totalXP / userStats.xpForNextLevel) * 100;

  const unlockedBadges = userStats.badges || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Your Progress</h1>
          <p className="text-muted-foreground">Track your wellness journey achievements</p>
        </div>

        {/* Stats Hero Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="rounded-3xl border-0 bg-gradient-to-br from-purple-100 via-blue-100 to-cyan-100 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-cyan-900/20 backdrop-blur-xl shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Level</p>
                  <p className="text-4xl font-bold" data-testid="text-level">{userStats.level}</p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center animate-float">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Rising Star</p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 bg-gradient-to-br from-orange-100 via-red-100 to-pink-100 dark:from-orange-900/20 dark:via-red-900/20 dark:to-pink-900/20 backdrop-blur-xl shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
                  <p className="text-4xl font-bold" data-testid="text-current-streak">{userStats.currentStreak}</p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center animate-pulse-soft">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">days 🔥</p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 bg-gradient-to-br from-cyan-100 via-teal-100 to-green-100 dark:from-cyan-900/20 dark:via-teal-900/20 dark:to-green-900/20 backdrop-blur-xl shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total XP</p>
                  <p className="text-4xl font-bold" data-testid="text-total-xp">{userStats.totalXP}</p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center animate-breathe">
                  <Zap className="w-8 h-8 text-white" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Experience Points</p>
            </CardContent>
          </Card>
        </div>

        {/* XP Progress */}
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-lg font-semibold">Progress to Level {userStats.level + 1}</p>
                <p className="text-sm text-muted-foreground">
                  {userStats.totalXP} / {userStats.xpForNextLevel} XP
                </p>
              </div>
              <Badge variant="secondary" className="rounded-full">
                {Math.round(xpProgress)}%
              </Badge>
            </div>
            <Progress value={xpProgress} className="h-4" data-testid="progress-level" />
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Badges</h2>
                <p className="text-sm text-muted-foreground">
                  {unlockedBadges.length} / {BADGES.length} unlocked
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {BADGES.map((badge, index) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    data-testid={`badge-${badge.id}`}
                    className={`p-4 rounded-3xl text-center transition-all hover-elevate animate-scale-in ${
                      isUnlocked
                        ? "bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 border-2 border-yellow-400 dark:border-yellow-600"
                        : "bg-muted/50 grayscale opacity-60"
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="text-5xl mb-3 animate-breathe">{badge.icon}</div>
                    <h3 className="font-semibold text-sm mb-1">{badge.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                    {!isUnlocked && (
                      <Badge variant="outline" className="text-xs rounded-full">
                        {badge.requirement}
                      </Badge>
                    )}
                    {isUnlocked && (
                      <Badge className="text-xs rounded-full bg-gradient-to-r from-yellow-500 to-orange-500">
                        Unlocked ✓
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
          <CardHeader>
            <h2 className="text-xl font-semibold">Your Stats</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/50">
              <span className="text-sm font-medium">Best Streak</span>
              <span className="text-2xl font-bold text-primary">{userStats.bestStreak} days</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/50">
              <span className="text-sm font-medium">Badges Earned</span>
              <span className="text-2xl font-bold text-primary">{unlockedBadges.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/50">
              <span className="text-sm font-medium">Current Level</span>
              <span className="text-2xl font-bold text-primary">Level {userStats.level}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
