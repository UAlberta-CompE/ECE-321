import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Sparkles, Dumbbell, Home as HomeIcon, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AIWorkout = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [generating, setGenerating] = useState(false);

  const goals = [
    { id: "muscle", name: "Build Muscle", desc: "Gain strength and size" },
    { id: "fat", name: "Lose Fat", desc: "Burn calories and get lean" },
    { id: "endurance", name: "Improve Endurance", desc: "Build stamina" },
    { id: "tone", name: "Tone Up", desc: "Sculpt and define" },
  ];

  const equipment = [
    { id: "bodyweight", name: "Bodyweight Only", icon: "💪" },
    { id: "dumbbells", name: "Dumbbells", icon: "🏋️" },
    { id: "barbell", name: "Barbell & Weights", icon: "🏋️‍♂️" },
    { id: "machines", name: "Gym Machines", icon: "⚙️" },
  ];

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setStep(4);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => step === 1 ? navigate("/workouts") : setStep(step - 1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">AI Workout Generator</h1>
            <p className="text-sm text-muted-foreground">Personalized for you</p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full ${
                s <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Goal Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">What's your primary goal?</h2>
            <div className="grid gap-3">
              {goals.map((goal) => (
                <Card
                  key={goal.id}
                  className="p-4 cursor-pointer hover:border-primary transition-colors"
                  onClick={() => setStep(2)}
                >
                  <h3 className="font-semibold">{goal.name}</h3>
                  <p className="text-sm text-muted-foreground">{goal.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Equipment */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">What equipment do you have?</h2>
            <div className="grid gap-3">
              {equipment.map((eq) => (
                <Card
                  key={eq.id}
                  className="p-4 cursor-pointer hover:border-primary transition-all hover:scale-[1.02]"
                  onClick={() => setStep(3)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{eq.icon}</span>
                    <h3 className="font-semibold">{eq.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Confirm & Generate */}
        {step === 3 && !generating && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Review Your Preferences</h2>
            <Card className="p-5 space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Goal</p>
                <p className="font-semibold">Build Muscle</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Equipment</p>
                <p className="font-semibold">Full Gym Access</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fitness Level</p>
                <p className="font-semibold">Intermediate</p>
              </div>
            </Card>
            <Button
              onClick={handleGenerate}
              className="w-full h-12 rounded-full"
              size="lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Generate My Plan
            </Button>
          </div>
        )}

        {/* Generating Animation */}
        {generating && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 animate-ping">
                <Sparkles className="w-16 h-16 text-primary opacity-20" />
              </div>
              <Sparkles className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <p className="text-xl font-semibold mt-6">Generating your plan...</p>
            <p className="text-muted-foreground">This will take just a moment</p>
            <div className="flex gap-2 mt-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }}></div>
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }}></div>
              <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }}></div>
            </div>
          </div>
        )}

        {/* Step 4: Plan Overview */}
        {step === 4 && (
          <div className="space-y-6">
            <Card className="p-5 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
              <Zap className="w-8 h-8 mb-3" />
              <h2 className="text-2xl font-bold mb-2">7-Day Muscle Builder</h2>
              <p className="text-sm opacity-90">
                Customized plan for intermediate level with full gym access
              </p>
            </Card>

            <div className="space-y-3">
              <h3 className="font-semibold">Workout Schedule</h3>
              {[
                { day: "Monday", focus: "Chest & Triceps", exercises: 6 },
                { day: "Tuesday", focus: "Back & Biceps", exercises: 6 },
                { day: "Wednesday", focus: "Rest Day", exercises: 0 },
                { day: "Thursday", focus: "Legs & Core", exercises: 7 },
                { day: "Friday", focus: "Shoulders & Abs", exercises: 6 },
                { day: "Saturday", focus: "Full Body Circuit", exercises: 8 },
                { day: "Sunday", focus: "Rest & Recovery", exercises: 0 },
              ].map((day, idx) => (
                <Card key={idx} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{day.day}</p>
                      <p className="text-sm text-muted-foreground">{day.focus}</p>
                    </div>
                    {day.exercises > 0 && (
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">{day.exercises}</p>
                        <p className="text-xs text-muted-foreground">exercises</p>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => navigate("/workouts")}
                className="rounded-full"
              >
                Back to Workouts
              </Button>
              <Button
                onClick={() => navigate("/workout-session")}
                className="rounded-full"
              >
                Start Today
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIWorkout;
