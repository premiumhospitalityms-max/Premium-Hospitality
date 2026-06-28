import React, { useState } from 'react';
import { UserState, PersonalizedPath } from '../types';
import { Sparkles, ChevronRight, CheckCircle, Clock, BookOpen, HelpCircle, RefreshCw } from 'lucide-react';

interface PersonalizedPathViewProps {
  user: UserState;
  onGeneratePath: (data: {
    industryFocus: string;
    skillLevel: string;
    targetRole: string;
    learningGoals: string[];
  }) => Promise<void>;
  onReadModule: (moduleId: string, complete: boolean) => void;
  onStartPathQuiz: (path: PersonalizedPath) => void;
}

export default function PersonalizedPathView({
  user,
  onGeneratePath,
  onReadModule,
  onStartPathQuiz
}: PersonalizedPathViewProps) {
  // Onboarding states
  const [focus, setFocus] = useState('Luxury Hotels & Resorts');
  const [level, setLevel] = useState('Intermediate');
  const [role, setRole] = useState('Guest Relations Executive');
  const [goals, setGoals] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState('');
  const [generating, setGenerating] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  // Active module reader states
  const [activeModId, setActiveModId] = useState<string | null>(null);

  const path = user.personalizedPath;

  const standardGoals = [
    "Master high-end dispute resolution",
    "Comprehend Global Sustainable Tourism guidelines",
    "Refine French culinary beverage pairings",
    "Develop elite service operation protocols"
  ];

  const handleToggleGoal = (goal: string) => {
    if (goals.includes(goal)) {
      setGoals(goals.filter(g => g !== goal));
    } else {
      setGoals([...goals, goal]);
    }
  };

  const handleAddCustomGoal = () => {
    if (customGoal.trim() && !goals.includes(customGoal.trim())) {
      setGoals([...goals, customGoal.trim()]);
      setCustomGoal('');
    }
  };

  const loadingMessages = [
    "Analyzing your professional diagnostics...",
    "Consulting PHMS hospitality frameworks...",
    "Generating situational quizzes...",
    "Formulating sustainable hotel standards...",
    "Assembling your custom digital syllabus..."
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setLoadingMsgIdx(0);

    // Loop through messages for loading UI
    const interval = setInterval(() => {
      setLoadingMsgIdx(prev => (prev + 1) % loadingMessages.length);
    }, 2500);

    try {
      await onGeneratePath({
        industryFocus: focus,
        skillLevel: level,
        targetRole: role,
        learningGoals: goals.length > 0 ? goals : ["Develop general luxury service competency"]
      });
    } catch (err) {
      console.error(err);
    } finally {
      clearInterval(interval);
      setGenerating(false);
    }
  };

  // If path exists, configure active module defaults
  const activeModule = path?.modules.find(m => m.id === (activeModId || path.currentModuleId));

  const totalMods = path?.modules.length || 0;
  const completedMods = path?.completedModules.length || 0;
  const percentComplete = totalMods > 0 ? Math.round((completedMods / totalMods) * 100) : 0;

  return (
    <div className="space-y-8" id="personalized-path-container">
      {/* Onboarding Diagnosis Assessment Form */}
      {!path && !generating && (
        <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-sm p-6 md:p-8 max-w-2xl mx-auto" id="diagnostic-form">
          <div className="text-center max-w-md mx-auto mb-8">
            <div className="inline-flex p-3 rounded-full bg-[#F5F5F0] text-[#5A5A40] mb-3 border border-[#E6E1D6]">
              <Sparkles className="w-6 h-6 fill-amber-100 animate-pulse text-[#D4A373]" />
            </div>
            <h2 className="font-serif font-bold text-2xl text-[#5A5A40] tracking-tight mb-2">
              AI Personalized Study Path
            </h2>
            <p className="text-xs md:text-sm text-[#7C7A72] leading-normal">
              Establish your diagnostic parameters. Our deep machine learning model will draft a customized curriculum tailored specifically for your hospitality goals.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2">
                  Hospitality Industry Focus
                </label>
                <select
                  id="diag-focus"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                >
                  <option>Luxury Hotels & Resorts</option>
                  <option>Eco-Tourism & Wilderness Lodges</option>
                  <option>Fine Dining Restaurants & Sommellerie</option>
                  <option>Boutique Guest houses & Cruise lines</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2">
                  Your Current Experience
                </label>
                <select
                  id="diag-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2">
                Target Professional Role
              </label>
              <input
                id="diag-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Front Office Manager, Sustainable Travel Designer, Head Butler"
                required
                className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2">
                Target Competencies (Select or Add)
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {standardGoals.map((goal, idx) => {
                  const selected = goals.includes(goal);
                  return (
                    <button
                      key={idx}
                      id={`btn-standard-goal-${idx}`}
                      type="button"
                      onClick={() => handleToggleGoal(goal)}
                      className={`text-xs px-3.5 py-2 rounded-full border transition-all cursor-pointer font-medium ${
                        selected 
                          ? 'bg-[#5A5A40] border-[#5A5A40] text-white shadow-sm font-bold' 
                          : 'bg-[#F5F5F0] hover:bg-[#E6E1D6]/60 text-[#7C7A72] border-[#E6E1D6]'
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>

              {/* Add Custom Goal */}
              <div className="flex gap-2">
                <input
                  id="diag-custom-goal"
                  type="text"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder="Enter other specific skills you'd like to learn..."
                  className="flex-1 border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none"
                />
                <button
                  id="btn-add-custom-goal"
                  type="button"
                  onClick={handleAddCustomGoal}
                  className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-semibold text-xs px-4 rounded-xl transition-all cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            <button
              id="btn-submit-diag"
              type="submit"
              className="w-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              Generate My AI Learning Roadmap
            </button>
          </form>
        </div>
      )}

      {/* Generating Loading States */}
      {generating && (
        <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-sm p-12 text-center max-w-md mx-auto" id="loading-path">
          <div className="inline-flex relative mb-6">
            <div className="w-16 h-16 rounded-full border-4 border-t-[#5A5A40] border-r-transparent border-[#F5F5F0] animate-spin" />
            <Sparkles className="w-6 h-6 text-[#D4A373] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-amber-100 animate-pulse" />
          </div>
          <h3 className="font-serif font-bold text-[#5A5A40] text-base mb-1">Building Personalized Roadmap</h3>
          <p className="text-xs text-[#7C7A72] max-w-xs mx-auto leading-relaxed h-10 animate-pulse">
            {loadingMessages[loadingMsgIdx]}
          </p>
        </div>
      )}

      {/* Pathway dashboard */}
      {path && !generating && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Roadmap visualizer sidebar */}
          <div className="lg:col-span-1 bg-white border border-[#E6E1D6] rounded-2xl p-5 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#F5F5F0] text-[#5A5A40] rounded-xl shrink-0 border border-[#E6E1D6]/60">
                <Sparkles className="w-5 h-5 fill-amber-100 text-[#D4A373]" />
              </div>
              <div>
                <span className="text-[9px] font-mono bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6] px-2 py-0.5 rounded-full font-bold">
                  GENERATIVE PATHWAY
                </span>
                <h3 className="font-serif font-bold text-[#5A5A40] text-base leading-tight mt-1.5">
                  Your Custom Syllabus
                </h3>
              </div>
            </div>

            {/* Diagnostics details */}
            <div className="bg-[#F5F5F0] border border-[#E6E1D6] rounded-xl p-3.5 space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#7C7A72]">Industry Sector:</span>
                <span className="font-semibold text-[#2D2D2A]">{path.industryFocus}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#7C7A72]">Skill Level:</span>
                <span className="font-semibold text-[#2D2D2A]">{path.skillLevel}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#7C7A72]">Target Role:</span>
                <span className="font-semibold text-[#2D2D2A]">{path.targetRole}</span>
              </div>
            </div>

            {/* Progress status bar */}
            <div>
              <div className="flex justify-between items-center text-xs text-[#7C7A72] mb-1.5 font-medium">
                <span>Completed modules: {completedMods}/{totalMods}</span>
                <span className="font-bold text-[#5A5A40]">{percentComplete}%</span>
              </div>
              <div className="w-full bg-[#F5F5F0] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-[#5A5A40] h-full rounded-full transition-all duration-500"
                  style={{ width: `${percentComplete}%` }}
                />
              </div>
            </div>

            {/* Timeline cards */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-mono text-[#7C7A72] uppercase tracking-widest font-bold">
                Syllabus Timeline
              </h4>
              <div className="space-y-2.5">
                {path.modules.map((m, idx) => {
                  const isCompleted = path.completedModules.includes(m.id);
                  const isCurrent = path.currentModuleId === m.id;
                  const isActive = (activeModId || path.currentModuleId) === m.id;

                  return (
                    <button
                      key={m.id}
                      id={`btn-path-module-${m.id}`}
                      onClick={() => setActiveModId(m.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                        isActive 
                          ? 'bg-[#F5F5F0] border-[#5A5A40] shadow-2xs font-bold' 
                          : 'bg-white border-[#E6E1D6] hover:border-[#5A5A40]/40'
                      }`}
                    >
                      <CheckCircle className={`w-5 h-5 shrink-0 transition-all ${
                        isCompleted ? 'text-[#5A5A40] fill-[#F5F5F0]' : 'text-gray-300'
                      }`} />
                      <div className="overflow-hidden flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-mono text-[#7C7A72]">Module {idx + 1}</span>
                          {isCurrent && (
                            <span className="bg-[#D4A373] text-white text-[8px] px-1.5 py-0.2 rounded-full font-bold">
                              ACTIVE
                            </span>
                          )}
                        </div>
                        <p className={`text-xs font-semibold truncate leading-tight mt-0.5 ${isActive ? 'text-[#5A5A40]' : 'text-[#2D2D2A]'}`}>{m.title}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rediagnosis option */}
            <button
              id="btn-restart-diag"
              onClick={() => {
                // reset pathway
                onGeneratePath({
                  industryFocus: focus,
                  skillLevel: level,
                  targetRole: role,
                  learningGoals: []
                });
              }}
              className="w-full bg-[#F5F5F0] hover:bg-[#E6E1D6] border border-[#E6E1D6] text-[#5A5A40] text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retake Diagnostic Assessment
            </button>
          </div>

          {/* Active study content pane */}
          <div className="lg:col-span-2 space-y-6">
            {activeModule ? (
              <div className="bg-white border border-[#E6E1D6] rounded-2xl p-6 md:p-8 shadow-sm space-y-6 animate-fade-in">
                {/* Header info */}
                <div className="border-b border-[#E6E1D6] pb-4">
                  <div className="flex items-center justify-between text-xs text-[#7C7A72] mb-1">
                    <span className="font-bold tracking-wider text-[#D4A373]">AI PERSISTENT TEXTBOOK</span>
                    <span>Verified Academic Standards</span>
                  </div>
                  <h2 className="font-serif font-bold text-xl md:text-2xl text-[#5A5A40] tracking-tight leading-snug">
                    {activeModule.title}
                  </h2>
                </div>

                {/* Markdown content */}
                <div className="prose prose-sm max-w-none text-[#2D2D2A] leading-relaxed font-sans space-y-4">
                  {activeModule.content.split('\n\n').map((para, pIdx) => {
                    if (para.startsWith('-') || para.startsWith('*')) {
                      return (
                        <ul key={pIdx} className="list-disc pl-5 space-y-1 mb-4 text-xs md:text-sm">
                          {para.split('\n').map((li, lIdx) => (
                            <li key={lIdx} className="text-[#2D2D2A]">{li.replace(/^[-*\s]+/, '')}</li>
                          ))}
                        </ul>
                      );
                    }
                    if (para.match(/^\d\./)) {
                      return (
                        <ol key={pIdx} className="list-decimal pl-5 space-y-1.5 mb-4 text-xs md:text-sm">
                          {para.split('\n').map((li, lIdx) => (
                            <li key={lIdx} className="text-[#2D2D2A]">{li.replace(/^\d\.\s+/, '')}</li>
                          ))}
                        </ol>
                      );
                    }
                    return <p key={pIdx} className="text-xs md:text-sm whitespace-pre-line text-[#2D2D2A]">{para}</p>;
                  })}
                </div>

                {/* Action completions */}
                <div className="pt-6 border-t border-[#E6E1D6] flex justify-between items-center">
                  <button
                    id={`btn-path-mark-read-${activeModule.id}`}
                    onClick={() => {
                      const isCompleted = path.completedModules.includes(activeModule.id);
                      onReadModule(activeModule.id, !isCompleted);
                    }}
                    className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                      path.completedModules.includes(activeModule.id)
                        ? 'bg-[#F5F5F0] border-[#E6E1D6] text-[#5A5A40]'
                        : 'bg-[#5A5A40] border-[#5A5A40] text-white hover:bg-[#4A4A33] shadow-xs'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {path.completedModules.includes(activeModule.id) ? 'Completed ✓' : 'Mark Module Completed'}
                  </button>

                  {/* Next Quiz activator if all modules are complete */}
                  {percentComplete === 100 && (
                    <button
                      id="btn-start-path-quiz"
                      onClick={() => onStartPathQuiz(path)}
                      className="bg-[#D4A373] hover:bg-[#C39262] text-white font-bold text-xs px-5 py-2 rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1"
                    >
                      <span>Take Custom Graduation Quiz</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Score badge if path quiz is already passed */}
                {path.quizCompleted && (
                  <div className="bg-[#F5F5F0] border border-[#E6E1D6] rounded-2xl p-4 flex items-center gap-3 text-[#5A5A40] text-xs">
                    <CheckCircle className="w-6 h-6 text-[#5A5A40] shrink-0" />
                    <div>
                      <p className="font-serif font-bold text-[#5A5A40] text-sm">Generative Path Graduation Complete!</p>
                      <p className="text-[#7C7A72] mt-0.5">Your customized assessment was passed with a final grade of <span className="font-bold">{path.quizScore}%</span>.</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white border border-dashed border-[#E6E1D6] rounded-2xl p-12 text-center text-[#7C7A72]">
                Select a learning module on the left navigation to open textbooks and check objectives.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
