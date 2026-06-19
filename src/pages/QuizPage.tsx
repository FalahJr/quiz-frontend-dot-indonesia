import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "usehooks-ts";
import { Loading } from "../components/Loading";
import { Timer } from "../components/Timer";
import { ProgressBar } from "../components/ProgressBar";
import { useQuizState } from "../hooks/useQuizState";
import { useQuizTimer } from "../hooks/useQuizTimer";
import { fetchQuizQuestions } from "../services/quizApi";
import { ROUTES, STORAGE_KEYS } from "../constants/config";
import clsx from "clsx";

export const QuizPage = () => {
  const navigate = useNavigate();
  const [username] = useLocalStorage(STORAGE_KEYS.USERNAME, "");
  const {
    quizState,
    initializeQuiz,
    submitAnswer,
    updateTimeRemaining,
    completeQuiz,
  } = useQuizState();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const isLoadingRef = useRef(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!username) {
      navigate(ROUTES.LOGIN);
    }
  }, [username, navigate]);

  // Initialize quiz if not exists
  useEffect(() => {
    const loadQuiz = async () => {
      // Prevent multiple simultaneous loads
      if (isLoadingRef.current) return;

      if (!quizState && username && !isLoading) {
        isLoadingRef.current = true;
        setIsLoading(true);
        try {
          const questions = await fetchQuizQuestions();
          initializeQuiz(username, questions);
          setError("");
        } catch (err) {
          setError(
            err instanceof Error
              ? err.message
              : "Terjadi kesalahan saat memuat soal",
          );
        } finally {
          setIsLoading(false);
          isLoadingRef.current = false;
        }
      }
    };

    loadQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizState, username]);

  // Timer
  const handleTimeUp = () => {
    completeQuiz();
    navigate(ROUTES.RESULT);
  };

  const handleTick = (timeRemaining: number) => {
    updateTimeRemaining(timeRemaining);
  };

  const { timeRemaining, start: startTimer } = useQuizTimer({
    initialTime: quizState?.timeRemaining || 0,
    onTimeUp: handleTimeUp,
    onTick: handleTick,
  });

  // Start timer when quiz is loaded
  useEffect(() => {
    if (quizState && !quizState.isCompleted && quizState.timeRemaining > 0) {
      startTimer();
    }
  }, [quizState, startTimer]);

  // Redirect to result if quiz is completed
  useEffect(() => {
    if (quizState?.isCompleted) {
      navigate(ROUTES.RESULT);
    }
  }, [quizState, navigate]);

  const handleAnswerSelect = (answer: string) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(answer);
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer || !quizState || isAnswerSubmitted) return;

    setIsAnswerSubmitted(true);

    const timeSpent = quizState.totalDuration - timeRemaining;

    // Submit answer after short delay for visual feedback
    setTimeout(() => {
      const result = submitAnswer(selectedAnswer, timeSpent);

      if (result?.isCompleted) {
        navigate(ROUTES.RESULT);
      } else {
        // Reset for next question
        setSelectedAnswer(null);
        setIsAnswerSubmitted(false);
      }
    }, 300);
  };

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4 md:p-6">
        <div className="bg-white backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-red-100 to-rose-100 border-2 border-red-400 rounded-3xl mb-6 shadow-lg">
            <svg
              className="w-12 h-12 md:w-14 md:h-14 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-4">
            Terjadi Kesalahan
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed font-medium">
            {error}
          </p>
          <button
            onClick={() => navigate(ROUTES.LOGIN)}
            className="w-full px-6 py-4 bg-linear-to-r from-emerald-500 via-green-600 to-teal-600 text-white font-bold text-lg rounded-2xl hover:from-emerald-600 hover:via-green-700 hover:to-teal-700 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] active:scale-95"
          >
            Kembali ke Login
          </button>
        </div>
      </div>
    );
  }

  if (!quizState || quizState.questions.length === 0) {
    return <Loading />;
  }

  const currentQuestion = quizState.questions[quizState.currentIndex];
  const currentQuestionNumber = quizState.currentIndex + 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4 md:p-6">
      <div className="max-w-4xl w-full space-y-4 md:space-y-6 ">
        {/* Header */}
        <div className="bg-white backdrop-blur-sm rounded-2xl md:rounded-3xl shadow-2xl border-2 border-emerald-200 p-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {username.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                  {username}
                </h2>
                <p className="text-sm text-gray-500 font-medium">
                  Quiz Progress
                </p>
              </div>
            </div>
            <Timer timeRemaining={timeRemaining} />
          </div>
          <div className="mt-6">
            <ProgressBar
              current={currentQuestionNumber}
              total={quizState.questions.length}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white backdrop-blur-sm rounded-2xl md:rounded-3xl shadow-2xl border-2 border-emerald-200 p-6 md:p-10">
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-4 py-2 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-2 border-emerald-400 rounded-xl text-sm font-bold uppercase tracking-wide shadow-sm">
                {currentQuestion.category}
              </span>
              <span
                className={clsx(
                  "px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide shadow-sm border-2",
                  currentQuestion.difficulty === "easy" &&
                    "bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-400",
                  currentQuestion.difficulty === "medium" &&
                    "bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border-yellow-400",
                  currentQuestion.difficulty === "hard" &&
                    "bg-gradient-to-r from-red-100 to-rose-100 text-red-700 border-red-400",
                )}
              >
                {currentQuestion.difficulty}
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Answers */}
          <div className="space-y-3 md:space-y-4">
            {currentQuestion.all_answers?.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(answer)}
                disabled={isAnswerSubmitted}
                className={clsx(
                  "w-full text-left p-5 md:p-6 rounded-2xl border-2 transition-all duration-200 transform hover:scale-[1.01]",
                  selectedAnswer === answer
                    ? "border-emerald-500 bg-gradient-to-r from-emerald-50 to-green-50 shadow-lg scale-[1.01]"
                    : "border-gray-300 hover:border-emerald-400 hover:bg-emerald-50/30 shadow-sm",
                  isAnswerSubmitted &&
                    "cursor-not-allowed opacity-75 hover:scale-100",
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={clsx(
                      "w-12 h-12 shrink-0 rounded-xl border-2 flex items-center justify-center font-bold text-base transition-all",
                      selectedAnswer === answer
                        ? "border-emerald-500 bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md"
                        : "border-gray-300 text-gray-600 bg-gray-50",
                    )}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-base md:text-lg text-gray-800 font-medium flex-1">
                    {answer}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              onClick={handleAnswerSubmit}
              disabled={!selectedAnswer || isAnswerSubmitted}
              className={clsx(
                "w-full py-5 rounded-2xl font-bold text-lg md:text-xl transition-all duration-200 transform",
                selectedAnswer && !isAnswerSubmitted
                  ? "bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white hover:from-emerald-600 hover:via-green-700 hover:to-teal-700 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed shadow-md",
              )}
            >
              {isAnswerSubmitted ? "Memproses..." : "Submit Jawaban"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
