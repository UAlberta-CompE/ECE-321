import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const WorkoutLog = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  const handleSave = () => {
    if (!exercise || !sets || !reps) {
      toast({
        title: "Missing Information",
        description: "Please fill in exercise name, sets, and reps",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Exercise Logged! 💪",
      description: `${exercise} - ${sets} sets × ${reps} reps saved successfully`,
    });
    // Clear form
    setExercise("");
    setSets("");
    setReps("");
    setWeight("");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/home")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Log Exercise</h1>
            <p className="text-sm text-muted-foreground">Manual entry</p>
          </div>
        </div>

        <Card className="p-5 space-y-4">
          <div>
            <Label>Exercise Name</Label>
            <Input 
              placeholder="e.g., Bench Press" 
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label>Sets</Label>
              <Input 
                type="number" 
                placeholder="4"
                value={sets}
                onChange={(e) => setSets(e.target.value)}
              />
            </div>
            <div>
              <Label>Reps</Label>
              <Input 
                type="number" 
                placeholder="10"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
              />
            </div>
            <div>
              <Label>Weight (kg)</Label>
              <Input 
                type="number" 
                placeholder="60"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label>Notes (optional)</Label>
            <textarea
              className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              rows={3}
              placeholder="How did it feel? Any observations?"
            />
          </div>
        </Card>

        <Button 
          onClick={handleSave}
          className="w-full h-12 rounded-full" 
          size="lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Save Exercise
        </Button>

        {/* Quick Add Suggestions */}
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Quick Add Popular Exercises</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "Bench Press", icon: "💪" },
              { name: "Squats", icon: "🦵" },
              { name: "Deadlift", icon: "🏋️" },
              { name: "Pull-ups", icon: "💪" },
              { name: "Shoulder Press", icon: "🏋️" },
              { name: "Bicep Curls", icon: "💪" }
            ].map((ex) => (
              <Button 
                key={ex.name} 
                variant="outline" 
                className="rounded-full justify-start" 
                size="sm"
                onClick={() => setExercise(ex.name)}
              >
                <span className="mr-2">{ex.icon}</span>
                {ex.name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutLog;
