import { useEffect, useState } from "react";

interface TimerDisplayProps {
  startTime: string;
  durationMinutes: number;
  onTimeUp?: () => void;
}

export function TimerDisplay({ startTime, durationMinutes, onTimeUp }: TimerDisplayProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => {
    const calculateRemaining = () => {
      const start = new Date(startTime).getTime();
      const now = Date.now();
      const elapsed = Math.floor((now - start) / 1000);
      const total = durationMinutes * 60;
      const remaining = Math.max(0, total - elapsed);

      setRemainingSeconds(remaining);

      if (remaining === 0 && onTimeUp) {
        onTimeUp();
      }
    };

    calculateRemaining();
    const interval = setInterval(calculateRemaining, 1000);

    return () => clearInterval(interval);
  }, [startTime, durationMinutes, onTimeUp]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  const isLowTime = remainingSeconds > 0 && remainingSeconds <= 300; // Last 5 minutes

  return (
    <div className="text-center">
      <div
        className={`text-6xl font-bold tabular-nums ${
          remainingSeconds === 0
            ? "text-destructive"
            : isLowTime
            ? "text-accent"
            : "text-primary"
        }`}
      >
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </div>
      <p className="text-sm text-muted-foreground mt-2">
        {remainingSeconds === 0 ? "Time's up!" : "Time remaining"}
      </p>
    </div>
  );
}
