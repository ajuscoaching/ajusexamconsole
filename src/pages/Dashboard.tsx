import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { Button } from "@/components/ui/button";
import { exportAttemptsAsJSON } from "@/utils/storage";
import { format } from "date-fns";
import { Download, Home, CheckCircle, XCircle, Clock, Calendar } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const { attempts } = useExam();

  const sortedAttempts = [...attempts].sort(
    (a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
  );

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Teacher Dashboard</h1>
              <p className="text-muted-foreground">Review all mock test attempts</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => navigate("/")}>
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
              {attempts.length > 0 && (
                <Button variant="outline" onClick={exportAttemptsAsJSON}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              )}
            </div>
          </div>

          {sortedAttempts.length === 0 ? (
            <div className="bg-card rounded-lg border border-border shadow-card p-12 text-center">
              <div className="max-w-md mx-auto">
                <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No Exam Attempts Yet
                </h3>
                <p className="text-muted-foreground mb-6">
                  Ask your student to start a mock test from the landing page.
                </p>
                <Button onClick={() => navigate("/tests")}>Start a Mock Test</Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedAttempts.map((attempt) => {
                const startDate = new Date(attempt.startTime);
                const endDate = attempt.endTime ? new Date(attempt.endTime) : null;

                return (
                  <div
                    key={attempt.id}
                    className="bg-card rounded-lg border border-border shadow-card p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-3">
                          {attempt.testName}
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <div className="flex items-center gap-2 text-muted-foreground mb-1">
                              <Calendar className="w-4 h-4" />
                              <span className="text-xs font-medium">Started</span>
                            </div>
                            <p className="text-sm font-medium text-foreground">
                              {format(startDate, "MMM dd, yyyy")}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {format(startDate, "h:mm a")}
                            </p>
                          </div>

                          {endDate && (
                            <div>
                              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                <Clock className="w-4 h-4" />
                                <span className="text-xs font-medium">Completed</span>
                              </div>
                              <p className="text-sm font-medium text-foreground">
                                {format(endDate, "MMM dd, yyyy")}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {format(endDate, "h:mm a")}
                              </p>
                            </div>
                          )}
                        </div>

                        {attempt.notes && (
                          <div className="bg-muted rounded-lg p-3 mb-4">
                            <p className="text-xs font-medium text-muted-foreground mb-1">Notes</p>
                            <p className="text-sm text-foreground">{attempt.notes}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-3 md:items-end">
                        {attempt.durationMinutes !== undefined && (
                          <div className="bg-primary/10 rounded-lg px-4 py-2">
                            <p className="text-xs text-muted-foreground mb-1">Duration</p>
                            <p className="text-lg font-bold text-primary">
                              {attempt.durationMinutes} min
                            </p>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          <div
                            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ${
                              attempt.parentConfirmedPinned
                                ? "bg-success/10 text-success"
                                : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {attempt.parentConfirmedPinned ? (
                              <CheckCircle className="w-3.5 h-3.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" />
                            )}
                            <span className="font-medium">
                              {attempt.parentConfirmedPinned ? "Pinned" : "Not Pinned"}
                            </span>
                          </div>

                          <div
                            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ${
                              attempt.parentConfirmedUnpinned
                                ? "bg-success/10 text-success"
                                : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {attempt.parentConfirmedUnpinned ? (
                              <CheckCircle className="w-3.5 h-3.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" />
                            )}
                            <span className="font-medium">
                              {attempt.parentConfirmedUnpinned ? "Unpinned" : "Not Unpinned"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
