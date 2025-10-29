import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, MessageCircle, Shield, Plus } from "lucide-react";
import { useCurrentUser } from "@/lib/user-context";
import { useCommunityPosts, useCreateCommunityPost } from "@/lib/hooks";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

export default function Community() {
  const { userId } = useCurrentUser();
  const { toast } = useToast();
  const { data: posts = [] } = useCommunityPosts();
  const createPost = useCreateCommunityPost();
  
  const [isCreating, setIsCreating] = useState(false);
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<"support" | "progress" | "wins">("support");
  const [filter, setFilter] = useState<"all" | "support" | "progress" | "wins">("all");

  const filteredPosts = filter === "all" ? posts : posts.filter(p => p.category === filter);

  const handlePost = async () => {
    if (!userId || !content.trim()) return;
    
    try {
      await createPost.mutateAsync({
        userId,
        content,
        category,
      });
      
      toast({
        title: "Posted!",
        description: "Your post has been shared with the community.",
      });
      
      setIsCreating(false);
      setContent("");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    }
  };

  const categories = [
    { id: "support", label: "Support", color: "from-purple-400 to-blue-400" },
    { id: "progress", label: "Progress", color: "from-blue-400 to-cyan-400" },
    { id: "wins", label: "Wins", color: "from-teal-400 to-green-400" },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background">
      <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header with Safety Banner */}
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Community</h1>
          <p className="text-muted-foreground mb-4">A safe space to share and support each other</p>
          
          <div className="p-4 rounded-2xl bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  Safe Space • Moderated • Anonymous
                </p>
                <p className="text-xs text-green-700 dark:text-green-300">
                  All posts are anonymous and moderated for kindness
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Create Post Button */}
        {!isCreating && (
          <Button
            onClick={() => setIsCreating(true)}
            data-testid="button-create-post"
            className="w-full h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 animate-scale-in"
          >
            <Plus className="w-5 h-5 mr-2" />
            Share Your Thoughts
          </Button>
        )}

        {/* Create Post Form */}
        {isCreating && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl shadow-xl animate-scale-in">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-gradient-to-br from-purple-400 to-blue-400 text-white">
                    A
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">Anonymous</p>
                  <Badge variant="secondary" className="rounded-full text-xs">Private</Badge>
                </div>
              </div>

              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your thoughts, experiences, or ask for support..."
                data-testid="textarea-post-content"
                className="rounded-2xl min-h-32 resize-none bg-white/50 dark:bg-background/50"
                autoFocus
              />

              <div>
                <p className="text-sm font-medium mb-2">Category:</p>
                <div className="flex gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      data-testid={`button-category-${cat.id}`}
                      onClick={() => setCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all hover-elevate ${
                        category === cat.id
                          ? `bg-gradient-to-r ${cat.color} text-white`
                          : "bg-card border border-card-border"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCreating(false);
                    setContent("");
                  }}
                  data-testid="button-cancel-post"
                  className="flex-1 rounded-2xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handlePost}
                  disabled={!content.trim() || createPost.isPending}
                  data-testid="button-submit-post"
                  className="flex-1 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  {createPost.isPending ? "Posting..." : "Post Anonymously"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 rounded-2xl">
            <TabsTrigger value="all" data-testid="tab-all" className="rounded-xl">All</TabsTrigger>
            <TabsTrigger value="support" data-testid="tab-support" className="rounded-xl">Support</TabsTrigger>
            <TabsTrigger value="progress" data-testid="tab-progress" className="rounded-xl">Progress</TabsTrigger>
            <TabsTrigger value="wins" data-testid="tab-wins" className="rounded-xl">Wins</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="space-y-4 mt-6">
            {filteredPosts.map((post, index) => {
              const categoryColors = {
                support: "from-purple-400 to-blue-400",
                progress: "from-blue-400 to-cyan-400",
                wins: "from-teal-400 to-green-400",
              };
              return (
                <Card
                  key={post.id}
                  className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl hover-elevate transition-all animate-scale-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                  data-testid={`post-${post.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className={`bg-gradient-to-br ${categoryColors[post.category]} text-white text-lg`}>
                          A
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium">Anonymous</span>
                          <Badge variant="secondary" className="rounded-full text-xs">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            • {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-base leading-relaxed mb-4">{post.content}</p>
                        <div className="flex items-center gap-4">
                          <button
                            data-testid={`button-react-${post.id}`}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 hover-elevate transition-all"
                          >
                            <Heart className="w-4 h-4" />
                            <span className="text-sm font-medium">{post.reactions}</span>
                          </button>
                          <button
                            data-testid={`button-comment-${post.id}`}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 hover-elevate transition-all"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">Support</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>
        </Tabs>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <Card className="rounded-3xl border-0 bg-white/70 dark:bg-card/70 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground">
                Be the first to share in this category
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
