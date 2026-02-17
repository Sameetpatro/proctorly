import { create } from 'zustand';

// Define the shape of a single Question
export interface Question {
  id: number;
  subject: 'Physics' | 'Chemistry' | 'Maths';
  text: string;
  options: string[];
  correctAnswer: number;
}

interface ExamState {
  questions: Question[];
  currentIdx: number;
  userAnswers: Record<number, number | null>; // Stores { questionId: selectedOptionIndex }
  status: Record<number, 'not-visited' | 'not-answered' | 'answered' | 'marked'>;
  
  // Actions to update the state
  setQuestions: (qs: Question[]) => void;
  setCurrentIdx: (idx: number) => void;
  selectOption: (qId: number, optionIdx: number) => void;
  updateStatus: (qId: number, newStatus: 'not-answered' | 'answered' | 'marked') => void;
  clearResponse: (qId: number) => void;
}

export const useExamStore = create<ExamState>((set) => ({
  questions: [],
  currentIdx: 0,
  userAnswers: {},
  status: {},

  setQuestions: (qs) => set({ questions: qs }),
  
  setCurrentIdx: (idx) => set((state) => {
    // If we haven't visited this question before, set it to 'not-answered'
    const qId = state.questions[idx].id;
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