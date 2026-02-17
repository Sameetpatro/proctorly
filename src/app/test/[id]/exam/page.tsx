"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useExamStore } from '@/store/useExamStore';
import { dummyQuestions } from '@/data/questions';
import Timer from '@/components/exam/Timer';
import QuestionPalette from '@/components/exam/QuestionPalette';
import CameraFeed from '@/components/exam/CameraFeed';

export default function ExamPage() {
  // FIXED: All hooks must be INSIDE the component body
  const router = useRouter(); 
  const { 
    questions, 
    setQuestions, 
    currentIdx, 
    setCurrentIdx, 
    userAnswers, 
    selectOption, 
    updateStatus,
    clearResponse, // FIXED: Destructure this to solve "Cannot find name"
    calculateResult,
    endExam 
  } = useExamStore();

  useEffect(() => {
    setQuestions(dummyQuestions);
  }, [setQuestions]);

  const currentQ = questions[currentIdx];

  const handleFinalSubmit = () => {
    if (window.confirm("Are you sure you want to submit the exam?")) {
      calculateResult(); 
      endExam();         
      router.push('/test/results'); 
    }
  };

  const handleSaveNext = () => {
    if (!currentQ) return;
    if (userAnswers[currentQ.id] !== undefined && userAnswers[currentQ.id] !== null) {
      updateStatus(currentQ.id, 'answered');
    } else {
      updateStatus(currentQ.id, 'not-answered');
    }
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  if (!currentQ) return <div className="p-10 text-center">Loading Exam...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b px-6 py-2 flex justify-between items-center shadow-sm">
        <h1 className="text-lg font-bold text-blue-900">JEE MAIN PORTAL</h1>
        <div className="flex items-center space-x-4">
           <Timer /> 
           <button onClick={handleFinalSubmit} className="bg-red-600 text-white px-5 py-1.5 rounded font-bold hover:bg-red-700 transition-all shadow-md">
             Submit
           </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content Area (75%) */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-xs font-bold uppercase">{currentQ.subject}</span>
              <span className="text-gray-400 font-bold tracking-tight text-sm uppercase">Question {currentIdx + 1} of {questions.length}</span>
            </div>
            <p className="text-xl mb-10 text-gray-800 leading-relaxed font-medium">{currentQ.text}</p>
            <div className="grid gap-4">
              {currentQ.options.map((opt, i) => (
                <label key={i} className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${userAnswers[currentQ.id] === i ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-300 border-gray-100'}`}>
                  <input type="radio" name="ans" className="w-4 h-4 text-blue-600" checked={userAnswers[currentQ.id] === i} onChange={() => selectOption(currentQ.id, i)} />
                  <span className="ml-4 text-gray-700 font-medium">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </main>

        {/* Sidebar (25% Width) - FIXED LAYOUT */}
        <aside className="w-72 bg-white border-l flex flex-col shadow-xl z-20">
          <div className="p-4 bg-gray-50 border-b flex flex-col items-center">
             <div className="w-full max-w-[220px] shadow-lg rounded-lg overflow-hidden border-2 border-white">
                <CameraFeed />
             </div>
             <div className="mt-4 w-full flex items-center p-2 bg-white rounded-lg border border-gray-200">
               <div className="w-8 h-8 bg-blue-900 text-white rounded-full flex items-center justify-center text-xs font-bold">SP</div>
               <div className="ml-3 overflow-hidden">
                 <p className="font-bold text-xs text-gray-800 truncate">Candidate Name</p>
                 <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">● Online - Secured</p>
               </div>
             </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <QuestionPalette />
          </div>
          <div className="p-4 border-t bg-gray-50">
            <button onClick={handleFinalSubmit} className="w-full py-2.5 bg-blue-900 text-white rounded-lg text-sm font-bold shadow-md hover:bg-blue-800 transition-all">
              Finish & Submit Exam
            </button>
          </div>
        </aside>
      </div>

      {/* Footer Controls */}
      <footer className="bg-white border-t p-4 flex justify-between px-10">
        <div className="flex space-x-3">
          <button onClick={() => updateStatus(currentQ.id, 'marked')} className="px-5 py-2 border border-purple-600 text-purple-600 rounded text-sm font-bold hover:bg-purple-50 transition-colors">Mark for Review</button>
          <button onClick={() => clearResponse(currentQ.id)} className="px-5 py-2 border border-gray-300 text-gray-500 rounded text-sm font-bold hover:bg-gray-50 transition-colors">Clear</button>
        </div>
        <button onClick={handleSaveNext} className="px-12 py-2.5 bg-green-600 text-white rounded font-bold hover:bg-green-700 shadow-md transition-all active:scale-95">Save & Next</button>
      </footer>
    </div>
  );
}