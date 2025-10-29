import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { MOODS, PERSONALITY_TYPES, WELLNESS_GOALS } from "@/lib/constants";
import { Sparkles, Heart, Target } from "lucide-react";
import { useCreateUser, useCreateMood } from "@/lib/hooks";
import { useCurrentUser } from "@/lib/user-context";
import { useToast } from "@/hooks/use-toast";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { setUserId } = useCurrentUser();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    displayName: "",
    personalityType: "",
    initialMood: "",
    wellnessGoals: [] as string[],
  });

  const createUser = useCreateUser();
  const createMood = useCreateMood();

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleComplete = async () => {
    try {
      const username = formData.displayName.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();
      const user = await createUser.mutateAsync({
        displayName: formData.displayName,
        username,
        personalityType: formData.personalityType,
        wellnessGoals: formData.wellnessGoals,
      });
      
      setUserId(user.id);
      
      if (formData.initialMood) {
        await createMood.mutateAsync({
          userId: user.id,
          mood: formData.initialMood,
          intensity: 3,
        });
      }
      
      localStorage.setItem("calm-companion-user", JSON.stringify(formData));
      setLocation("/home");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to complete onboarding. Please try again.",
        variant: "destructive",
      });
    }
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      wellnessGoals: prev.wellnessGoals.includes(goal)
        ? prev.wellnessGoals.filter(g => g !== goal)
        : [...prev.wellnessGoals, goal],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-purple-950/20 dark:via-blue-950/20 dark:to-cyan-950/20 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl animate-fade-in">
        <Progress value={progress} className="mb-8" data-testid="progress-onboarding" />
        
        {step === 1 && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 mb-6 animate-float">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-semibold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Welcome to CalmCompanion
                </h1>
                <p className="text-lg text-muted-foreground">
                  Your personal space for emotional wellness and growth
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="displayName" className="text-base mb-2">What should we call you?</Label>
                  <Input
                    id="displayName"
                    data-testid="input-display-name"
                    placeholder="Enter your name"
                    value={formData.displayName}
                    onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                    className="rounded-xl h-12 text-base bg-white/50 dark:bg-background/50"
                  />
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!formData.displayName.trim()}
                  data-testid="button-next"
                  className="w-full h-12 rounded-2xl text-base bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 mt-6"
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-semibold mb-2">How do you approach wellness?</h2>
                <p className="text-muted-foreground">Choose the type that resonates with you most</p>
              </div>

              <div className="grid gap-3 mb-6">
                {PERSONALITY_TYPES.map((type) => (
                  <button
                    key={type.id}
                    data-testid={`button-personality-${type.id}`}
                    onClick={() => setFormData(prev => ({ ...prev, personalityType: type.id }))}
                    className={`p-4 rounded-2xl text-left transition-all hover-elevate ${
                      formData.personalityType === type.id
                        ? "bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 border-2 border-primary"
                        : "bg-card border border-card-border"
                    }`}
                  >
                    <div className="font-medium text-base mb-1">{type.label}</div>
                    <div className="text-sm text-muted-foreground">{type.description}</div>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  data-testid="button-back"
                  className="flex-1 h-12 rounded-2xl"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!formData.personalityType}
                  data-testid="button-next"
                  className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-semibold mb-2">How are you feeling today?</h2>
                <p className="text-muted-foreground">Select the mood that best describes you right now</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {MOODS.map((mood) => (
                  <button
                    key={mood.id}
                    data-testid={`button-mood-${mood.id}`}
                    onClick={() => setFormData(prev => ({ ...prev, initialMood: mood.id }))}
                    className={`p-6 rounded-3xl flex flex-col items-center gap-3 transition-all hover-elevate ${
                      formData.initialMood === mood.id
                        ? `bg-gradient-to-br ${mood.color} border-2 border-primary scale-105`
                        : "bg-card border border-card-border"
                    }`}
                  >
                    <span className="text-5xl">{mood.emoji}</span>
                    <span className="font-medium">{mood.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  data-testid="button-back"
                  className="flex-1 h-12 rounded-2xl"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  disabled={!formData.initialMood}
                  data-testid="button-next"
                  className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 4 && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-semibold mb-2">What are your wellness goals?</h2>
                <p className="text-muted-foreground">Select all that apply (you can change these later)</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {WELLNESS_GOALS.map((goal) => (
                  <button
                    key={goal}
                    data-testid={`button-goal-${goal.toLowerCase().replace(/ /g, '-')}`}
                    onClick={() => toggleGoal(goal)}
                    className={`p-4 rounded-2xl text-center transition-all hover-elevate ${
                      formData.wellnessGoals.includes(goal)
                        ? "bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 border-2 border-primary"
                        : "bg-card border border-card-border"
                    }`}
                  >
                    <span className="text-sm font-medium">{goal}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(3)}
                  data-testid="button-back"
                  className="flex-1 h-12 rounded-2xl"
                >
                  Back
                </Button>
                <Button
                  onClick={handleComplete}
                  disabled={formData.wellnessGoals.length === 0 || createUser.isPending}
                  data-testid="button-complete"
                  className="flex-1 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  {createUser.isPending ? "Creating..." : "Complete Setup"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
