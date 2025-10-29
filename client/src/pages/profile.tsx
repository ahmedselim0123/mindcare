import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { WELLNESS_GOALS, PERSONALITY_TYPES } from "@/lib/constants";
import { User, Target, Settings, Calendar } from "lucide-react";
import { useCurrentUser } from "@/lib/user-context";
import { useUser, useUpdateUser, useGamificationStats } from "@/lib/hooks";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

export default function Profile() {
  const { userId } = useCurrentUser();
  const { toast } = useToast();
  const { data: user } = useUser(userId);
  const { data: stats } = useGamificationStats(userId);
  const updateUser = useUpdateUser();
  
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName);
      setSelectedGoals(user.wellnessGoals);
    }
  }, [user]);

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handleSave = async () => {
    if (!userId) return;
    
    try {
      await updateUser.mutateAsync({
        id: userId,
        displayName,
        wellnessGoals: selectedGoals,
      });
      
      toast({
        title: "Profile updated!",
        description: "Your changes have been saved.",
      });
      
      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  if (!user) {
    return null;
  }
  
  const userStats = {
    joinedAt: formatDistanceToNow(new Date(user.createdAt), { addSuffix: true }),
    level: stats?.level || 1,
    currentStreak: stats?.currentStreak || 0,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Profile</h1>
          <p className="text-muted-foreground">Manage your wellness journey</p>
        </div>

        {/* Profile Header */}
        <Card className="rounded-3xl border-0 bg-gradient-to-br from-purple-100 via-blue-100 to-cyan-100 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-cyan-900/20 backdrop-blur-xl shadow-xl">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-gradient-to-br from-purple-400 to-blue-400 text-white text-3xl">
                  {displayName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-semibold mb-2" data-testid="text-display-name">{displayName}</h2>
                <p className="text-muted-foreground mb-3">
                  Joined {userStats.joinedAt}
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <Badge className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500">
                    Level {userStats.level}
                  </Badge>
                  <Badge variant="secondary" className="rounded-full">
                    {userStats.currentStreak} day streak 🔥
                  </Badge>
                </div>
              </div>
              {!isEditing ? (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                  data-testid="button-edit-profile"
                  className="rounded-2xl"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                  data-testid="button-cancel-edit"
                  className="rounded-2xl"
                >
                  Cancel
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center mx-auto mb-3">
                <User className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold mb-1">Level {userStats.level}</p>
              <p className="text-sm text-muted-foreground">Current Level</p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold mb-1">{userStats.daysActive}</p>
              <p className="text-sm text-muted-foreground">Days Active</p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center mx-auto mb-3">
                <Target className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold mb-1">{selectedGoals.length}</p>
              <p className="text-sm text-muted-foreground">Active Goals</p>
            </CardContent>
          </Card>
        </div>

        {/* Wellness Plan */}
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-400 to-green-400 flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Wellness Goals</h2>
                <p className="text-sm text-muted-foreground">Your personalized wellness plan</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <>
                <div className="space-y-3">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    data-testid="input-display-name"
                    className="rounded-xl h-12"
                  />
                </div>

                <div className="space-y-3">
                  <Label>Select Your Goals</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {WELLNESS_GOALS.map((goal) => (
                      <button
                        key={goal}
                        data-testid={`button-goal-${goal.toLowerCase().replace(/ /g, '-')}`}
                        onClick={() => toggleGoal(goal)}
                        className={`p-3 rounded-2xl text-left text-sm transition-all hover-elevate ${
                          selectedGoals.includes(goal)
                            ? "bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 border-2 border-primary"
                            : "bg-card border border-card-border"
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleSave}
                  data-testid="button-save-profile"
                  className="w-full h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  Save Changes
                </Button>
              </>
            ) : (
              <div className="space-y-2">
                {selectedGoals.map((goal, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50"
                    data-testid={`goal-item-${index}`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-green-400 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-sm font-medium">{goal}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        {!isEditing && (
          <Card className="rounded-3xl border-0 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900/20 dark:via-purple-900/20 dark:to-pink-900/20 backdrop-blur-xl">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-3">AI Recommendations</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-white/50 dark:bg-background/30">
                  <p className="text-sm font-medium mb-1">Try Morning Meditation</p>
                  <p className="text-xs text-muted-foreground">
                    Based on your goal to reduce anxiety, morning meditation can help set a calm tone for your day.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/50 dark:bg-background/30">
                  <p className="text-sm font-medium mb-1">Evening Journaling</p>
                  <p className="text-xs text-muted-foreground">
                    Journaling before bed can improve sleep quality by helping you process the day's emotions.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
