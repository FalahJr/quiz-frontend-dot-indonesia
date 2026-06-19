import { useLocalStorage } from "usehooks-ts";
import type { QuizState, UserAnswer, Question } from "../types/quiz";
import { STORAGE_KEYS, QUIZ_CONFIG } from "../constants/config";

/**
 * Validates if quiz state data is valid and not corrupted
 */
const isValidQuizState = (state: QuizState | null): boolean => {
  if (!state) return true; // null is valid (no quiz)

  // Check if required fields exist and have correct types
  if (!state.username || typeof state.username !== "string") return false;
  if (!Array.isArray(state.questions) || state.questions.length === 0)
    return false;
  if (typeof state.currentIndex !== "number" || state.currentIndex < 0)
    return false;
  if (!Array.isArray(state.answers)) return false;
  if (typeof state.timeRemaining !== "number" || state.timeRemaining < 0)
    return false;
  if (typeof state.isCompleted !== "boolean") return false;

  // Check if questions have required structure
  for (const question of state.questions) {
    if (
      !question.question ||
      !question.correct_answer ||
      !Array.isArray(question.all_answers)
    ) {
      return false;
    }
  }

  return true;
};

/**
 * Custom hook for managing quiz state with localStorage persistence
 */
export const useQuizState = () => {
  const [quizState, setQuizStateRaw] = useLocalStorage<QuizState | null>(
    STORAGE_KEYS.QUIZ_STATE,
    null,
  );

  // Validate and auto-clear corrupted data
  const setQuizState = (value: QuizState | null) => {
    if (isValidQuizState(value)) {
      setQuizStateRaw(value);
    } else {
      console.warn("Invalid quiz state detected, clearing...");
      setQuizStateRaw(null);
    }
  };

  // Validate existing state on mount
  if (quizState !== null && !isValidQuizState(quizState)) {
    console.warn("Corrupted quiz state detected in localStorage, clearing...");
    setQuizStateRaw(null);
  }

  const initializeQuiz = (username: string, questions: Question[]) => {
    const now = Date.now();
    setQuizState({
      username,
      questions,
      currentIndex: 0,
      answers: [],
      startTime: now,
      timeRemaining: QUIZ_CONFIG.QUIZ_DURATION,
      isCompleted: false,
      totalDuration: QUIZ_CONFIG.QUIZ_DURATION,
    });
  };

  const submitAnswer = (answer: string, timeSpent: number) => {
    if (!quizState) return;

    const currentQuestion = quizState.questions[quizState.currentIndex];
    const isCorrect = answer === currentQuestion.correct_answer;

    const newAnswer: UserAnswer = {
      questionIndex: quizState.currentIndex,
      selectedAnswer: answer,
      correctAnswer: currentQuestion.correct_answer,
      isCorrect,
      timeSpent,
    };

    const updatedAnswers = [...quizState.answers, newAnswer];
    const nextIndex = quizState.currentIndex + 1;
    const isCompleted = nextIndex >= quizState.questions.length;

    setQuizState({
      ...quizState,
      answers: updatedAnswers,
      currentIndex: nextIndex,
      isCompleted,
    });

    return { nextIndex, isCompleted };
  };

  const updateTimeRemaining = (timeRemaining: number) => {
    if (!quizState) return;
    setQuizState({
      ...quizState,
      timeRemaining,
    });
  };

  const completeQuiz = () => {
    if (!quizState) return;
    setQuizState({
      ...quizState,
      isCompleted: true,
    });
  };

  const clearQuiz = () => {
    setQuizState(null);
  };

  const hasActiveQuiz = (): boolean => {
    return quizState !== null && !quizState.isCompleted;
  };

  return {
    quizState,
    initializeQuiz,
    submitAnswer,
    updateTimeRemaining,
    completeQuiz,
    clearQuiz,
    hasActiveQuiz,
  };
};
