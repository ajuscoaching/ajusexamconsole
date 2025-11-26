import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export default function Completion() {
  const navigate = useNavigate();
  const { activeExam, completeExam } = useExam();
  const [confirmed, setConfirmed] = useState(false);
  const [notes, setNotes] = useState("");
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!activeExam) {
      return;
    }

    const start = new Date(activeExam.startTime);
    const now = new Date();
    const durationMinutes = Math.round((now.getTime() - start.getTime()) / 60000);
    setDuration(durationMinutes);
  }, [activeExam]);

  if (!activeExam) {
    return (
      <div className="min-h-[calc(100vh-73px)] bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            No active exam to complete. If you just finished an exam, it may already be saved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => navigate("/tests")}>Start New Test</Button>
            <Button variant="outline" onClick={() => navigate("/dashboard")}>
              View Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveAndFinish = () => {
    completeExam(activeExam.attemptId, notes);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg border border-border shadow-card p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Mock Test Completed!</h1>
              <p className="text-muted-foreground">Great job on completing the test</p>
            </div>

            <div className="bg-gradient-card rounded-lg border border-border p-6 mb-6">
              <h2 className="font-semibold text-foreground mb-4">{activeExam.testName}</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Duration</p>
                  <p className="font-semibold text-foreground">{duration} minutes</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Status</p>
                  <p className="font-semibold text-success">Completed</p>
                </div>
              </div>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">For Parent/Guardian:</p>
                <p className="text-sm text-muted-foreground">
                  Please unpin the National Test Abhyas app using your screen lock PIN/password. Do
                  not share the PIN with the student.
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                <Checkbox
                  id="confirm-unpin"
                  checked={confirmed}
                  onCheckedChange={(checked) => setConfirmed(checked === true)}
                />
                <label
                  htmlFor="confirm-unpin"
                  className="text-sm font-medium text-foreground cursor-pointer leading-relaxed"
                >
                  I confirm that I have unpinned the app
                </label>
              </div>

              <div>
                <label htmlFor="notes" className="text-sm font-medium text-foreground mb-2 block">
                  Student Notes or Comments (Optional)
                </label>
                <Textarea
                  id="notes"
                  placeholder="Add any notes about how the test went, questions you found difficult, etc."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>

            <Button
              size="lg"
              className="w-full shadow-button"
              disabled={!confirmed}
              onClick={handleSaveAndFinish}
            >
              Save and Finish
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
