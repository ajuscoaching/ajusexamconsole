import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { Button } from "@/components/ui/button";
import { CheckCircle, Battery, Volume2, Wifi, Users } from "lucide-react";

export default function Instructions() {
  const navigate = useNavigate();
  const { activeExam } = useExam();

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

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg border border-border shadow-card p-6 md:p-8 mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Before You Start</h1>
            <div className="flex items-center gap-2 text-muted-foreground mb-6">
              <span className="font-semibold text-primary">{activeExam.testName}</span>
              <span>•</span>
              <span>{activeExam.durationMinutes} minutes</span>
            </div>

            <h2 className="text-xl font-semibold text-foreground mb-4">
              Important Instructions for Students
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Battery className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Check Battery</p>
                  <p className="text-sm text-muted-foreground">
                    Make sure your phone is at least 50% charged or keep it plugged in
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Quiet Environment</p>
                  <p className="text-sm text-muted-foreground">
                    Sit in a quiet place where you won't be disturbed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Volume2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Enable Do Not Disturb</p>
                  <p className="text-sm text-muted-foreground">
                    Turn on Do Not Disturb mode to avoid notifications
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Wifi className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Close Other Apps</p>
                  <p className="text-sm text-muted-foreground">
                    Close all other apps to avoid distractions
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Inform Your Parent</p>
                  <p className="text-sm text-muted-foreground">
                    Let your parent or guardian know you're starting the test. They will help with
                    App Pinning setup
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted rounded-lg p-4 mb-6">
              <p className="text-sm text-foreground">
                <strong>Remember:</strong> Once you proceed, your parent will help pin the National
                Test Abhyas app. After that, you won't be able to switch to other apps until the
                test is complete.
              </p>
            </div>

            <Button size="lg" className="w-full shadow-button" onClick={() => navigate("/parent")}>
              Proceed to Parent Instructions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
