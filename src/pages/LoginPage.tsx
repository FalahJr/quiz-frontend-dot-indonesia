import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "usehooks-ts";
import { Button } from "../components/Button";
import { useQuizState } from "../hooks/useQuizState";
import { ROUTES, STORAGE_KEYS } from "../constants/config";

export const LoginPage = () => {
  const [, setUsername] = useLocalStorage(STORAGE_KEYS.USERNAME, "");
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [showClearCache, setShowClearCache] = useState(false);
  const navigate = useNavigate();
  const { quizState, clearQuiz } = useQuizState();

  const hasIncompleteQuiz = quizState && !quizState.isCompleted;

  const handleClearCache = () => {
    localStorage.clear();
    window.location.reload();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      setError("Nama tidak boleh kosong");
      return;
    }

    setUsername(inputValue.trim());
    navigate(ROUTES.QUIZ);
  };

  const handleResumeQuiz = () => {
    if (quizState?.username) {
      setUsername(quizState.username);
    }
    navigate(ROUTES.QUIZ);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4 md:p-6">
      <div className="bg-white backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-emerald-200 p-8 md:p-12 w-full max-w-md">
        <div className="text-center mb-8 md:mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl shadow-xl mb-6 transform hover:scale-105 transition-transform duration-300">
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-600 mb-3">
            Quiz App
          </h1>
          <p className="text-base md:text-lg text-gray-600 font-medium">
            Uji pengetahuan Anda dengan kuis interaktif
          </p>
        </div>

        {hasIncompleteQuiz && (
          <div className="mb-8 p-5 bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-400 rounded-2xl shadow-lg">
            <div className="flex items-start gap-4">
              <svg
                className="w-6 h-6 text-amber-600 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <div className="flex-1">
                <p className="font-semibold text-amber-800 text-base">
                  Kuis Belum Selesai
                </p>
                <p className="text-sm text-amber-700 mt-1">
                  Anda memiliki kuis yang belum selesai. Lanjutkan atau mulai
                  kuis baru?
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Button
                variant="success"
                onClick={handleResumeQuiz}
                className="flex-1 text-sm py-3"
              >
                Lanjutkan Kuis
              </Button>
              <Button
                variant="secondary"
                onClick={() => clearQuiz()}
                className="flex-1 text-sm py-3"
              >
                Mulai Baru
              </Button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-sm font-bold text-gray-700 uppercase tracking-wide"
            >
              Nama Anda
            </label>
            <input
              type="text"
              id="username"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setError("");
              }}
              placeholder="Masukkan nama Anda"
              className="w-full px-5 py-4 text-base md:text-lg border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none transition-all duration-200 bg-white text-gray-800 placeholder:text-gray-400 shadow-sm hover:border-emerald-400"
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            className="py-4 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-200"
          >
            {hasIncompleteQuiz ? "Mulai Kuis Baru" : "Mulai Kuis"}
          </Button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-4 border-2 border-emerald-300 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-2xl md:text-3xl font-extrabold text-emerald-600">
                10
              </p>
              <p className="text-xs md:text-sm text-gray-700 mt-2 font-semibold uppercase tracking-wide">
                Soal
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-4 border-2 border-green-300 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-2xl md:text-3xl font-extrabold text-green-600">
                10
              </p>
              <p className="text-xs md:text-sm text-gray-700 mt-2 font-semibold uppercase tracking-wide">
                Menit
              </p>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-4 border-2 border-teal-300 shadow-sm hover:shadow-md transition-shadow">
              <p className="text-2xl md:text-3xl font-extrabold text-teal-600">
                4
              </p>
              <p className="text-xs md:text-sm text-gray-700 mt-2 font-semibold uppercase tracking-wide">
                Pilihan
              </p>
            </div>
          </div>
        </div>

        {/* Emergency Clear Cache Button */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          {!showClearCache ? (
            <button
              onClick={() => setShowClearCache(true)}
              className="text-xs text-gray-500 hover:text-gray-700 transition-colors underline"
            >
              Aplikasi bermasalah?
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                Clear cache untuk mengatasi masalah data corrupt
              </p>
              <div className="flex gap-2 justify-center">
                <button
                  onClick={handleClearCache}
                  className="px-4 py-2 text-xs bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-semibold"
                >
                  Clear Cache
                </button>
                <button
                  onClick={() => setShowClearCache(false)}
                  className="px-4 py-2 text-xs bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg transition-colors font-semibold"
                >
                  Batal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
