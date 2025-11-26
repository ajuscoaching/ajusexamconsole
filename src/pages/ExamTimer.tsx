import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { Button } from "@/components/ui/button";
import { TimerDisplay } from "@/components/TimerDisplay";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Clock, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function ExamTimer() {
  const navigate = useNavigate();
  const { activeExam, finishEarly } = useExam();
  const [timeUp, setTimeUp] = useState(false);

  useEffect(() => {
    if (!activeExam) {
      navigate("/tests");
    }
  }, [activeExam, navigate]);

  if (!activeExam) {
    return null;
  }

  const startDate = new Date(activeExam.startTime);
  const endDate = new Date(startDate.getTime() + activeExam.durationMinutes * 60000);

  const handleFinishEarly = () => {
    finishEarly(activeExam.attemptId);
    navigate("/complete");
  };

  const handleTimeUp = () => {
    setTimeUp(true);
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg border border-border shadow-card p-6 md:p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {activeExam.testName}
              </h1>
              <p className="text-sm text-muted-foreground">Exam in Progress</p>
            </div>

            <div className="bg-gradient-hero rounded-lg p-8 mb-8 shadow-lg">
              <TimerDisplay
                startTime={activeExam.startTime}
                durationMinutes={activeExam.durationMinutes}
                onTimeUp={handleTimeUp}
              />
            </div>

            {timeUp ? (
              <div className="space-y-4">
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 text-center">
                  <p className="text-lg font-semibold text-destructive mb-2">Exam Time is Over!</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Please ask the parent to unpin the National Test Abhyas app.
                  </p>
                  <Button
                    size="lg"
                    className="shadow-button"
                    onClick={() => navigate("/complete")}
                  >
                    Go to Completion Page
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-primary/5 border border-primary/10 rounded-lg p-4 mb-6">
                  <p className="text-sm text-foreground text-center mb-2">
                    <strong>Focus on the National Test Abhyas app</strong>
                  </p>
                  <p className="text-xs text-muted-foreground text-center">
                    This timer will continue even if you switch apps. App Pinning will prevent you
                    from opening other apps.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs font-medium">Started At</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      {format(startDate, "h:mm a")}
                    </p>
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs font-medium">Expected End</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      {format(endDate, "h:mm a")}
                    </p>
                  </div>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                      Finish Exam Early
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Finish Exam Early?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to finish the exam early? This action cannot be
                        undone. Make sure you've completed all questions in the National Test
                        Abhyas app.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleFinishEarly}>
                        Yes, Finish Early
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
