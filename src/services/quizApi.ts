import axios from "axios";
import { QUIZ_CONFIG } from "../constants/config";
import type { OpenTDBResponse, Question } from "../types/quiz";
import { decodeHtmlEntities, shuffleArray } from "../utils/helpers";

/**
 * Delay helper for retry logic
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch quiz questions from OpenTDB API with retry logic
 */
export const fetchQuizQuestions = async (
  amount: number = QUIZ_CONFIG.TOTAL_QUESTIONS,
  category?: string,
  difficulty?: string,
  retries: number = 3,
): Promise<Question[]> => {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const params: Record<string, string> = {
        amount: String(amount),
        type: QUIZ_CONFIG.TYPE,
      };

      if (category) params.category = category;
      if (difficulty) params.difficulty = difficulty;

      const response = await axios.get<OpenTDBResponse>(
        QUIZ_CONFIG.API_BASE_URL,
        { params, timeout: 10000 },
      );

      if (response.data.response_code !== 0) {
        if (response.data.response_code === 5) {
          // Rate limit - wait and retry
          if (attempt < retries - 1) {
            await delay((attempt + 1) * 2000); // 2s, 4s, 6s...
            continue;
          }
        }
        throw new Error("Failed to fetch questions from API");
      }

      // Process questions: decode HTML entities and shuffle answers
      return response.data.results.map((question) => {
        const decodedQuestion: Question = {
          category: decodeHtmlEntities(question.category),
          type: question.type,
          difficulty: question.difficulty,
          question: decodeHtmlEntities(question.question),
          correct_answer: decodeHtmlEntities(question.correct_answer),
          incorrect_answers: question.incorrect_answers.map(decodeHtmlEntities),
        };

        // Shuffle all answers
        const allAnswers = shuffleArray([
          decodedQuestion.correct_answer,
          ...decodedQuestion.incorrect_answers,
        ]);

        return {
          ...decodedQuestion,
          all_answers: allAnswers,
        };
      });
    } catch (error) {
      // Handle rate limiting (429) or network errors
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429 && attempt < retries - 1) {
          // Wait with exponential backoff
          await delay((attempt + 1) * 2000);
          continue;
        }
      }

      // Last attempt or non-retryable error
      if (attempt === retries - 1) {
        console.error("Error fetching quiz questions:", error);
        throw new Error(
          "Gagal mengambil soal dari server. Server sedang sibuk, silakan coba lagi dalam beberapa saat.",
        );
      }
    }
  }

  throw new Error("Gagal mengambil soal dari server. Silakan coba lagi.");
};
