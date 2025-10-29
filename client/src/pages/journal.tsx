import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { JOURNAL_PROMPTS, MOODS } from "@/lib/constants";
import { BookOpen, Plus, Sparkles } from "lucide-react";
import { useCurrentUser } from "@/lib/user-context";
import { useJournalEntries, useCreateJournalEntry } from "@/lib/hooks";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

export default function Journal() {
  const { userId } = useCurrentUser();
  const { toast } = useToast();
  const { data: entries = [] } = useJournalEntries(userId);
  const createEntry = useCreateJournalEntry();
  
  const [isWriting, setIsWriting] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedMood, setSelectedMood] = useState("");
  const [currentPrompt] = useState(JOURNAL_PROMPTS[Math.floor(Math.random() * JOURNAL_PROMPTS.length)]);

  const handleSave = async () => {
    if (!userId || !content.trim()) return;
    
    try {
      await createEntry.mutateAsync({
        userId,
        title: title || undefined,
        content,
        prompt: currentPrompt,
        mood: selectedMood || undefined,
      });
      
      toast({
        title: "Journal saved!",
        description: "Your entry has been saved. Keep journaling!",
      });
      
      setIsWriting(false);
      setTitle("");
      setContent("");
      setSelectedMood("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save entry. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isWriting) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
        <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8">
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl animate-scale-in">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">New Journal Entry</h2>
                    <p className="text-sm text-muted-foreground">Express your thoughts freely</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setIsWriting(false)}
                  data-testid="button-cancel"
                  className="rounded-xl"
                >
                  Cancel
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 md:p-8 space-y-6">
              {/* Prompt Suggestion */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-purple-200 dark:border-purple-800">
                <div className="flex gap-3">
                  <Sparkles className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium mb-1">Writing prompt</p>
                    <p className="text-sm text-muted-foreground italic">{currentPrompt}</p>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Give your entry a title (optional)"
                  data-testid="input-journal-title"
                  className="rounded-2xl h-12 text-lg bg-white/50 dark:bg-background/50 border-0 focus-visible:ring-1"
                />
              </div>

              {/* Content */}
              <div>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Start writing..."
                  data-testid="textarea-journal-content"
                  className="rounded-2xl min-h-[300px] text-base leading-relaxed resize-none bg-white/50 dark:bg-background/50 border-0 focus-visible:ring-1"
                  autoFocus
                />
              </div>

              {/* Mood Selection */}
              <div>
                <p className="text-sm font-medium mb-3">How are you feeling?</p>
                <div className="flex flex-wrap gap-2">
                  {MOODS.map((mood) => (
                    <button
                      key={mood.id}
                      data-testid={`button-journal-mood-${mood.id}`}
                      onClick={() => setSelectedMood(mood.id)}
                      className={`px-4 py-2 rounded-full flex items-center gap-2 transition-all hover-elevate ${
                        selectedMood === mood.id
                          ? `bg-gradient-to-r ${mood.color} border-2 border-primary`
                          : "bg-card border border-card-border"
                      }`}
                    >
                      <span>{mood.emoji}</span>
                      <span className="text-sm font-medium">{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleSave}
                disabled={!content.trim() || createEntry.isPending}
                data-testid="button-save-journal"
                className="w-full h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                {createEntry.isPending ? "Saving..." : "Save Entry"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="flex items-center justify-between animate-fade-in">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold mb-2">Journal</h1>
            <p className="text-muted-foreground">Your private space for reflection</p>
          </div>
          <Button
            onClick={() => setIsWriting(true)}
            data-testid="button-new-entry"
            className="h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Entry
          </Button>
        </div>

        {/* Previous Entries */}
        <div className="grid gap-4">
          {entries.map((entry, index) => {
            const mood = entry.mood ? MOODS.find(m => m.id === entry.mood) : null;
            return (
              <Card
                key={entry.id}
                className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl hover-elevate cursor-pointer transition-all animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
                data-testid={`card-entry-${entry.id}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      {entry.title && (
                        <h3 className="text-lg font-semibold mb-2">{entry.title}</h3>
                      )}
                      <p className="text-muted-foreground line-clamp-2">{entry.content}</p>
                    </div>
                    {mood && (
                      <span className="text-3xl ml-4 flex-shrink-0">{mood.emoji}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="rounded-full text-xs">
                      {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                    </Badge>
                    {mood && (
                      <Badge variant="outline" className="rounded-full text-xs">
                        {mood.label}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {entries.length === 0 && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Your Journal</h3>
              <p className="text-muted-foreground mb-6">
                Begin your wellness journey by writing your first entry
              </p>
              <Button
                onClick={() => setIsWriting(true)}
                data-testid="button-start-journal"
                className="h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                Write First Entry
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
