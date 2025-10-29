import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOODS } from "@/lib/constants";
import { Calendar, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useCurrentUser } from "@/lib/user-context";
import { useMoods, useCreateMood } from "@/lib/hooks";
import { useToast } from "@/hooks/use-toast";

export default function Mood() {
  const { userId } = useCurrentUser();
  const { toast } = useToast();
  const { data: moods = [] } = useMoods(userId);
  const createMood = useCreateMood();
  
  const [selectedMood, setSelectedMood] = useState("");
  const [intensity, setIntensity] = useState(3);
  const [note, setNote] = useState("");
  const [timeRange, setTimeRange] = useState<"week" | "month" | "quarter">("week");

  const weekData = useMemo(() => {
    const last7Days = moods.slice(0, 7).reverse();
    return last7Days.map((mood, i) => ({
      date: new Date(mood.createdAt).toLocaleDateString('en-US', { weekday: 'short' }),
      value: mood.intensity,
    }));
  }, [moods]);

  const handleSave = async () => {
    if (!userId || !selectedMood) return;
    
    try {
      await createMood.mutateAsync({
        userId,
        mood: selectedMood,
        intensity,
        note: note || undefined,
      });
      
      toast({
        title: "Mood saved!",
        description: "Your mood entry has been recorded. Keep tracking!",
      });
      
      setSelectedMood("");
      setIntensity(3);
      setNote("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save mood. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Mood Tracker</h1>
          <p className="text-muted-foreground">Track your emotional journey and discover patterns</p>
        </div>

        <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as typeof timeRange)} className="w-full">
          <TabsList className="grid w-full md:w-auto grid-cols-3 rounded-2xl mb-6">
            <TabsTrigger value="week" data-testid="tab-week" className="rounded-xl">Week</TabsTrigger>
            <TabsTrigger value="month" data-testid="tab-month" className="rounded-xl">Month</TabsTrigger>
            <TabsTrigger value="quarter" data-testid="tab-quarter" className="rounded-xl">Quarter</TabsTrigger>
          </TabsList>

          <TabsContent value={timeRange} className="space-y-6">
            {/* Mood Graph */}
            <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Mood Timeline</h2>
                    <p className="text-sm text-muted-foreground">Your emotional patterns over time</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weekData}>
                      <defs>
                        <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                      <YAxis domain={[1, 5]} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "12px"
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="hsl(var(--chart-1))" 
                        strokeWidth={3}
                        fill="url(#moodGradient)"
                        dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Log Mood */}
            <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Log Your Mood</h2>
                    <p className="text-sm text-muted-foreground">How are you feeling right now?</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Selection */}
                <div>
                  <p className="text-sm font-medium mb-3">Select your mood:</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {MOODS.map((mood) => (
                      <button
                        key={mood.id}
                        data-testid={`button-select-mood-${mood.id}`}
                        onClick={() => setSelectedMood(mood.id)}
                        className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all hover-elevate ${
                          selectedMood === mood.id
                            ? `bg-gradient-to-br ${mood.color} border-2 border-primary scale-105`
                            : "bg-card border border-card-border"
                        }`}
                      >
                        <span className="text-4xl">{mood.emoji}</span>
                        <span className="font-medium text-sm">{mood.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Intensity Slider */}
                {selectedMood && (
                  <div className="space-y-3 animate-fade-in">
                    <p className="text-sm font-medium">Intensity:</p>
                    <div className="flex items-center gap-4">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <button
                          key={level}
                          data-testid={`button-intensity-${level}`}
                          onClick={() => setIntensity(level)}
                          className={`flex-1 h-12 rounded-xl transition-all ${
                            intensity >= level
                              ? "bg-gradient-to-r from-purple-400 to-blue-400"
                              : "bg-muted"
                          }`}
                        >
                          <span className={intensity >= level ? "text-white font-medium" : "text-muted-foreground"}>
                            {level}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Mild</span>
                      <span>Intense</span>
                    </div>
                  </div>
                )}

                {/* Note */}
                {selectedMood && (
                  <div className="space-y-2 animate-fade-in">
                    <p className="text-sm font-medium">Add a note (optional):</p>
                    <Textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="What's on your mind?"
                      data-testid="textarea-mood-note"
                      className="rounded-2xl min-h-24 resize-none bg-white/50 dark:bg-background/50"
                    />
                  </div>
                )}

                <Button
                  onClick={handleSave}
                  disabled={!selectedMood || createMood.isPending}
                  data-testid="button-save-mood"
                  className="w-full h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  {createMood.isPending ? "Saving..." : "Save Mood Entry"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
