import { MockTest } from "@/types/exam";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

interface TestCardProps {
  test: MockTest;
  onSelect: (test: MockTest) => void;
}

export function TestCard({ test, onSelect }: TestCardProps) {
  return (
    <div className="bg-gradient-card rounded-lg border border-border p-6 shadow-card hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-foreground mb-3">{test.name}</h3>
      <div className="flex items-center text-muted-foreground mb-4">
        <Clock className="w-4 h-4 mr-2" />
        <span>{test.durationMinutes} minutes</span>
      </div>
      <Button onClick={() => onSelect(test)} className="w-full">
        Select Test
      </Button>
    </div>
  );
}
