import { Link } from "react-router-dom";
import { GraduationCap, LayoutDashboard } from "lucide-react";

export function Header() {
  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <GraduationCap className="w-6 h-6" />
          <span>Ajus Exam Console</span>
        </Link>
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span className="hidden sm:inline">Teacher Dashboard</span>
        </Link>
      </div>
    </header>
  );
}
