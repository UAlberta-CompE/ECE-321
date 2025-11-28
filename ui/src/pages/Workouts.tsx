import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/BottomNav";
import { Sparkles, Clock, Dumbbell, Heart, Bike, Footprints } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Workouts = () => {
  const navigate = useNavigate();

  const workoutTypes = [
    { icon: Dumbbell, name: "Strength", color: "stat-workout" },
    { icon: Heart, name: "Cardio", color: "stat-calories" },
    { icon: Bike, name: "Cycling", color: "stat-steps" },
    { icon: Footprints, name: "Walking", color: "stat-streak" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Workouts</h1>
          <p className="text-muted-foreground">Choose your training style</p>
        </div>

        {/* AI Workout Generator */}
        <Card className="p-5 bg-gradient-to-br from-accent to-accent/80 text-accent-foreground">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5" />
            <h3 className="text-lg font-bold">AI Workout Generator</h3>
          </div>
          <p className="text-sm opacity-90 mb-4">
            Get a personalized workout plan based on your goals
          </p>
          <Button
            onClick={() => navigate("/ai-workout")}
            className="w-full bg-accent-foreground text-accent hover:bg-accent-foreground/90 rounded-full"
          >
            Generate Plan
          </Button>
        </Card>

        {/* Workout Types */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Workout Types</h3>
          <div className="grid grid-cols-2 gap-3">
            {workoutTypes.map((type) => (
              <Card
                key={type.name}
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              >
                <type.icon className={`w-8 h-8 text-${type.color} mb-2`} />
                <p className="font-medium">{type.name}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Workouts */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Recent Workouts</h3>
          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Upper Body Blast</h4>
                  <p className="text-sm text-muted-foreground">Yesterday • 45 min</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-stat-calories">385</p>
                  <p className="text-xs text-muted-foreground">calories</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Morning Run</h4>
                  <p className="text-sm text-muted-foreground">2 days ago • 30 min</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-stat-calories">312</p>
                  <p className="text-xs text-muted-foreground">calories</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Leg Day</h4>
                  <p className="text-sm text-muted-foreground">3 days ago • 50 min</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-stat-calories">442</p>
                  <p className="text-xs text-muted-foreground">calories</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Workouts;
