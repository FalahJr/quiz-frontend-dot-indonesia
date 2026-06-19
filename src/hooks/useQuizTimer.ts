import { useState, useEffect, useRef, useCallback } from "react";

interface UseQuizTimerProps {
  initialTime: number; // in seconds
  onTimeUp: () => void;
  onTick?: (timeRemaining: number) => void;
}

/**
 * Custom hook for quiz countdown timer
 */
export const useQuizTimer = ({
  initialTime,
  onTimeUp,
  onTick,
}: UseQuizTimerProps) => {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Update timeRemaining when initialTime changes
  useEffect(() => {
    setTimeRemaining(initialTime);
  }, [initialTime]);

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(
    (newTime?: number) => {
      setTimeRemaining(newTime ?? initialTime);
      setIsRunning(false);
    },
    [initialTime],
  );

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1;

        if (newTime <= 0) {
          setIsRunning(false);
          onTimeUp();
          return 0;
        }

        if (onTick) {
          onTick(newTime);
        }

        return newTime;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, onTimeUp, onTick]);

  return {
    timeRemaining,
    isRunning,
    start,
    pause,
    reset,
  };
};
