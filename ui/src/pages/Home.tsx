import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/BottomNav";
import StatCard from "@/components/StatCard";
import { Flame, Footprints, Zap, Trophy, Dumbbell, Apple, MapPin, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/10 to-transparent p-6 pb-8">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Hey, Alex! 👋</h1>
              <p className="text-muted-foreground text-sm">Ready to crush it today?</p>
            </div>
            <div className="flex items-center gap-2 bg-stat-streak/10 px-3 py-2 rounded-full">
              <Flame className="w-5 h-5 text-stat-streak" />
              <span className="font-bold text-stat-streak">7 Day Streak!</span>
            </div>
          </div>

          {/* Daily Stats */}
          <div className="grid grid-cols-2 gap-3">
            <StatCard icon={Flame} label="Calories Burned" value="420" color="calories" />
            <StatCard icon={Footprints} label="Steps Today" value="8,342" color="steps" />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 space-y-6 mt-6">
        {/* Recommended Workout */}
        <Card className="p-5 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm opacity-90 mb-1">Today's Workout</p>
              <h3 className="text-xl font-bold">Upper Body Blast</h3>
              <p className="text-sm opacity-80 mt-1">45 min • Intermediate</p>
            </div>
            <Zap className="w-6 h-6" />
          </div>
          <Button
            onClick={() => navigate("/workout-session")}
            className="w-full mt-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full h-11 font-semibold"
          >
            Start Workout
          </Button>
        </Card>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/nutrition")}
            >
              <Apple className="w-6 h-6 text-stat-calories mb-2" />
              <p className="font-medium text-sm">Log Meal</p>
              <p className="text-xs text-muted-foreground">Track nutrition</p>
            </Card>
            <Card
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/workout-log")}
            >
              <Dumbbell className="w-6 h-6 text-stat-workout mb-2" />
              <p className="font-medium text-sm">Log Exercise</p>
              <p className="text-xs text-muted-foreground">Manual entry</p>
            </Card>
            <Card className="p-4 cursor-pointer hover:shadow-md transition-shadow">
              <MapPin className="w-6 h-6 text-stat-steps mb-2" />
              <p className="font-medium text-sm">Start Run</p>
              <p className="text-xs text-muted-foreground">GPS tracking</p>
            </Card>
            <Card
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/teams")}
            >
              <Trophy className="w-6 h-6 text-stat-streak mb-2" />
              <p className="font-medium text-sm">Teams</p>
              <p className="text-xs text-muted-foreground">Join challenges</p>
            </Card>
          </div>
        </div>

        {/* Progress Preview */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">This Week's Progress</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/analytics")}
            >
              View All
            </Button>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Workouts</span>
                <span className="font-medium">4/5</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-stat-workout" style={{ width: "80%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Daily Steps Goal</span>
                <span className="font-medium">6/7 days</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-stat-steps" style={{ width: "86%" }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
