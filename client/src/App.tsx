import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { UserProvider, useCurrentUser } from "@/lib/user-context";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BottomNav } from "@/components/BottomNav";
import Onboarding from "@/pages/onboarding";
import Home from "@/pages/home";
import Chat from "@/pages/chat";
import Mood from "@/pages/mood";
import Journal from "@/pages/journal";
import Gamification from "@/pages/gamification";
import Community from "@/pages/community";
import Exercises from "@/pages/exercises";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";

function Router() {
  const { userId } = useCurrentUser();

  return (
    <Switch>
      <Route path="/">
        {userId ? <Redirect to="/home" /> : <Redirect to="/onboarding" />}
      </Route>
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/home">
        <Home />
        <BottomNav />
      </Route>
      <Route path="/chat">
        <Chat />
      </Route>
      <Route path="/mood">
        <Mood />
        <BottomNav />
      </Route>
      <Route path="/journal">
        <Journal />
        <BottomNav />
      </Route>
      <Route path="/gamification">
        <Gamification />
        <BottomNav />
      </Route>
      <Route path="/community">
        <Community />
        <BottomNav />
      </Route>
      <Route path="/exercises">
        <Exercises />
        <BottomNav />
      </Route>
      <Route path="/profile">
        <Profile />
        <BottomNav />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <ThemeProvider>
          <TooltipProvider>
            <div className="fixed top-4 right-4 z-50">
              <ThemeToggle />
            </div>
            <Router />
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
