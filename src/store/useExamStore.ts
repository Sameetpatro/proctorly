import { create } from 'zustand';

export interface Question {
  id: number;
  subject: 'Physics' | 'Chemistry' | 'Maths';
  text: string;
  options: string[];
  correctAnswer: number;
}

// Added for the Results Page
interface ResultDetail extends Question {
  userAnswer: number | null;
  isCorrect: boolean;
}

interface ExamState {
  questions: Question[];
  currentIdx: number;
  userAnswers: Record<number, number | null>;
  status: Record<number, 'not-visited' | 'not-answered' | 'answered' | 'marked'>;
  
  // Timer State
  timeLeft: number;
  isExamEnded: boolean;

  // New Results State
  results: {
    score: number;
    totalPossible: number;
    details: ResultDetail[];
  } | null;

  setQuestions: (qs: Question[]) => void;
  setCurrentIdx: (idx: number) => void;
  selectOption: (qId: number, optionIdx: number) => void;
  updateStatus: (qId: number, newStatus: 'not-answered' | 'answered' | 'marked') => void;
  clearResponse: (qId: number) => void;
  
  setTime: (minutes: number) => void;
  tick: () => void;
  endExam: () => void;

  // New Result Action
  calculateResult: () => void;
}

export const useExamStore = create<ExamState>((set) => ({
  questions: [],
  currentIdx: 0,
  userAnswers: {},
  status: {},
  timeLeft: 3600, 
  isExamEnded: false,
  results: null, // Initial state

  setQuestions: (qs) => set({ questions: qs }),
  
  setTime: (minutes) => set({ timeLeft: minutes * 60 }),

  tick: () => set((state) => {
    if (state.timeLeft <= 1) {
      // Auto-submit logic triggered here
      state.calculateResult();
      state.endExam();
      return { timeLeft: 0 };
    }
    return { timeLeft: state.timeLeft - 1 };
  }),

  endExam: () => set({ isExamEnded: true }),

  // Logic to calculate final score
  calculateResult: () => set((state) => {
    let totalScore = 0;
    const details: ResultDetail[] = state.questions.map((q) => {
      const userAnswer = state.userAnswers[q.id] ?? null;
      const isCorrect = userAnswer === q.correctAnswer;

      if (userAnswer !== null) {
        if (isCorrect) {
          totalScore += 4; // Correct Answer
        } else {
          totalScore -= 1; // Incorrect Answer
        }
      }

      return {
        ...q,
        userAnswer,
        isCorrect,
      };
    });

    return {
      results: {
        score: totalScore,
        totalPossible: state.questions.length * 4,
        details,
      },
    };
  }),

  setCurrentIdx: (idx) => set((state) => {
    const qId = state.questions[idx]?.id;
    if (!qId) return { currentIdx: idx };
    const currentStatus = state.status[qId] || 'not-visited';
    return { 
      currentIdx: idx,
      status: { ...state.status, [qId]: currentStatus === 'not-visited' ? 'not-answered' : currentStatus }
    };
  }),

  selectOption: (qId, optionIdx) => set((state) => ({
    userAnswers: { ...state.userAnswers, [qId]: optionIdx }
  })),

  updateStatus: (qId, newStatus) => set((state) => ({
    status: { ...state.status, [qId]: newStatus }
  })),

  clearResponse: (qId) => set((state) => ({
    userAnswers: { ...state.userAnswers, [qId]: null },
    status: { ...state.status, [qId]: 'not-answered' }
  })),
}));