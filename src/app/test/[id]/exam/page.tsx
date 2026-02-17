"use client";
import { useEffect } from 'react';
import { useExamStore } from '@/store/useExamStore';
import { dummyQuestions } from '@/data/questions';
import Timer from '@/components/exam/Timer';
import QuestionPalette from '@/components/exam/QuestionPalette';

export default function ExamPage() {
  const { 
    questions, 
    setQuestions, 
    currentIdx, 
    setCurrentIdx, 
    userAnswers, 
    selectOption, 
    updateStatus,
    clearResponse 
  } = useExamStore();

  // Load questions on mount
  useEffect(() => {
    setQuestions(dummyQuestions);
  }, [setQuestions]);

  const currentQ = questions[currentIdx];

  const handleSaveNext = () => {
    if (userAnswers[currentQ.id] !== undefined && userAnswers[currentQ.id] !== null) {
      updateStatus(currentQ.id, 'answered');
    } else {
      updateStatus(currentQ.id, 'not-answered');
    }
    if (currentIdx < questions.length - 1) setCurrentIdx(currentIdx + 1);
  };

  if (!currentQ) return <div className="p-10 text-center">Loading Exam...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-3 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-blue-900">JEE MAIN PORTAL</h1>
        <Timer durationInMinutes={180} />
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Question Section */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-bold">
                {currentQ.subject}
              </span>
              <span className="text-gray-500 font-bold">Q. {currentIdx + 1}</span>
            </div>
            
            <p className="text-xl mb-8 leading-relaxed">{currentQ.text}</p>

            <div className="space-y-4">
              {currentQ.options.map((opt, i) => (
                <label key={i} className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  userAnswers[currentQ.id] === i ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-100 border-gray-200'
                }`}>
                  <input 
                    type="radio" 
                    name="ans" 
                    className="w-5 h-5 text-blue-600"
                    checked={userAnswers[currentQ.id] === i}
                    onChange={() => selectOption(currentQ.id, i)}
                  />
                  <span className="ml-4 text-lg">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="w-80 bg-white border-l flex flex-col">
          <div className="p-4 bg-gray-100 flex items-center space-x-3">
             <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
             <div>
               <p className="font-bold text-sm">Candidate Name</p>
               <p className="text-xs text-gray-500">Subject: JEE Main</p>
             </div>
          </div>
          <QuestionPalette />
          <div className="mt-auto p-4 border-t text-center text-xs text-gray-400 font-bold">
            Developed by Sameet Patro
          </div>
        </aside>
      </div>

      {/* Footer Controls */}
      <footer className="bg-white border-t p-4 flex justify-between px-10 shadow-lg">
        <div className="space-x-4">
          <button 
            onClick={() => updateStatus(currentQ.id, 'marked')}
            className="px-6 py-2 border-2 border-purple-600 text-purple-600 rounded font-bold hover:bg-purple-50"
          >
            Mark for Review
          </button>
          <button 
            onClick={() => clearResponse(currentQ.id)}
            className="px-6 py-2 border-2 border-gray-400 text-gray-600 rounded font-bold hover:bg-gray-50"
          >
            Clear Choice
          </button>
        </div>
        <button 
          onClick={handleSaveNext}
          className="px-10 py-2 bg-green-600 text-white rounded font-bold hover:bg-green-700 transition-transform active:scale-95"
        >
          Save & Next
        </button>
      </footer>
    </div>
  );
}