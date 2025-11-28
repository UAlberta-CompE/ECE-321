import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BottomNav from "@/components/BottomNav";
import { User, Settings, Bell, Shield, Crown, LogOut, ChevronRight } from "lucide-react";

const Profile = () => {
  const menuItems = [
    { icon: User, label: "Edit Profile", path: "/profile/edit" },
    { icon: Bell, label: "Notifications", path: "/profile/notifications" },
    { icon: Shield, label: "Privacy Settings", path: "/profile/privacy" },
    { icon: Settings, label: "App Settings", path: "/profile/settings" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Profile Header */}
        <Card className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-3xl text-primary-foreground font-bold">
              AJ
            </div>
            <div>
              <h2 className="text-2xl font-bold">Alex Johnson</h2>
              <p className="text-muted-foreground">alex.j@email.com</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold">18</p>
              <p className="text-xs text-muted-foreground">Workouts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">7</p>
              <p className="text-xs text-muted-foreground">Streak</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">1,980</p>
              <p className="text-xs text-muted-foreground">Points</p>
            </div>
          </div>
        </Card>

        {/* Premium Card */}
        <Card className="p-5 bg-gradient-to-br from-stat-streak/20 to-stat-streak/10">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Crown className="w-5 h-5 text-stat-streak" />
                <h3 className="font-bold">KrushIt Premium</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Unlock AI features, ad-free experience, and more
              </p>
            </div>
          </div>
          <Button className="w-full mt-3 rounded-full">
            Upgrade Now
          </Button>
        </Card>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item) => (
            <Card
              key={item.label}
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Your Stats</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Age</span>
              <span className="font-medium">28 years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Height</span>
              <span className="font-medium">175 cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Weight</span>
              <span className="font-medium">72 kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fitness Level</span>
              <span className="font-medium">Intermediate</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Member Since</span>
              <span className="font-medium">Jan 2025</span>
            </div>
          </div>
        </Card>

        {/* Logout */}
        <Button variant="outline" className="w-full rounded-full text-destructive">
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
