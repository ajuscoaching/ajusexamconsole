import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { MockTest } from "@/types/exam";
import { AlertCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Tests() {
  const navigate = useNavigate();
  const { startExam } = useExam();
  const [customDuration, setCustomDuration] = useState("");
  const [durationError, setDurationError] = useState("");

  const generateDynamicTestName = (): string => {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = now.toLocaleString('en-US', { month: 'short' });
    const year = now.getFullYear();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    
    return `Mock Test – ${day} ${month} ${year} – ${displayHours}:${minutes} ${ampm}`;
  };

  const handleSelectDuration = (durationMinutes: number) => {
    if (durationMinutes <= 0) {
      return;
    }

    const genericTest: MockTest = {
      id: "generic-test",
      name: "Mock Test",
      durationMinutes
    };

    const testWithDynamicName = {
      ...genericTest,
      name: generateDynamicTestName()
    };
    startExam(testWithDynamicName);
    navigate("/instructions");
  };

  const validateCustomDuration = (value: string) => {
    if (!value) {
      setDurationError("");
      return false;
    }
    
    const duration = parseInt(value);
    
    if (isNaN(duration)) {
      setDurationError("Please enter a valid number");
      return false;
    }
    
    if (duration < 1) {
      setDurationError("Duration must be at least 1 minute");
      return false;
    }
    
    if (duration > 300) {
      setDurationError("Duration cannot exceed 300 minutes");
      return false;
    }
    
    setDurationError("");
    return true;
  };

  const handleCustomDurationChange = (value: string) => {
    setCustomDuration(value);
    validateCustomDuration(value);
  };

  const handleCustomDuration = () => {
    const duration = parseInt(customDuration);
    if (validateCustomDuration(customDuration)) {
      handleSelectDuration(duration);
    }
  };

  const durationOptions = [15, 30, 45, 60, 90, 120, 180];

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-4">Start Your Mock Test</h1>
          
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-8 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              Choose the test duration. The actual questions will appear in
              the <strong>National Test Abhyas app</strong> on your phone.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 shadow-sm mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Mock Test</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Select Duration:</h3>
                <div className="grid grid-cols-2 gap-3">
                  {durationOptions.map((duration) => (
                    <Button
                      key={duration}
                      variant="outline"
                      className="h-auto py-4"
                      onClick={() => handleSelectDuration(duration)}
                    >
                      <span className="text-lg font-semibold">{duration}</span>
                      <span className="text-sm text-muted-foreground ml-1">min</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Custom Duration:</h3>
                <div className="space-y-2">
                  <div className="flex gap-3">
                    <Input
                      type="number"
                      placeholder="Enter minutes"
                      value={customDuration}
                      onChange={(e) => handleCustomDurationChange(e.target.value)}
                      min="1"
                      max="300"
                      className="flex-1"
                    />
                    <Button
                      onClick={handleCustomDuration}
                      disabled={!customDuration || !!durationError}
                    >
                      Start
                    </Button>
                  </div>
                  {durationError && (
                    <p className="text-sm text-destructive">{durationError}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
