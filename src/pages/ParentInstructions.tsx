import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ShieldCheck } from "lucide-react";

export default function ParentInstructions() {
  const navigate = useNavigate();
  const { activeExam, markParentPinned } = useExam();
  const [confirmed, setConfirmed] = useState(false);

  if (!activeExam) {
    return (
      <div className="min-h-[calc(100vh-73px)] bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No active exam. Please select a test first.</p>
          <Button onClick={() => navigate("/tests")}>Go to Test Selection</Button>
        </div>
      </div>
    );
  }

  const handleStartTimer = () => {
    markParentPinned(activeExam.attemptId);
    navigate("/exam");
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg border border-border shadow-card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  Parent Instructions
                </h1>
                <p className="text-sm text-muted-foreground">App Pinning Setup</p>
              </div>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
              <p className="text-sm font-medium text-foreground">
                Dear Parent/Guardian, please follow these steps to enable App Pinning for the exam:
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-primary-foreground text-sm font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      Open National Test Abhyas App
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Launch the National Test Abhyas app on this phone
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-primary-foreground text-sm font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Access Recent Apps</p>
                    <p className="text-sm text-muted-foreground">
                      Open the Recent Apps view (usually by swiping up and holding, or pressing the
                      recent apps button)
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-primary-foreground text-sm font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      Find and Pin the Abhyas App
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Locate the National Test Abhyas app card in recent apps. Tap the app icon at
                      the top of the card, then select "Pin" or look for a pin icon
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-primary-foreground text-sm font-bold">
                    4
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Enable Screen Lock</p>
                    <p className="text-sm text-muted-foreground">
                      Make sure "Require screen lock to unpin" is enabled in your phone's security
                      settings. This prevents the student from unpinning the app
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-primary-foreground text-sm font-bold">
                    5
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Keep Phone Ready</p>
                    <p className="text-sm text-muted-foreground">
                      Keep the phone unlocked and preferably plugged in during the exam
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
              <p className="text-sm font-medium text-foreground mb-2">⚠️ Important</p>
              <p className="text-sm text-muted-foreground">
                Once pinned, the student will only be able to use the National Test Abhyas app.
                They won't be able to switch to other apps, make calls, or access notifications
                until you unpin it using your screen lock PIN/password.
              </p>
            </div>

            <div className="flex items-start gap-3 mb-6 p-4 bg-muted rounded-lg">
              <Checkbox
                id="confirm-pin"
                checked={confirmed}
                onCheckedChange={(checked) => setConfirmed(checked === true)}
              />
              <label
                htmlFor="confirm-pin"
                className="text-sm font-medium text-foreground cursor-pointer leading-relaxed"
              >
                I confirm that I have pinned the National Test Abhyas app and the student cannot
                switch to other apps
              </label>
            </div>

            <Button
              size="lg"
              className="w-full shadow-button"
              disabled={!confirmed}
              onClick={handleStartTimer}
            >
              I have pinned the Abhyas app – Start Timer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
