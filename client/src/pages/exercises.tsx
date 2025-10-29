import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wind, Brain, Sparkles, Play, X } from "lucide-react";
import { useCurrentUser } from "@/lib/user-context";
import { useExercises, useCompleteExercise } from "@/lib/hooks";
import { useToast } from "@/hooks/use-toast";

export default function Exercises() {
  const { userId } = useCurrentUser();
  const { toast } = useToast();
  const { data: exercises = [] } = useExercises();
  const completeExercise = useCompleteExercise();
  
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale" | "rest">("inhale");
  const [filter, setFilter] = useState<"all" | "breathing" | "meditation" | "affirmations">("all");

  const exercise = exercises.find(e => e.id === selectedExercise);
  const filteredExercises = filter === "all" ? exercises : exercises.filter(e => e.category === filter);

  const categoryIcons = {
    breathing: Wind,
    meditation: Brain,
    affirmations: Sparkles,
  };

  const startExercise = () => {
    setIsActive(true);
    let phase: typeof breathPhase = "inhale";
    const interval = setInterval(() => {
      phase = phase === "inhale" ? "hold" : phase === "hold" ? "exhale" : phase === "exhale" ? "rest" : "inhale";
      setBreathPhase(phase);
    }, 4000);
    
    const duration = exercise?.duration ? exercise.duration * 1000 : 60000;
    setTimeout(async () => {
      clearInterval(interval);
      setIsActive(false);
      setSelectedExercise(null);
      
      if (userId && selectedExercise) {
        try {
          await completeExercise.mutateAsync({
            userId,
            exerciseId: selectedExercise,
          });
          
          toast({
            title: "Exercise completed!",
            description: "Great job! You earned XP for completing this exercise.",
          });
        } catch (error) {
          toast({
            title: "Couldn't save progress",
            description: "We had trouble recording your exercise. Your effort still counts!",
            variant: "destructive",
          });
        }
      }
    }, duration);
  };

  const getBreathScale = () => {
    switch (breathPhase) {
      case "inhale": return "scale-150";
      case "hold": return "scale-150";
      case "exhale": return "scale-100";
      case "rest": return "scale-100";
    }
  };

  const getBreathText = () => {
    switch (breathPhase) {
      case "inhale": return "Breathe In";
      case "hold": return "Hold";
      case "exhale": return "Breathe Out";
      case "rest": return "Rest";
    }
  };

  if (selectedExercise && !isActive) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background flex items-center justify-center p-4">
        <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl max-w-2xl w-full animate-scale-in">
          <CardHeader>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedExercise(null)}
              data-testid="button-close-exercise"
              className="absolute top-4 right-4 rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center mx-auto animate-float">
              {exercise && categoryIcons[exercise.category] && (
                <div className="w-12 h-12 text-white">
                  {categoryIcons[exercise.category]({ className: "w-full h-full" })}
                </div>
              )}
            </div>
            
            <div>
              <h2 className="text-3xl font-semibold mb-3">{exercise?.title}</h2>
              <p className="text-lg text-muted-foreground mb-4">{exercise?.description}</p>
              <div className="flex items-center justify-center gap-3 mb-6">
                <Badge variant="secondary" className="rounded-full">
                  {Math.floor((exercise?.duration || 0) / 60)} min
                </Badge>
                <Badge variant="outline" className="rounded-full capitalize">
                  {exercise?.difficulty}
                </Badge>
              </div>
            </div>

            <Button
              onClick={startExercise}
              data-testid="button-start-exercise"
              className="w-full h-14 rounded-2xl text-lg bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600"
            >
              <Play className="w-6 h-6 mr-2" />
              Start Exercise
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isActive && exercise) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-teal-100 to-blue-100 dark:from-cyan-950/30 dark:via-teal-950/30 dark:to-blue-950/30 flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-muted-foreground">{exercise.title}</h2>
          
          <div className="relative">
            <div 
              className={`w-64 h-64 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 transition-all duration-[4000ms] ease-in-out ${getBreathScale()}`}
              style={{ 
                boxShadow: "0 0 80px rgba(20, 184, 166, 0.4)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-3xl font-semibold text-white">{getBreathText()}</p>
            </div>
          </div>

          <p className="text-xl text-muted-foreground">Follow the circle's rhythm</p>

          <Button
            variant="outline"
            onClick={() => {
              setIsActive(false);
              setSelectedExercise(null);
            }}
            data-testid="button-stop-exercise"
            className="rounded-2xl bg-white/50 dark:bg-background/50 backdrop-blur-xl"
          >
            End Exercise
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Self-Care Exercises</h1>
          <p className="text-muted-foreground">Guided practices for your wellbeing</p>
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="w-full">
          <TabsList className="grid w-full md:w-auto grid-cols-4 rounded-2xl">
            <TabsTrigger value="all" data-testid="tab-all" className="rounded-xl">All</TabsTrigger>
            <TabsTrigger value="breathing" data-testid="tab-breathing" className="rounded-xl">Breathing</TabsTrigger>
            <TabsTrigger value="meditation" data-testid="tab-meditation" className="rounded-xl">Meditation</TabsTrigger>
            <TabsTrigger value="affirmations" data-testid="tab-affirmations" className="rounded-xl">Affirmations</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {filteredExercises.map((exercise, index) => {
              const Icon = categoryIcons[exercise.category];
              return (
                <Card
                  key={exercise.id}
                  onClick={() => setSelectedExercise(exercise.id)}
                  className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl hover-elevate cursor-pointer transition-all animate-scale-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                  data-testid={`card-exercise-${exercise.id}`}
                >
                  <CardContent className="p-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{exercise.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {exercise.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="rounded-full text-xs">
                        {Math.floor(exercise.duration / 60)} min
                      </Badge>
                      <Badge variant="outline" className="rounded-full text-xs capitalize">
                        {exercise.difficulty}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
