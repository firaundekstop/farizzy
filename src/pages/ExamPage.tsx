import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  AlertCircle,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import { DUMMY_EXAM } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const ExamPage = () => {
  const { user } = useAuth();
  const [exam, setExam] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [scoreInfo, setScoreInfo] = useState({ score: 0, correct: 0, total: 0 });

  useEffect(() => {
    const fetchExamData = async () => {
      try {
        // Fetch first available exam
        const { data: examData } = await supabase
          .from('exams')
          .select('*')
          .limit(1)
          .single();

        if (examData) {
          setExam(examData);
          setTimeLeft(examData.duration_minutes * 60);

          // Fetch questions for this exam
          const { data: questionsData } = await supabase
            .from('questions')
            .select('*')
            .eq('exam_id', examData.id);

          if (questionsData && questionsData.length > 0) {
            setQuestions(questionsData);
          } else {
            // Fallback to dummy if no questions in DB
            setQuestions(DUMMY_EXAM.questions);
          }
        } else {
          // Fallback to dummy if no exam in DB
          setExam({ title: DUMMY_EXAM.title, subject: DUMMY_EXAM.subject });
          setQuestions(DUMMY_EXAM.questions);
          setTimeLeft(DUMMY_EXAM.durationMinutes * 60);
        }
      } catch (error) {
        console.error('Error fetching exam:', error);
        setExam({ title: DUMMY_EXAM.title, subject: DUMMY_EXAM.subject });
        setQuestions(DUMMY_EXAM.questions);
        setTimeLeft(DUMMY_EXAM.durationMinutes * 60);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExamData();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 || isSubmitted || isLoading) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted, isLoading]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentQuestion = questions[currentQuestionIdx];

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    setAnswers({ ...answers, [currentQuestion.id]: optionIdx });
  };

  const handleSubmit = async () => {
    if (window.confirm('Apakah Anda yakin ingin mengakhiri ujian ini?')) {
      const correctCount = questions.reduce((acc, q) => {
        const selected = answers[q.id];
        const correct = q.correct_answer !== undefined ? q.correct_answer : q.correctAnswer;
        return acc + (selected === correct ? 1 : 0);
      }, 0);
      
      const finalScore = Math.round((correctCount / questions.length) * 100);
      
      setScoreInfo({
        score: finalScore,
        correct: correctCount,
        total: questions.length
      });

      // Save to Supabase
      if (user && exam?.id) {
        try {
          await supabase.from('user_exams').insert({
            user_id: user.id,
            exam_id: exam.id,
            score: finalScore,
            answers: answers
          });
        } catch (error) {
          console.error('Error saving result:', error);
        }
      }

      setIsSubmitted(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3rem] border border-slate-200 shadow-xl"
        >
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-4">Ujian Selesai!</h1>
          <p className="text-slate-500 font-medium mb-10">Terima kasih telah menyelesaikan ujian tepat waktu. Berikut adalah hasil sementara Anda:</p>
          
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-10">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Skor Anda</p>
            <h2 className="text-7xl font-black text-brand-primary">{scoreInfo.score}</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Benar</p>
              <p className="text-2xl font-black text-emerald-700">{scoreInfo.correct}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
              <p className="text-xs font-bold text-red-600 uppercase mb-1">Salah</p>
              <p className="text-2xl font-black text-red-700">{scoreInfo.total - scoreInfo.correct}</p>
            </div>
          </div>

          <button 
            onClick={() => window.location.href = '/app/dashboard'}
            className="mt-12 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all"
          >
            Kembali ke Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 max-w-7xl mx-auto">
      {/* Main Question Area */}
      <div className="flex flex-col">
        <div className="bg-white p-8 rounded-xl border border-border-color shadow-sm flex flex-col flex-1">
          <div className="flex items-center justify-between mb-4 text-xs font-medium text-text-muted uppercase tracking-wider">
            <span>SOAL NO. {(currentQuestionIdx + 1).toString().padStart(2, '0')}</span>
            <span className="text-brand-primary">BOBOT: 5 POIN</span>
          </div>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              {currentQuestion && (
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-medium text-text-main mb-6 leading-relaxed">
                    {currentQuestion.text}
                  </h3>

                  <div className="flex flex-col gap-3">
                    {currentQuestion.options.map((option: string, idx: number) => {
                      const isSelected = answers[currentQuestion.id] === idx;
                      const label = String.fromCharCode(65 + idx); // A, B, C, D
                      
                      return (
                        <button
                          key={idx}
                          onClick={() => handleSelectOption(idx)}
                          className={`
                            w-full flex items-center p-3.5 px-5 rounded-lg border cursor-pointer transition-all duration-200 text-left
                            ${isSelected 
                              ? 'bg-brand-soft border-brand-primary' 
                              : 'bg-white border-border-color hover:border-brand-primary'}
                          `}
                        >
                          <span className={`
                            w-7 h-7 rounded-full border flex items-center justify-center mr-4 text-[13px] font-semibold transition-colors
                            ${isSelected 
                              ? 'bg-brand-primary text-white border-brand-primary' 
                              : 'bg-white text-text-main border-border-color'}
                          `}>
                            {label}
                          </span>
                          <span className={`text-sm ${isSelected ? 'font-medium text-brand-primary' : 'text-text-main'}`}>
                            {option}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-auto pt-6 flex items-center justify-between">
            <button
              disabled={currentQuestionIdx === 0}
              onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
              className="px-6 py-2.5 rounded-md border border-border-color bg-white font-semibold text-sm cursor-pointer hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Sebelumnya
            </button>
            
            <div className="flex items-center gap-2">
              <button className="px-6 py-2.5 rounded-md border border-border-color bg-white font-semibold text-sm cursor-pointer hover:bg-gray-50 transition-all">
                Ragu-ragu
              </button>
              {currentQuestionIdx === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2.5 rounded-md border border-brand-primary bg-brand-primary text-white font-semibold text-sm cursor-pointer hover:bg-brand-dark transition-all shadow-sm"
                >
                  Selesaikan Ujian
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                  className="px-6 py-2.5 rounded-md border border-brand-primary bg-brand-primary text-white font-semibold text-sm cursor-pointer hover:bg-brand-dark transition-all shadow-sm"
                >
                  Selanjutnya
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Panel */}
      <div className="flex flex-col gap-4">
        {/* Timer Widget */}
        <div className="bg-sidebar-bg text-white p-5 rounded-xl text-center">
          <p className="text-[11px] uppercase opacity-60 mb-1">SISA WAKTU</p>
          <div className={`text-3xl font-bold font-mono ${timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Grid Widget */}
        <div className="bg-white p-5 rounded-xl border border-border-color shadow-sm flex-1">
          <h3 className="text-[13px] font-semibold text-text-main mb-3 uppercase tracking-wider">NAVIGASI SOAL</h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = currentQuestionIdx === idx;
              
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIdx(idx)}
                  className={`
                    aspect-square rounded border flex items-center justify-center font-semibold text-xs transition-all
                    ${isCurrent 
                      ? 'ring-2 ring-brand-primary ring-offset-1 border-brand-primary' 
                      : ''}
                    ${isAnswered 
                      ? 'bg-brand-primary text-white border-brand-primary' 
                      : 'bg-white text-text-main border-border-color hover:border-gray-400'}
                  `}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          
          <div className="mt-5 pt-4 border-t border-border-color flex flex-col gap-1 text-[11px] text-text-muted">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm bg-brand-primary"></div>
              <span>Terjawab</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm bg-white border border-gray-300"></div>
              <span>Belum</span>
            </div>
          </div>
        </div>

        <button 
          onClick={handleSubmit}
          className="w-full py-3.5 bg-[#10B981] text-white border-none rounded-lg font-bold cursor-pointer hover:bg-emerald-600 transition-colors mt-auto"
        >
          Selesaikan Ujian
        </button>
      </div>
    </div>
  );
};

export default ExamPage;
