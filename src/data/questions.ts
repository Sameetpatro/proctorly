import { Question } from '../store/useExamStore';

export const dummyQuestions: Question[] = [
  {
    id: 1,
    subject: 'Physics',
    text: "A particle moves in a straight line with a constant acceleration. If it covers 10m in the first 2 seconds, what is its acceleration?",
    options: ["2.5 m/s²", "5 m/s²", "7.5 m/s²", "10 m/s²"],
    correctAnswer: 1
  },
  {
    id: 2,
    subject: 'Chemistry',
    text: "Which of the following elements has the highest electronegativity?",
    options: ["Oxygen", "Chlorine", "Fluorine", "Nitrogen"],
    correctAnswer: 2
  },
  // Add more as needed...
];