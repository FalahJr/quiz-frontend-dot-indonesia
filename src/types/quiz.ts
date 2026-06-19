// Types untuk Quiz Application

export interface Question {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  all_answers?: string[]; // Shuffled answers including correct one
}

export interface UserAnswer {
  questionIndex: number;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpent: number; // in seconds
}

export interface QuizState {
  username: string;
  questions: Question[];
  currentIndex: number;
  answers: UserAnswer[];
  startTime: number; // timestamp
  timeRemaining: number; // in seconds
  isCompleted: boolean;
  totalDuration: number; // total quiz duration in seconds
}

export interface QuizResult {
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredQuestions: number;
  percentage: number;
  timeSpent: number;
}

export interface OpenTDBResponse {
  response_code: number;
  results: Question[];
}
