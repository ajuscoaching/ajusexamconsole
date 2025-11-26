import { MockTest, ExamAttempt, ActiveExamState } from "@/types/exam";

const MOCK_TESTS_KEY = "ajus_mock_tests";
const EXAM_ATTEMPTS_KEY = "ajus_exam_attempts";
const ACTIVE_EXAM_KEY = "ajus_active_exam";

const DEFAULT_TESTS: MockTest[] = [
  {
    id: "test-1",
    name: "Math – NCERT Ex 3.2 Practice",
    durationMinutes: 60,
  },
  {
    id: "test-2",
    name: "Physics – Kinematics Mock 1",
    durationMinutes: 60,
  },
  {
    id: "test-3",
    name: "Chemistry – Mole Concept Test",
    durationMinutes: 45,
  },
];

export function getMockTests(): MockTest[] {
  const stored = localStorage.getItem(MOCK_TESTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with default tests
  localStorage.setItem(MOCK_TESTS_KEY, JSON.stringify(DEFAULT_TESTS));
  return DEFAULT_TESTS;
}

export function getExamAttempts(): ExamAttempt[] {
  const stored = localStorage.getItem(EXAM_ATTEMPTS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveExamAttempt(attempt: ExamAttempt): void {
  const attempts = getExamAttempts();
  const index = attempts.findIndex((a) => a.id === attempt.id);
  if (index >= 0) {
    attempts[index] = attempt;
  } else {
    attempts.push(attempt);
  }
  localStorage.setItem(EXAM_ATTEMPTS_KEY, JSON.stringify(attempts));
}

export function getActiveExam(): ActiveExamState | null {
  const stored = localStorage.getItem(ACTIVE_EXAM_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function setActiveExam(state: ActiveExamState | null): void {
  if (state) {
    localStorage.setItem(ACTIVE_EXAM_KEY, JSON.stringify(state));
  } else {
    localStorage.removeItem(ACTIVE_EXAM_KEY);
  }
}

export function exportAttemptsAsJSON(): void {
  const attempts = getExamAttempts();
  const dataStr = JSON.stringify(attempts, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `exam-attempts-${new Date().toISOString().split("T")[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
