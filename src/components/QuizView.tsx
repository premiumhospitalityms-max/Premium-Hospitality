import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { Award, Check, X, ArrowRight, HelpCircle, RefreshCw } from 'lucide-react';

interface QuizViewProps {
  title: string;
  quizzes: QuizQuestion[];
  onComplete: (score: number) => void;
  onClose: () => void;
  level?: string;
}

const determineComplexity = (quizzes: QuizQuestion[], passedLevel?: string) => {
  if (passedLevel) {
    const l = passedLevel.toLowerCase();
    if (l.includes('begin') || l.includes('easy')) return 'Easy';
    if (l.includes('intermed') || l.includes('standard')) return 'Standard';
    if (l.includes('advanc') || l.includes('expert') || l.includes('capstone')) return 'Expert';
  }

  if (!quizzes || quizzes.length === 0) return 'Standard';

  let totalTextLength = 0;
  let complexKeywordsCount = 0;
  const complexKeywords = [
    'protocol', 'strategic', 'optimization', 'governance', 'mitigate', 
    'compliance', 'allocation', 'contingency', 'synergy', 'impeccable',
    'diplomacy', 'reputation', 'premium', 'sommelier', 'concierge'
  ];

  quizzes.forEach(q => {
    totalTextLength += q.question.length;
    q.options.forEach(opt => {
      totalTextLength += opt.length;
    });
    const lowQ = q.question.toLowerCase();
    complexKeywords.forEach(kw => {
      if (lowQ.includes(kw)) {
        complexKeywordsCount++;
      }
    });
  });

  const avgLength = totalTextLength / quizzes.length;
  
  if (avgLength > 160 || complexKeywordsCount >= 2) {
    return 'Expert';
  } else if (avgLength > 100 || complexKeywordsCount >= 1) {
    return 'Standard';
  } else {
    return 'Easy';
  }
};

export default function QuizView({ title, quizzes, onComplete, onClose, level }: QuizViewProps) {
  const storageKey = `swiss_phms_exam_progress_${title.replace(/\s+/g, '_')}`;

  const complexity = determineComplexity(quizzes, level);
  const badgeStyles = {
    Easy: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Standard: 'bg-amber-50 text-amber-800 border-[#F5DEBC]',
    Expert: 'bg-rose-50 text-rose-800 border-rose-200',
  }[complexity] || 'bg-amber-50 text-amber-800 border-[#F5DEBC]';

  const loadSavedState = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.currentIdx === 'number' && parsed.currentIdx < quizzes.length) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Failed to load saved quiz state", e);
    }
    return null;
  };

  const [currentIdx, setCurrentIdx] = useState<number>(() => {
    const saved = loadSavedState();
    return saved ? saved.currentIdx : 0;
  });

  const [selectedOpt, setSelectedOpt] = useState<number | null>(() => {
    const saved = loadSavedState();
    return saved ? saved.selectedOpt : null;
  });

  const [submitted, setSubmitted] = useState<boolean>(() => {
    const saved = loadSavedState();
    return saved ? saved.submitted : false;
  });

  const [correctCount, setCorrectCount] = useState<number>(() => {
    const saved = loadSavedState();
    return saved ? saved.correctCount : 0;
  });

  const [quizFinished, setQuizFinished] = useState<boolean>(() => {
    const saved = loadSavedState();
    return saved ? saved.quizFinished : false;
  });

  const [isResumedSession, setIsResumedSession] = useState<boolean>(() => {
    const saved = loadSavedState();
    return saved !== null && saved.currentIdx > 0;
  });

  // Automatically save state when any relevant quiz state changes
  React.useEffect(() => {
    try {
      if (quizFinished) {
        localStorage.removeItem(storageKey);
      } else {
        const stateToSave = {
          currentIdx,
          selectedOpt,
          submitted,
          correctCount,
          quizFinished
        };
        localStorage.setItem(storageKey, JSON.stringify(stateToSave));
      }
    } catch (e) {
      console.error("Failed to write quiz state to localStorage", e);
    }
  }, [currentIdx, selectedOpt, submitted, correctCount, quizFinished, storageKey]);

  const handleStartFresh = () => {
    try {
      localStorage.removeItem(storageKey);
    } catch (e) {
      console.error(e);
    }
    setCurrentIdx(0);
    setSelectedOpt(null);
    setSubmitted(false);
    setCorrectCount(0);
    setQuizFinished(false);
    setIsResumedSession(false);
  };

  const activeQuestion = quizzes[currentIdx];
  const isCorrect = selectedOpt === activeQuestion?.correctAnswer;

  const answeredCount = submitted ? currentIdx + 1 : currentIdx;
  const progressPercent = quizzes.length > 0 ? Math.round((answeredCount / quizzes.length) * 100) : 0;

  const handleOptionSelect = (optionIdx: number) => {
    if (submitted) return;
    setSelectedOpt(optionIdx);
  };

  const handleSubmit = () => {
    if (selectedOpt === null || submitted) return;
    setSubmitted(true);
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizzes.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleFinish = () => {
    const finalScorePercent = Math.round((correctCount / quizzes.length) * 100);
    try {
      localStorage.removeItem(storageKey);
    } catch (e) {
      console.error(e);
    }
    onComplete(finalScorePercent);
  };

  return (
    <div className="bg-white text-[#2D2D2A] rounded-2xl max-w-2xl mx-auto shadow-md border border-[#E6E1D6] overflow-hidden" id="quiz-container">
      {/* Persistent top progress bar with live status indicator */}
      {!quizFinished && (
        <div className="w-full bg-[#F5F5F0] border-b border-[#E6E1D6] relative h-4 flex items-center justify-between px-4" id="top-persistent-progress-container">
          <div 
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#5A5A40] to-[#D4A373] transition-all duration-500 ease-out opacity-25"
            style={{ width: `${progressPercent}%` }}
          />
          <div 
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#5A5A40] to-[#D4A373] h-0.5 transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
          <span className="text-[10px] font-bold font-mono text-[#5A5A40] tracking-wide uppercase flex items-center gap-1.5 z-10">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4A373] animate-pulse"></span>
            Assessment Progress
          </span>
          <span className="text-[10px] font-bold font-mono text-[#5A5A40] tracking-wider uppercase z-10">
            Answered: {answeredCount} / {quizzes.length} ({progressPercent}%)
          </span>
        </div>
      )}

      {isResumedSession && !quizFinished && (
        <div className="bg-[#FFFDF5] border-b border-[#FEF3C7] px-4 py-2 flex items-center justify-between text-xs text-[#8A6D3B]" id="resumed-banner">
          <div className="flex items-center gap-2">
            <span className="font-bold font-mono uppercase bg-[#FEF3C7] px-1.5 py-0.5 rounded text-[10px] text-[#D4A373]">Resumed</span>
            <span>Restored to <strong>Question {currentIdx + 1}</strong> of this exam. Your progress was retrieved.</span>
          </div>
          <button
            onClick={handleStartFresh}
            className="font-mono font-bold underline hover:text-[#5A5A40] text-[10px] uppercase cursor-pointer"
            type="button"
          >
            Start Fresh
          </button>
        </div>
      )}

      <div className="p-6 md:p-8">
        {/* Quiz Progress Header */}
        {!quizFinished && (
          <div className="flex justify-between items-center border-b border-[#E6E1D6] pb-4 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold font-mono text-[#D4A373] uppercase tracking-widest">Hospitality Assessment</span>
                <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeStyles}`}>
                  {complexity}
                </span>
              </div>
              <h4 className="font-serif font-bold text-sm md:text-base text-[#5A5A40] truncate max-w-sm md:max-w-md mt-0.5">{title}</h4>
            </div>
            <div className="text-xs font-mono bg-[#F5F5F0] border border-[#E6E1D6] px-3 py-1 rounded-full text-[#5A5A40] font-bold">
              Question {currentIdx + 1} of {quizzes.length}
            </div>
          </div>
        )}

      {!quizFinished ? (
        <div className="animate-fade-in">
          {/* Progress bar and Remaining Indicator */}
          <div className="mb-6 space-y-2" id="quiz-progress-section">
            <div className="flex justify-between items-center text-xs text-[#7C7A72]">
              <span className="font-medium font-mono">
                Progress: <span className="text-[#5A5A40] font-bold">{Math.round((currentIdx / quizzes.length) * 100)}%</span> Completed
              </span>
              <span className="font-medium font-mono text-[#D4A373]">
                {quizzes.length - currentIdx === 1 
                  ? 'Last question remaining' 
                  : `${quizzes.length - currentIdx} questions remaining`}
              </span>
            </div>
            <div className="w-full bg-[#F5F5F0] h-2.5 rounded-full overflow-hidden p-0.5 border border-[#E6E1D6]">
              <div 
                className="bg-gradient-to-r from-[#5A5A40] to-[#D4A373] h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(currentIdx / quizzes.length) * 100}%` }}
              />
            </div>
            
            {/* Visual step indicators */}
            <div className="flex justify-between gap-1 pt-1">
              {quizzes.map((_, idx) => {
                let dotStyle = "bg-[#E6E1D6]";
                if (idx === currentIdx) {
                  dotStyle = "bg-[#D4A373] ring-2 ring-[#D4A373]/20 scale-y-110";
                } else if (idx < currentIdx) {
                  dotStyle = "bg-[#5A5A40]";
                }
                return (
                  <div 
                    key={idx} 
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${dotStyle}`}
                    title={`Question ${idx + 1}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Question Text */}
          <div className="flex gap-3 items-start mb-6">
            <HelpCircle className="w-6 h-6 text-[#D4A373] shrink-0 mt-0.5" />
            <p className="text-base md:text-lg font-serif font-bold text-[#5A5A40] leading-snug">
              {activeQuestion.question}
            </p>
          </div>

          {/* Options List */}
          <div className="space-y-3 mb-6">
            {activeQuestion.options.map((option, idx) => {
              const isSelected = selectedOpt === idx;
              const isOptionCorrect = idx === activeQuestion.correctAnswer;
              
              let optStyles = "bg-white border-[#E6E1D6] hover:border-[#5A5A40] text-[#2D2D2A]";
              if (isSelected && !submitted) {
                optStyles = "bg-[#F5F5F0] border-[#5A5A40] text-[#5A5A40] font-bold";
              } else if (submitted) {
                if (isOptionCorrect) {
                  optStyles = "bg-[#F5F5F0] border-[#5A5A40] text-[#5A5A40] font-bold";
                } else if (isSelected) {
                  optStyles = "bg-rose-50 border-rose-400 text-rose-800";
                } else {
                  optStyles = "bg-white/40 border-[#E6E1D6]/40 text-[#7C7A72] cursor-not-allowed";
                }
              }

              return (
                <button
                  key={idx}
                  id={`quiz-option-${idx}`}
                  disabled={submitted}
                  onClick={() => handleOptionSelect(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${optStyles}`}
                >
                  <span className="font-mono text-xs text-[#7C7A72] mt-0.5 bg-[#F5F5F0] border border-[#E6E1D6] px-2 py-0.5 rounded font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm md:text-base font-medium">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation Banner */}
          {submitted && (
            <div className={`p-4 rounded-xl mb-6 border animate-fade-in ${
              isCorrect ? 'bg-[#F5F5F0] border-[#5A5A40]/40 text-[#5A5A40]' : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <>
                    <Check className="w-5 h-5 text-[#5A5A40]" />
                    <span className="font-bold text-xs text-[#5A5A40] uppercase tracking-wider">Correct Protocol</span>
                  </>
                ) : (
                  <>
                    <X className="w-5 h-5 text-rose-500" />
                    <span className="font-bold text-xs text-rose-500 uppercase tracking-wider">Service Breakdown</span>
                  </>
                )}
              </div>
              <p className="text-xs md:text-sm leading-relaxed text-[#7C7A72] font-medium">
                {activeQuestion.explanation}
              </p>
            </div>
          )}

          {/* Action Footer */}
          <div className="flex justify-between items-center border-t border-[#E6E1D6] pt-5">
            <div className="flex gap-3">
              <button
                id="quiz-btn-pause"
                onClick={onClose}
                className="text-xs bg-[#5A5A40] text-white hover:bg-[#4A4A33] px-3.5 py-2 rounded-xl font-mono font-bold transition-all cursor-pointer shadow-3xs"
                title="Save your progress and close"
                type="button"
              >
                Pause & Exit
              </button>
              <button
                id="quiz-btn-cancel"
                onClick={() => {
                  try {
                    localStorage.removeItem(storageKey);
                  } catch (e) {}
                  onClose();
                }}
                className="text-xs text-[#7C7A72] hover:text-rose-600 font-mono font-bold transition-all cursor-pointer"
                title="Exit without saving"
                type="button"
              >
                Discard & Exit
              </button>
            </div>
            <div className="flex gap-2">
              {!submitted ? (
                <button
                  id="quiz-btn-submit"
                  disabled={selectedOpt === null}
                  onClick={handleSubmit}
                  className={`px-6 py-2.5 rounded-xl font-bold text-xs md:text-sm transition-all cursor-pointer ${
                    selectedOpt === null
                      ? 'bg-[#F5F5F0] text-gray-300 border border-[#E6E1D6] cursor-not-allowed'
                      : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white shadow-sm'
                  }`}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  id="quiz-btn-next"
                  onClick={handleNext}
                  className="bg-[#D4A373] hover:bg-[#C39262] text-white px-6 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                >
                  <span>{currentIdx < quizzes.length - 1 ? 'Next Question' : 'View Results'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 animate-fade-in">
          <div className="inline-flex p-4 rounded-full bg-[#F5F5F0] border border-[#E6E1D6] text-[#D4A373] mb-4 shadow-sm">
            <Award className="w-12 h-12" />
          </div>
          
          <h3 className="font-serif font-bold text-2xl mb-2 text-[#5A5A40]">
            Assessment Completed
          </h3>
          <p className="text-sm text-[#7C7A72] max-w-md mx-auto mb-6">
            You scored <span className="font-mono text-[#5A5A40] font-bold text-lg">{correctCount}</span> out of <span className="font-mono text-[#7C7A72]">{quizzes.length}</span> (
            <span className="font-bold text-[#D4A373]">{Math.round((correctCount / quizzes.length) * 100)}%</span>
            ). Passing grade is 80%.
          </p>

          <div className="bg-[#F5F5F0] max-w-sm mx-auto p-4 rounded-xl border border-[#E6E1D6] text-left space-y-2 mb-8">
            <div className="flex justify-between text-xs text-[#7C7A72]">
              <span>Correct Protocols identified:</span>
              <span className="font-mono text-[#5A5A40] font-bold">{correctCount}</span>
            </div>
            <div className="flex justify-between text-xs text-[#7C7A72]">
              <span>Performance Standard:</span>
              <span className="font-bold text-[#5A5A40]">
                {Math.round((correctCount / quizzes.length) * 100) >= 80 ? 'EXCELLENCE MET' : 'RETRIAL ADVISED'}
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            {Math.round((correctCount / quizzes.length) * 100) < 80 && (
              <button
                id="quiz-btn-retry"
                onClick={() => {
                  setCurrentIdx(0);
                  setSelectedOpt(null);
                  setSubmitted(false);
                  setCorrectCount(0);
                  setQuizFinished(false);
                }}
                className="bg-[#F5F5F0] hover:bg-[#E6E1D6] border border-[#E6E1D6] text-[#5A5A40] px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Retake Exam
              </button>
            )}
            <button
              id="quiz-btn-finish"
              onClick={handleFinish}
              className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer shadow-sm"
            >
              {Math.round((correctCount / quizzes.length) * 100) >= 80 ? 'Generate & Save Certificate' : 'Save Score & Close'}
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
