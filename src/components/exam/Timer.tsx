"use client";
import { useState, useEffect } from 'react';

export default function Timer({ durationInMinutes }: { durationInMinutes: number }) {
  const [seconds, setSeconds] = useState(durationInMinutes * 60);

  useEffect(() => {
    if (seconds <= 0) {
      alert("Time is up! Submitting your test...");
      // Add auto-submit logic here
      return;
    }

    const timerId = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [seconds]);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-red-600 text-white px-4 py-2 rounded-md font-mono font-bold shadow-inner">
      Time Left: {formatTime(seconds)}
    </div>
  );
}