import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Analytics = () => {
  const navigate = useNavigate();

  const weeklyData = [
    { day: "Mon", calories: 380, workouts: 1 },
    { day: "Tue", calories: 420, workouts: 1 },
    { day: "Wed", calories: 0, workouts: 0 },
    { day: "Thu", calories: 450, workouts: 1 },
    { day: "Fri", calories: 390, workouts: 1 },
    { day: "Sat", calories: 520, workouts: 1 },
    { day: "Sun", calories: 0, workouts: 0 },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/home")}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Analytics</h1>
              <p className="text-sm text-muted-foreground">Track your progress</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            This Month
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Workouts</p>
            <p className="text-3xl font-bold">18</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-stat-workout" />
              <span className="text-xs text-stat-workout">+12% vs last month</span>
            </div>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Calories Burned</p>
            <p className="text-3xl font-bold">7.2k</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-stat-calories" />
              <span className="text-xs text-stat-calories">+8% vs last month</span>
            </div>
          </Card>
        </div>

        {/* Weekly Workout Frequency */}
        <Card className="p-5">
          <h3 className="font-semibold mb-4">Weekly Workout Frequency</h3>
          <div className="flex justify-between items-end h-40 px-2">
            {weeklyData.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full flex flex-col justify-end h-full">
                  <div 
                    className={`w-full rounded-t-lg transition-all ${
                      day.workouts > 0 ? 'bg-stat-workout' : 'bg-muted'
                    }`}
                    style={{ height: `${day.workouts * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Calories Chart */}
        <Card className="p-5">
          <h3 className="font-semibold mb-4">Weekly Calories Burned</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="day" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="calories"
                stroke="hsl(var(--stat-calories))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--stat-calories))", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Streak Card */}
        <Card className="p-5 bg-gradient-to-br from-stat-streak/20 to-stat-streak/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
              <p className="text-5xl font-bold text-stat-streak">7</p>
              <p className="text-sm text-muted-foreground mt-1">days</p>
            </div>
            <div className="text-6xl">🔥</div>
          </div>
          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Longest Streak</span>
              <span className="font-semibold">14 days</span>
            </div>
          </div>
        </Card>

        {/* Goal Progress */}
        <Card className="p-5">
          <h3 className="font-semibold mb-4">Monthly Goals</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Weight Loss</span>
                <span className="font-semibold">2.3 / 3 kg</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: "77%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Monthly Workouts</span>
                <span className="font-semibold">18 / 20</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-stat-workout" style={{ width: "90%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Average Steps/Day</span>
                <span className="font-semibold">8,900 / 10,000</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-stat-steps" style={{ width: "89%" }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🏆</div>
              <div>
                <p className="font-semibold text-sm">Week Warrior</p>
                <p className="text-xs text-muted-foreground">5 workouts in a week</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-3xl">💪</div>
              <div>
                <p className="font-semibold text-sm">Strength Master</p>
                <p className="text-xs text-muted-foreground">10 strength workouts</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-3xl">🔥</div>
              <div>
                <p className="font-semibold text-sm">Hot Streak</p>
                <p className="text-xs text-muted-foreground">7 day streak achieved</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
