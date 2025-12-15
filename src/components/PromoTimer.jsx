import { useEffect, useState } from "react";

export default function PromoTimer() {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const getEndOfDay = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(23, 0, 0, 0);
      return end;
    };

    const endTime = getEndOfDay();

    const interval = setInterval(() => {
      const now = new Date();
      const diff = endTime - now;

      if (diff <= 0) {
        setTimeLeft("Encerrado");
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, "0")}:` +
        `${minutes.toString().padStart(2, "0")}:` +
        `${seconds.toString().padStart(2, "0")}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <div className="promo-timer">⏱ {timeLeft}</div>;
}
