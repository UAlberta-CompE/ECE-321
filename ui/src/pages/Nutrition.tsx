import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/BottomNav";
import { Plus, Apple, Flame, Beef, Droplet } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Nutrition = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Nutrition</h1>
          <p className="text-muted-foreground">Track your daily intake</p>
        </div>

        {/* Daily Summary */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Today's Goal</h3>
            <span className="text-sm text-muted-foreground">2000 kcal</span>
          </div>
          <div className="text-center mb-6">
            <div className="relative w-40 h-40 mx-auto">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-muted"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={440}
                  strokeDashoffset={220}
                  className="text-stat-calories"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-4xl font-bold">1240</p>
                <p className="text-sm text-muted-foreground">consumed</p>
              </div>
            </div>
          </div>

          {/* Macros */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Beef className="w-4 h-4 text-stat-calories" />
                <p className="text-lg font-bold">85g</p>
              </div>
              <p className="text-xs text-muted-foreground">Protein</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Apple className="w-4 h-4 text-stat-workout" />
                <p className="text-lg font-bold">142g</p>
              </div>
              <p className="text-xs text-muted-foreground">Carbs</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Droplet className="w-4 h-4 text-stat-streak" />
                <p className="text-lg font-bold">48g</p>
              </div>
              <p className="text-xs text-muted-foreground">Fats</p>
            </div>
          </div>
        </Card>

        {/* Add Meal Button */}
        <Button className="w-full h-12 rounded-full" size="lg">
          <Plus className="w-5 h-5 mr-2" />
          Log Meal
        </Button>

        {/* Meal History */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Today's Meals</h3>
          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Breakfast</h4>
                  <p className="text-sm text-muted-foreground">Oatmeal with berries</p>
                  <p className="text-xs text-muted-foreground mt-1">8:30 AM</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-stat-calories">320</p>
                  <p className="text-xs text-muted-foreground">kcal</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Lunch</h4>
                  <p className="text-sm text-muted-foreground">Chicken salad</p>
                  <p className="text-xs text-muted-foreground mt-1">12:45 PM</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-stat-calories">520</p>
                  <p className="text-xs text-muted-foreground">kcal</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Snack</h4>
                  <p className="text-sm text-muted-foreground">Protein shake</p>
                  <p className="text-xs text-muted-foreground mt-1">3:00 PM</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-stat-calories">180</p>
                  <p className="text-xs text-muted-foreground">kcal</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">Snack</h4>
                  <p className="text-sm text-muted-foreground">Apple & almonds</p>
                  <p className="text-xs text-muted-foreground mt-1">5:30 PM</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-stat-calories">220</p>
                  <p className="text-xs text-muted-foreground">kcal</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Weekly Summary */}
        <Card className="p-5 bg-secondary">
          <h3 className="font-semibold mb-3">This Week</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg. Daily Calories</p>
              <p className="text-2xl font-bold">1,842</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">On Track</p>
              <p className="text-2xl font-bold text-primary">6/7</p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Nutrition;
