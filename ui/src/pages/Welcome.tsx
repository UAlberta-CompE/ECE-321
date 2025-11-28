import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Dumbbell, Flame, TrendingUp } from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Flame className="w-12 h-12 text-primary" />
          <h1 className="text-5xl font-black text-foreground">KrushIt</h1>
        </div>

        {/* Tagline */}
        <div className="space-y-2">
          <p className="text-xl font-semibold text-foreground">Train It. Track It. KrushIt.</p>
          <p className="text-muted-foreground">Your all-in-one fitness companion</p>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-4 py-8">
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 rounded-full bg-stat-workout/10">
              <Dumbbell className="w-6 h-6 text-stat-workout" />
            </div>
            <p className="text-xs font-medium">AI Workouts</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 rounded-full bg-stat-calories/10">
              <Flame className="w-6 h-6 text-stat-calories" />
            </div>
            <p className="text-xs font-medium">Track Progress</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 rounded-full bg-stat-steps/10">
              <TrendingUp className="w-6 h-6 text-stat-steps" />
            </div>
            <p className="text-xs font-medium">Join Teams</p>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-3">
          <Button
            onClick={() => navigate("/onboarding")}
            className="w-full h-14 text-lg font-semibold rounded-full shadow-lg"
            size="lg"
          >
            Get Started
          </Button>
          <Button
            onClick={() => navigate("/home")}
            variant="outline"
            className="w-full h-12 rounded-full"
          >
            I already have an account
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
