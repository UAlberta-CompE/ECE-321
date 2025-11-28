import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/BottomNav";
import { Trophy, Users, TrendingUp, Medal } from "lucide-react";

const Teams = () => {
  const leaderboard = [
    { rank: 1, name: "Alex Johnson", points: 2450, avatar: "🏃" },
    { rank: 2, name: "Sarah Williams", points: 2320, avatar: "💪" },
    { rank: 3, name: "Mike Chen", points: 2180, avatar: "🚴" },
    { rank: 4, name: "Emily Davis", points: 2050, avatar: "🏋️" },
    { rank: 5, name: "You", points: 1980, avatar: "🔥" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Teams</h1>
          <p className="text-muted-foreground">Compete and motivate together</p>
        </div>

        {/* Current Team */}
        <Card className="p-5 bg-gradient-to-br from-stat-streak/20 to-stat-streak/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-stat-streak/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-stat-streak" />
            </div>
            <div>
              <h3 className="font-bold">Morning Warriors</h3>
              <p className="text-sm text-muted-foreground">24 members</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center pt-4 border-t border-border/50">
            <div>
              <p className="text-2xl font-bold text-stat-streak">12</p>
              <p className="text-xs text-muted-foreground">Team Rank</p>
            </div>
            <div>
              <p className="text-2xl font-bold">18.4k</p>
              <p className="text-xs text-muted-foreground">Team Points</p>
            </div>
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-xs text-muted-foreground">Members</p>
            </div>
          </div>
        </Card>

        {/* Weekly Challenge */}
        <Card className="p-5 bg-accent/10">
          <div className="flex items-center gap-2 mb-3">
            <Medal className="w-5 h-5 text-accent" />
            <h3 className="font-semibold">Weekly Challenge</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Complete 5 workouts this week to earn bonus points
          </p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span className="font-semibold">4/5 workouts</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-accent" style={{ width: "80%" }} />
            </div>
          </div>
        </Card>

        {/* Leaderboard */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Leaderboard</h3>
            <Button variant="ghost" size="sm">This Week</Button>
          </div>
          <div className="space-y-2">
            {leaderboard.map((user) => (
              <Card
                key={user.rank}
                className={`p-4 ${user.name === "You" ? "border-primary bg-primary/5" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-lg">
                    {user.rank <= 3 ? (
                      <Trophy
                        className={`w-5 h-5 ${
                          user.rank === 1
                            ? "text-stat-streak"
                            : user.rank === 2
                            ? "text-muted-foreground"
                            : "text-stat-calories"
                        }`}
                      />
                    ) : (
                      user.rank
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.points} points</p>
                  </div>
                  <span className="text-2xl">{user.avatar}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Join Team */}
        <Button className="w-full h-12 rounded-full" size="lg">
          <Users className="w-5 h-5 mr-2" />
          Browse Teams
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Teams;
