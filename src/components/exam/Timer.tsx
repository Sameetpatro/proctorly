"use client";
import { useEffect } from 'react';
import { useExamStore } from '@/store/useExamStore';

export default function Timer() {
  // Pull the global time and the tick function from your store
  const { timeLeft, tick } = useExamStore();

  useEffect(() => {
    // Standard interval to decrease time every second
    const timerId = setInterval(() => {
      tick();
    }, 1000);

    // Cleanup to prevent memory leaks or double-ticking
    return () => clearInterval(timerId);
  }, [tick]);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    
    // Returns HH:MM:SS format
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // UI turns red and pulses when less than 5 minutes remain
  const isUrgent = timeLeft < 300;

  return (
    <div className={`px-4 py-2 rounded-md font-mono font-bold shadow-inner transition-colors ${
      isUrgent ? 'bg-red-600 text-white animate-pulse' : 'bg-gray-800 text-yellow-400'
    }`}>
      Time Left: {formatTime(timeLeft)}
    </div>
  );
}