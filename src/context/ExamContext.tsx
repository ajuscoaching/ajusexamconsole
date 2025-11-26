import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { MockTest, ExamAttempt, ActiveExamState } from "@/types/exam";
import {
  getMockTests,
  getExamAttempts,
  saveExamAttempt,
  getActiveExam,
  setActiveExam,
} from "@/utils/storage";

interface ExamContextType {
  tests: MockTest[];
  attempts: ExamAttempt[];
  activeExam: ActiveExamState | null;
  startExam: (test: MockTest) => string;
  markParentPinned: (attemptId: string) => void;
  markParentUnpinned: (attemptId: string) => void;
  completeExam: (attemptId: string, notes?: string) => void;
  finishEarly: (attemptId: string) => void;
  addExamNote: (attemptId: string, note: string) => void;
  refreshAttempts: () => void;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [tests] = useState<MockTest[]>(getMockTests());
  const [attempts, setAttempts] = useState<ExamAttempt[]>(getExamAttempts());
  const [activeExam, setActiveExamState] = useState<ActiveExamState | null>(getActiveExam());

  // Restore active exam on mount
  useEffect(() => {
    const active = getActiveExam();
    if (active) {
      setActiveExamState(active);
    }
  }, []);

  const startExam = (test: MockTest): string => {
    const attemptId = `attempt-${Date.now()}`;
    const startTime = new Date().toISOString();

    const attempt: ExamAttempt = {
      id: attemptId,
      testId: test.id,
      testName: test.name,
      startTime,
      parentConfirmedPinned: false,
      parentConfirmedUnpinned: false,
    };

    const activeState: ActiveExamState = {
      attemptId,
      testId: test.id,
      testName: test.name,
      durationMinutes: test.durationMinutes,
      startTime,
    };

    saveExamAttempt(attempt);
    setActiveExam(activeState);
    setActiveExamState(activeState);
    setAttempts(getExamAttempts());

    return attemptId;
  };

  const markParentPinned = (attemptId: string) => {
    const allAttempts = getExamAttempts();
    const attempt = allAttempts.find((a) => a.id === attemptId);
    if (attempt) {
      attempt.parentConfirmedPinned = true;
      saveExamAttempt(attempt);
      setAttempts(getExamAttempts());
    }
  };

  const markParentUnpinned = (attemptId: string) => {
    const allAttempts = getExamAttempts();
    const attempt = allAttempts.find((a) => a.id === attemptId);
    if (attempt) {
      attempt.parentConfirmedUnpinned = true;
      saveExamAttempt(attempt);
      setAttempts(getExamAttempts());
    }
  };

  const completeExam = (attemptId: string, notes?: string) => {
    const allAttempts = getExamAttempts();
    const attempt = allAttempts.find((a) => a.id === attemptId);
    if (attempt) {
      const endTime = new Date().toISOString();
      const start = new Date(attempt.startTime);
      const end = new Date(endTime);
      const duration = Math.round((end.getTime() - start.getTime()) / 60000);

      attempt.endTime = endTime;
      attempt.durationMinutes = duration;
      attempt.parentConfirmedUnpinned = true;
      if (notes) {
        attempt.notes = notes;
      }

      saveExamAttempt(attempt);
      setActiveExam(null);
      setActiveExamState(null);
      setAttempts(getExamAttempts());
    }
  };

  const finishEarly = (attemptId: string) => {
    const allAttempts = getExamAttempts();
    const attempt = allAttempts.find((a) => a.id === attemptId);
    if (attempt) {
      const endTime = new Date().toISOString();
      const start = new Date(attempt.startTime);
      const end = new Date(endTime);
      const duration = Math.round((end.getTime() - start.getTime()) / 60000);

      attempt.endTime = endTime;
      attempt.durationMinutes = duration;

      saveExamAttempt(attempt);
      setAttempts(getExamAttempts());
    }
  };

  const addExamNote = (attemptId: string, note: string) => {
    const allAttempts = getExamAttempts();
    const attempt = allAttempts.find((a) => a.id === attemptId);
    if (attempt) {
      attempt.notes = note;
      saveExamAttempt(attempt);
      setAttempts(getExamAttempts());
    }
  };

  const refreshAttempts = () => {
    setAttempts(getExamAttempts());
  };

  return (
    <ExamContext.Provider
      value={{
        tests,
        attempts,
        activeExam,
        startExam,
        markParentPinned,
        markParentUnpinned,
        completeExam,
        finishEarly,
        addExamNote,
        refreshAttempts,
      }}
    >
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error("useExam must be used within ExamProvider");
  }
  return context;
}
