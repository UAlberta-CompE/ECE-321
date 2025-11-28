import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Watch, Smartphone, Activity } from "lucide-react";

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4, 5, 6].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full ${
                s <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Authentication */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="text-center space-y-2 mb-6">
              <h2 className="text-2xl font-bold">Create Your Account</h2>
              <p className="text-muted-foreground">Join thousands crushing their fitness goals</p>
            </div>
            <div className="space-y-3">
              <Button className="w-full h-12 bg-white text-foreground border border-border hover:bg-muted" variant="outline">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </Button>
              <Button className="w-full h-12 bg-black text-white hover:bg-black/90">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                Continue with Apple
              </Button>
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-background text-muted-foreground">or</span>
                </div>
              </div>
              <Input type="email" placeholder="Email address" className="h-12" />
              <Input type="password" placeholder="Password" className="h-12" />
              <p className="text-xs text-muted-foreground text-center">
                By continuing, you agree to our Terms & Privacy Policy
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Profile */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Let's get to know you</h2>
            <div className="space-y-3">
              <div>
                <Label>Age</Label>
                <Input type="number" placeholder="25" />
              </div>
              <div>
                <Label>Height (cm)</Label>
                <Input type="number" placeholder="170" />
              </div>
              <div>
                <Label>Weight (kg)</Label>
                <Input type="number" placeholder="70" />
              </div>
              <div>
                <Label>Fitness Level</Label>
                <select className="w-full p-2 border border-border rounded-lg">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Goals */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">What's your goal?</h2>
            <div className="grid gap-3">
              <Card className="p-4 cursor-pointer hover:border-primary transition-colors">
                <h3 className="font-semibold">Lose Weight</h3>
                <p className="text-sm text-muted-foreground">Burn fat and get lean</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-primary transition-colors">
                <h3 className="font-semibold">Build Muscle</h3>
                <p className="text-sm text-muted-foreground">Gain strength and size</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-primary transition-colors">
                <h3 className="font-semibold">Stay Active</h3>
                <p className="text-sm text-muted-foreground">Maintain fitness</p>
              </Card>
              <Card className="p-4 cursor-pointer hover:border-primary transition-colors">
                <h3 className="font-semibold">Improve Endurance</h3>
                <p className="text-sm text-muted-foreground">Run longer, faster</p>
              </Card>
            </div>
          </div>
        )}

        {/* Step 4: Target */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Set your targets</h2>
            <div className="space-y-3">
              <div>
                <Label>Target Weight (kg)</Label>
                <Input type="number" placeholder="65" />
              </div>
              <div>
                <Label>Daily Steps Goal</Label>
                <Input type="number" placeholder="10000" />
              </div>
              <div>
                <Label>Workouts per Week</Label>
                <Input type="number" placeholder="4" />
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Device Sync */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Connect your devices</h2>
            <p className="text-muted-foreground">Sync with your favorite fitness devices</p>
            <div className="grid gap-3">
              <Card className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Watch className="w-5 h-5 text-foreground" />
                  <span className="font-medium">Apple Watch</span>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </Card>
              <Card className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-foreground" />
                  <span className="font-medium">Fitbit</span>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </Card>
              <Card className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-foreground" />
                  <span className="font-medium">Google Fit</span>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </Card>
            </div>
            <Button variant="ghost" className="w-full" onClick={nextStep}>Skip for now</Button>
          </div>
        )}

        {/* Step 6: Completion */}
        {step === 6 && (
          <div className="space-y-6 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-stat-workout/20 flex items-center justify-center">
              <svg className="w-12 h-12 text-stat-workout" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">You're All Set!</h2>
              <p className="text-lg text-muted-foreground">Your personalized 7-day workout plan is ready</p>
            </div>
            <div className="grid gap-3 py-4">
              <Card className="p-4 bg-stat-workout/10 border-stat-workout/20">
                <p className="text-sm font-medium text-stat-workout">✓ Profile Created</p>
              </Card>
              <Card className="p-4 bg-stat-calories/10 border-stat-calories/20">
                <p className="text-sm font-medium text-stat-calories">✓ Goals Set</p>
              </Card>
              <Card className="p-4 bg-stat-steps/10 border-stat-steps/20">
                <p className="text-sm font-medium text-stat-steps">✓ AI Plan Generated</p>
              </Card>
            </div>
          </div>
        )}

        <Button onClick={nextStep} className="w-full h-12 rounded-full" size="lg">
          {step === 6 ? "View My Dashboard" : step === 1 ? "Create Account" : "Continue"}
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
