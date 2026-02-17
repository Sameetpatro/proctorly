"use client";
import { useExamStore } from '@/store/useExamStore';
import { useRouter } from 'next/navigation';

export default function ResultsPage() {
  const { results } = useExamStore();
  const router = useRouter();

  if (!results) return <div className="p-10 text-center">No results found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Score Card */}
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center mb-8 border-t-8 border-blue-900">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Exam Summary</h1>
          <div className="text-6xl font-black text-blue-900 my-4">
            {results.score} <span className="text-2xl text-gray-400">/ {results.totalPossible}</span>
          </div>
          <p className="text-gray-500 font-medium tracking-wide">JEE MAIN MOCK TEST RESULTS</p>
        </div>

        {/* Question Review */}
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Detailed Review</h2>
        <div className="space-y-6">
          {results.details.map((q, idx) => (
            <div key={q.id} className={`bg-white p-6 rounded-xl shadow-sm border-l-8 ${q.userAnswer === null ? 'border-gray-300' : q.isCorrect ? 'border-green-500' : 'border-red-500'}`}>
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-blue-900">Q{idx + 1} - {q.subject}</span>
                <div className="space-x-2">
                   {q.userAnswer === null ? (
                     <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs font-bold uppercase">Skipped</span>
                   ) : q.isCorrect ? (
                     <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-xs font-bold uppercase">Correct (+4)</span>
                   ) : (
                     <span className="bg-red-100 text-red-700 px-3 py-1 rounded text-xs font-bold uppercase">Incorrect (-1)</span>
                   )}
                </div>
              </div>
              
              <p className="text-lg mb-6 font-medium text-gray-800">{q.text}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.correctAnswer;
                  const isSelected = i === q.userAnswer;
                  
                  return (
                    <div key={i} className={`p-4 border-2 rounded-xl transition-all ${
                      isCorrect ? 'border-green-500 bg-green-50' : 
                      isSelected ? 'border-red-500 bg-red-50' : 'border-gray-100'
                    }`}>
                      <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                      {opt}
                      {isCorrect && <span className="ml-2 text-green-600 text-xs font-bold">(Correct Answer)</span>}
                      {isSelected && !isCorrect && <span className="ml-2 text-red-600 text-xs font-bold">(Your Wrong Choice)</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}