import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Heart, Timer, Check, Play, Pause, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WorkoutSession = () => {
  const navigate = useNavigate();
  const [currentExercise, setCurrentExercise] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [restTime, setRestTime] = useState(90);
  const [isResting, setIsResting] = useState(false);

  const exercises = [
    { name: "Bench Press", sets: 4, reps: 10, weight: "60 kg", image: "💪" },
    { name: "Incline Dumbbell Press", sets: 3, reps: 12, weight: "22.5 kg", image: "🏋️" },
    { name: "Cable Flyes", sets: 3, reps: 15, weight: "15 kg", image: "💪" },
    { name: "Tricep Pushdowns", sets: 3, reps: 12, weight: "20 kg", image: "💪" },
    { name: "Overhead Tricep Extension", sets: 3, reps: 12, weight: "15 kg", image: "🏋️" },
  ];

  useEffect(() => {
    if (isResting && restTime > 0) {
      const timer = setTimeout(() => setRestTime(restTime - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (restTime === 0) {
      setIsResting(false);
      setRestTime(90);
    }
  }, [isResting, restTime]);

  const handleComplete = () => {
    setCompleted(true);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2">Workout Complete! 🎉</h2>
            <p className="text-muted-foreground">Great job crushing it today!</p>
          </div>

          <Card className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Duration</span>
              <span className="text-2xl font-bold">45:23</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Calories Burned</span>
              <span className="text-2xl font-bold text-stat-calories">385</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Exercises Completed</span>
              <span className="text-2xl font-bold">5</span>
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-accent/20 to-accent/10 border-accent/30">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              AI Performance Feedback
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-lg">💪</span>
                <p className="text-sm text-foreground">
                  <strong>Great form!</strong> Your bench press technique has improved significantly.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-lg">📈</span>
                <p className="text-sm text-foreground">
                  <strong>Next Session:</strong> Consider increasing weight by 5kg for continued progress.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-lg">🎯</span>
                <p className="text-sm text-foreground">
                  <strong>Recommendation:</strong> Add 2 more sets of flyes to maximize chest activation.
                </p>
              </div>
            </div>
          </Card>

          <Button
            onClick={() => navigate("/home")}
            className="w-full h-12 rounded-full"
            size="lg"
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/home")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2 px-3 py-2 bg-stat-calories/10 rounded-full">
            <Timer className="w-4 h-4 text-stat-calories" />
            <span className="font-mono font-semibold text-stat-calories">23:45</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-stat-calories/10 rounded-full">
            <Heart className="w-4 h-4 text-stat-calories" />
            <span className="font-mono font-semibold text-stat-calories">142</span>
          </div>
        </div>

        {/* Workout Title */}
        <div>
          <h1 className="text-2xl font-bold">Upper Body Blast</h1>
          <p className="text-muted-foreground">Exercise {currentExercise + 1} of {exercises.length}</p>
        </div>

        {/* Current Exercise */}
        <Card className="p-6 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl">{exercises[currentExercise].image}</div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{exercises[currentExercise].name}</h2>
              <p className="text-sm opacity-80">Focus on form and controlled movement</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold">{exercises[currentExercise].sets}</p>
              <p className="text-sm opacity-80">Sets</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{exercises[currentExercise].reps}</p>
              <p className="text-sm opacity-80">Reps</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{exercises[currentExercise].weight}</p>
              <p className="text-sm opacity-80">Weight</p>
            </div>
          </div>
        </Card>

        {/* Rest Timer */}
        <Card className="p-5 text-center">
          <p className="text-sm text-muted-foreground mb-2">Rest Between Sets</p>
          <p className={`text-6xl font-mono font-bold ${isResting ? 'text-primary animate-pulse' : 'text-muted-foreground'}`}>
            {Math.floor(restTime / 60)}:{String(restTime % 60).padStart(2, '0')}
          </p>
          <Button 
            variant={isResting ? "destructive" : "default"}
            className="mt-4 rounded-full" 
            onClick={() => {
              setIsResting(!isResting);
              if (!isResting) setRestTime(90);
            }}
          >
            {isResting ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Stop Timer
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Start Rest Timer
              </>
            )}
          </Button>
        </Card>

        {/* Exercise List */}
        <div className="space-y-2">
          {exercises.map((exercise, idx) => (
            <Card
              key={idx}
              className={`p-4 ${
                idx === currentExercise ? "border-primary" : ""
              } ${idx < currentExercise ? "opacity-50" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{exercise.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {exercise.sets} × {exercise.reps} @ {exercise.weight}
                  </p>
                </div>
                {idx < currentExercise && (
                  <Check className="w-5 h-5 text-primary" />
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          {currentExercise < exercises.length - 1 ? (
            <>
              <Button variant="outline" className="rounded-full">Skip</Button>
              <Button
                onClick={() => setCurrentExercise(currentExercise + 1)}
                className="rounded-full"
              >
                Next Exercise
              </Button>
            </>
          ) : (
            <Button
              onClick={handleComplete}
              className="col-span-2 rounded-full h-12"
              size="lg"
            >
              Finish Workout
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkoutSession;
