import { useNavigate } from "react-router-dom";
import { useExam } from "@/context/ExamContext";
import { TestCard } from "@/components/TestCard";
import { MockTest } from "@/types/exam";
import { AlertCircle } from "lucide-react";

export default function Tests() {
  const navigate = useNavigate();
  const { tests, startExam } = useExam();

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

  const handleSelectTest = (test: MockTest) => {
    const testWithDynamicName = {
      ...test,
      name: generateDynamicTestName()
    };
    startExam(testWithDynamicName);
    navigate("/instructions");
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-4">Select Your Mock Test</h1>
          
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-8 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              Choose which mock test you are about to attempt. The actual questions will appear in
              the <strong>National Test Abhyas app</strong> on your phone.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {tests.map((test) => (
              <TestCard key={test.id} test={test} onSelect={handleSelectTest} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
