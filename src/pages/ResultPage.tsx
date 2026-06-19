import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "usehooks-ts";
import { Button } from "../components/Button";
import { useQuizState } from "../hooks/useQuizState";
import type { QuizResult } from "../types/quiz";
import { ROUTES, STORAGE_KEYS } from "../constants/config";
import { calculatePercentage } from "../utils/helpers";

export const ResultPage = () => {
  const navigate = useNavigate();
  const [username] = useLocalStorage(STORAGE_KEYS.USERNAME, "");
  const { quizState, clearQuiz } = useQuizState();

  // Redirect if no quiz state or not completed
  useEffect(() => {
    if (!quizState || !quizState.isCompleted) {
      navigate(ROUTES.LOGIN);
    }
  }, [quizState, navigate]);

  const result: QuizResult | null = useMemo(() => {
    if (!quizState) return null;

    const totalQuestions = quizState.questions.length;
    const answeredQuestions = quizState.answers.length;
    const correctAnswers = quizState.answers.filter((a) => a.isCorrect).length;
    const incorrectAnswers = quizState.answers.filter(
      (a) => !a.isCorrect,
    ).length;
    const unansweredQuestions = totalQuestions - answeredQuestions;
    const percentage = calculatePercentage(correctAnswers, totalQuestions);
    const timeSpent = quizState.totalDuration - quizState.timeRemaining;

    return {
      totalQuestions,
      answeredQuestions,
      correctAnswers,
      incorrectAnswers,
      unansweredQuestions,
      percentage,
      timeSpent,
    };
  }, [quizState]);

  const handleStartNewQuiz = () => {
    clearQuiz();
    navigate(ROUTES.QUIZ);
  };

  const handleBackToLogin = () => {
    clearQuiz();
    navigate(ROUTES.LOGIN);
  };

  if (!result || !quizState) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4 md:p-6">
        <div className="bg-white backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-emerald-200 p-8 md:p-10 max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-400 rounded-3xl mb-6 shadow-lg">
            <svg
              className="w-12 h-12 md:w-14 md:h-14 text-amber-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-4">
            Data Tidak Ditemukan
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed font-medium">
            Data kuis tidak ditemukan atau terjadi kesalahan. Silakan mulai kuis
            baru.
          </p>
          <button
            onClick={() => {
              clearQuiz();
              navigate(ROUTES.LOGIN);
            }}
            className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white font-bold text-lg rounded-2xl hover:from-emerald-600 hover:via-green-700 hover:to-teal-700 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] active:scale-95"
          >
            Kembali ke Login
          </button>
        </div>
      </div>
    );
  }

  const getPerformanceMessage = () => {
    if (result.percentage >= 80) {
      return {
        title: "Luar Biasa! 🎉",
        message: "Anda memiliki pengetahuan yang sangat baik!",
        color: "text-green-600",
      };
    } else if (result.percentage >= 60) {
      return {
        title: "Bagus Sekali! 👍",
        message: "Anda menguasai sebagian besar materi!",
        color: "text-blue-600",
      };
    } else if (result.percentage >= 40) {
      return {
        title: "Cukup Baik 👌",
        message: "Masih ada ruang untuk peningkatan!",
        color: "text-yellow-600",
      };
    } else {
      return {
        title: "Tetap Semangat! 💪",
        message: "Terus belajar dan coba lagi!",
        color: "text-orange-600",
      };
    }
  };

  const performance = getPerformanceMessage();

  const formatTimeSpent = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} menit ${secs} detik`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4 md:p-6">
      <div className="bg-white backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-emerald-200 p-8 md:p-12 w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl shadow-xl mb-6 animate-bounce">
            <svg
              className="w-10 h-10 md:w-12 md:h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1
            className={`text-3xl md:text-4xl font-extrabold mb-3 ${performance.color}`}
          >
            {performance.title}
          </h1>
          <p className="text-base md:text-lg text-gray-600 font-medium mt-2 mb-4">
            {performance.message}
          </p>
          <p className="text-gray-800 font-bold text-base md:text-lg">
            Selamat, {username}! Anda telah menyelesaikan kuis.
          </p>
        </div>

        {/* Score Display */}
        <div className="bg-gradient-to-r from-emerald-100 via-green-100 to-teal-100 rounded-3xl p-8 mb-10 shadow-lg border-2 border-emerald-300">
          <div className="text-center space-y-3">
            <p className="text-gray-700 text-base md:text-lg font-semibold uppercase tracking-wide">
              Skor Anda
            </p>
            <p className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
              {result.percentage}%
            </p>
            <p className="text-gray-700">
              {result.correctAnswers} dari {result.totalQuestions} soal benar
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10">
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-5 text-center border-2 border-emerald-400 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl font-extrabold text-emerald-600">
              {result.totalQuestions}
            </div>
            <div className="text-xs md:text-sm text-gray-700 mt-2 font-bold uppercase tracking-wide">
              Total Soal
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-5 text-center border-2 border-green-400 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl font-extrabold text-green-600 flex items-center justify-center gap-1">
              {result.correctAnswers}
              <svg
                className="w-5 h-5 md:w-6 md:h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="text-xs md:text-sm text-gray-700 mt-2 font-bold uppercase tracking-wide">
              Benar
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-5 text-center border-2 border-red-400 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl font-extrabold text-red-600 flex items-center justify-center gap-1">
              {result.incorrectAnswers}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="text-xs md:text-sm text-gray-700 mt-2 font-bold uppercase tracking-wide">
              Salah
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-100 to-slate-100 rounded-2xl p-5 text-center border-2 border-gray-400 shadow-md hover:shadow-lg transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl font-extrabold text-gray-700">
              {result.answeredQuestions}
            </div>
            <div className="text-xs md:text-sm text-gray-700 mt-2 font-bold uppercase tracking-wide">
              Dijawab
            </div>
          </div>
        </div>

        {/* Additional Info */}
        {result.unansweredQuestions > 0 && (
          <div className="mb-8 p-5 bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-400 rounded-2xl shadow-lg">
            <div className="flex items-center gap-2 text-amber-800">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-semibold">
                {result.unansweredQuestions} soal tidak terjawab (waktu habis)
              </span>
            </div>
          </div>
        )}

        <div className="mb-8 p-6 bg-gradient-to-r from-gray-50 to-slate-50 rounded-2xl text-center shadow-md border-2 border-gray-300">
          <p className="text-sm md:text-base text-gray-600 font-medium">
            Waktu yang digunakan:{" "}
            <span className="font-extrabold text-gray-800 text-base md:text-lg">
              {formatTimeSpent(result.timeSpent)}
            </span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
          <Button
            variant="primary"
            fullWidth
            onClick={handleStartNewQuiz}
            className="flex items-center justify-center gap-2 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-200"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Mulai Kuis Baru
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={handleBackToLogin}
            className="flex items-center justify-center gap-2 py-4 text-lg font-bold"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </div>
  );
};
