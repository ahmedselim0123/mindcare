import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Sparkles } from "lucide-react";
import { useChatMessages, useSendChatMessage } from "@/lib/hooks";
import { useCurrentUser } from "@/lib/user-context";
import { useToast } from "@/hooks/use-toast";

export default function Chat() {
  const { userId } = useCurrentUser();
  const { toast } = useToast();
  const { data: messages = [], isLoading } = useChatMessages(userId);
  const sendMessage = useSendChatMessage();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !userId) return;

    const userMessage = input.trim();
    setInput("");
    setIsTyping(true);

    try {
      await sendMessage.mutateAsync({
        userId,
        content: userMessage,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const suggestedPrompts = [
    "I'm feeling anxious today",
    "Tell me about mindfulness",
    "I need help with stress",
    "How can I improve my sleep?",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background dark:via-background dark:to-background flex flex-col">
      {/* Header */}
      <div className="bg-white/70 dark:bg-card/70 backdrop-blur-xl border-b border-border p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center animate-pulse-soft">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold" data-testid="text-chat-title">Your AI Companion</h1>
            <p className="text-sm text-muted-foreground">Always here to listen and support</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              data-testid={`message-${message.role}-${index}`}
            >
              <div
                className={`max-w-[80%] md:max-w-[70%] p-4 rounded-3xl ${
                  message.role === "user"
                    ? "bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-br-lg"
                    : "bg-white/70 dark:bg-card/70 backdrop-blur-xl border border-card-border rounded-bl-lg"
                }`}
              >
                <p className="text-base leading-relaxed">{message.content}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-white/70 dark:bg-card/70 backdrop-blur-xl border border-card-border p-4 rounded-3xl rounded-bl-lg">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggested Prompts (show when conversation is short) */}
      {messages.length === 0 && (
        <div className="p-4 bg-white/50 dark:bg-card/50 backdrop-blur-xl border-t border-border">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm text-muted-foreground mb-3">Suggested topics:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setInput(prompt)}
                  data-testid={`button-prompt-${index}`}
                  className="rounded-full bg-white/80 dark:bg-background/80"
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white/70 dark:bg-card/70 backdrop-blur-xl border-t border-border p-4">
        <div className="max-w-4xl mx-auto flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            data-testid="input-chat-message"
            className="rounded-2xl h-12 bg-white/80 dark:bg-background/80"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || sendMessage.isPending}
            data-testid="button-send-message"
            size="icon"
            className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
