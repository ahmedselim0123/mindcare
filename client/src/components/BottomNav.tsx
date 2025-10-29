import { Link, useLocation } from "wouter";
import { Home, MessageCircle, BookOpen, Users, User } from "lucide-react";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/home", icon: Home, label: "Home" },
    { path: "/chat", icon: MessageCircle, label: "Chat" },
    { path: "/journal", icon: BookOpen, label: "Journal" },
    { path: "/community", icon: Users, label: "Community" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="bg-white/80 dark:bg-card/80 backdrop-blur-xl border-t border-border">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const isActive = location === item.path;
            const Icon = item.icon;
            
            return (
              <Link key={item.path} href={item.path}>
                <button
                  data-testid={`nav-${item.label.toLowerCase()}`}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                    isActive
                      ? "bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30"
                      : "hover-elevate"
                  }`}
                >
                  <Icon 
                    className={`w-5 h-5 ${
                      isActive 
                        ? "text-primary" 
                        : "text-muted-foreground"
                    }`}
                  />
                  <span 
                    className={`text-xs font-medium ${
                      isActive 
                        ? "text-primary" 
                        : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
