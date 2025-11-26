import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Timer, LayoutDashboard, CheckCircle } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-2xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full mb-6 shadow-button">
              <Timer className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Ajus Exam Console
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              This web app helps coordinate mock tests written on the National Test Abhyas app
              using App Pinning and a timer.
            </p>
          </div>

          {/* Features */}
          <div className="grid gap-4 mb-8">
            <div className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border shadow-card">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Guided Setup</h3>
                <p className="text-sm text-muted-foreground">
                  Step-by-step instructions for parents to enable App Pinning
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border shadow-card">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Reliable Timer</h3>
                <p className="text-sm text-muted-foreground">
                  Countdown timer that continues even if you switch apps or reload
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border shadow-card">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Track Progress</h3>
                <p className="text-sm text-muted-foreground">
                  Teacher dashboard to review all mock test attempts
                </p>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-muted border border-border rounded-lg p-4 mb-8">
            <p className="text-sm text-foreground">
              <strong>Note:</strong> You will use this web app for timing and instructions. The
              actual test questions will appear in the National Test Abhyas app on your phone.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="flex-1 text-lg shadow-button"
              onClick={() => navigate("/tests")}
            >
              Start Mock Test
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 text-lg"
              onClick={() => navigate("/dashboard")}
            >
              <LayoutDashboard className="w-5 h-5 mr-2" />
              Teacher Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
