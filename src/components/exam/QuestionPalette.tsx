"use client";
import { useExamStore, type Question } from '@/store/useExamStore';

export default function QuestionPalette() {
  const { questions, currentIdx, setCurrentIdx, status } = useExamStore();

  const getStatusColor = (id: number) => {
    const s = status[id];
    if (s === 'answered') return 'bg-green-600 text-white';
    if (s === 'marked') return 'bg-purple-600 text-white rounded-full';
    if (s === 'not-answered') return 'bg-red-500 text-white';
    return 'bg-gray-200 text-gray-700';
  };

  return (
    <div className="p-4">
      <h3 className="font-bold mb-4 border-b pb-2">Question Palette</h3>
      <div className="grid grid-cols-5 gap-2">
        {/* Explicitly type 'q' as Question to stop the error */}
        {questions.map((q: Question, index: number) => (
          <button
            key={q.id}
            onClick={() => setCurrentIdx(index)}
            className={`w-10 h-10 flex items-center justify-center text-sm font-medium transition-all border ${
              currentIdx === index ? 'border-blue-900 border-4' : 'border-transparent'
            } ${getStatusColor(q.id)}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}