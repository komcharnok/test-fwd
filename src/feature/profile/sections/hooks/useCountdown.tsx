import { useEffect, useState } from "react";
import dayjs from "dayjs";

interface UseCountdownReturn {
  secondsLeft: number;
  formatted: string; // 👉 HH:mm:ss
  isExpired: boolean;
}

export function useCountdown(endTime: string | Date): UseCountdownReturn {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const update = () => {
      const diff = dayjs(endTime).diff(dayjs(), "second");
      setSecondsLeft(diff > 0 ? diff : 0);
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  // 👉 convert seconds -> HH:mm:ss
  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const formatted = `${String(hours).padStart(2, "0")}:${String(
    minutes
  ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return {
    secondsLeft,
    formatted,
    isExpired: secondsLeft <= 0,
  };
}
