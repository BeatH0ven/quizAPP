import { create } from 'zustand';
import { Question } from '../types';

interface GameState {
  currentQuizId: string | null;
  questions: Question[];
  currentIndex: number;
  score: number;
  answers: Record<string, number>; // questionId -> answerIndex
  hintsRemaining: {
    removeWrong: number;
    extraTime: number;
    showClue: number;
  };
  timeRemaining: number;
  isGameOver: boolean;
  
  startGame: (quizId: string, questions: Question[]) => void;
  submitAnswer: (questionId: string, answerIndex: number, isCorrect: boolean, points: number) => void;
  useHint: (type: 'removeWrong' | 'extraTime' | 'showClue') => void;
  nextQuestion: () => void;
  endGame: () => void;
  tickTimer: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentQuizId: null,
  questions: [],
  currentIndex: 0,
  score: 0,
  answers: {},
  hintsRemaining: {
    removeWrong: 2,
    extraTime: 2,
    showClue: 2,
  },
  timeRemaining: 0,
  isGameOver: false,

  startGame: (quizId, questions) => set({
    currentQuizId: quizId,
    questions,
    currentIndex: 0,
    score: 0,
    answers: {},
    isGameOver: false,
    timeRemaining: questions[0]?.timeLimit || 30,
    hintsRemaining: { removeWrong: 2, extraTime: 2, showClue: 2 }
  }),

  submitAnswer: (questionId, answerIndex, isCorrect, points) => set((state) => ({
    answers: { ...state.answers, [questionId]: answerIndex },
    score: isCorrect ? state.score + points : state.score
  })),

  useHint: (type) => set((state) => ({
    hintsRemaining: {
      ...state.hintsRemaining,
      [type]: Math.max(0, state.hintsRemaining[type] - 1)
    },
    timeRemaining: type === 'extraTime' ? state.timeRemaining + 15 : state.timeRemaining
  })),

  nextQuestion: () => {
    const { currentIndex, questions } = get();
    if (currentIndex < questions.length - 1) {
      set({
        currentIndex: currentIndex + 1,
        timeRemaining: questions[currentIndex + 1].timeLimit || 30
      });
    } else {
      get().endGame();
    }
  },

  endGame: () => set({ isGameOver: true }),

  tickTimer: () => set((state) => {
    if (state.timeRemaining <= 0) {
      // Auto move next or end
      // For now just stop at 0
      return { timeRemaining: 0 };
    }
    return { timeRemaining: state.timeRemaining - 1 };
  }),

  resetGame: () => set({
    currentQuizId: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: {},
    isGameOver: false
  })
}));
