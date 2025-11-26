export type MockTest = {
  id: string;
  name: string;
  durationMinutes: number;
};

export type ExamAttempt = {
  id: string;
  testId: string;
  testName: string;
  startTime: string;
  endTime?: string;
  durationMinutes?: number;
  parentConfirmedPinned: boolean;
  parentConfirmedUnpinned: boolean;
  notes?: string;
};

export type ActiveExamState = {
  attemptId: string;
  testId: string;
  testName: string;
  durationMinutes: number;
  startTime: string;
};
