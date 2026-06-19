// Quiz Configuration Constants

export const QUIZ_CONFIG = {
  TOTAL_QUESTIONS: 10,
  QUIZ_DURATION: 5, // 10 minutes in seconds (600 seconds)
  CATEGORY: "", // empty = random category
  DIFFICULTY: "", // empty = random difficulty
  TYPE: "multiple",
  API_BASE_URL: "https://opentdb.com/api.php",
} as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  QUIZ: "/quiz",
  RESULT: "/result",
} as const;

export const STORAGE_KEYS = {
  QUIZ_STATE: "quiz_state",
  USERNAME: "quiz_username",
} as const;

export const TIMER_WARNING_THRESHOLD = 60; // Show warning when less than 60 seconds
