import React from "react";
import { UserState, Course } from "../types";
import { 
  Flame, 
  Clock, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  Calendar, 
  Sparkles,
  BookOpen,
  History,
  Trophy,
  Gift
} from "lucide-react";

interface ActivityDashboardProps {
  user: UserState;
  courses: Course[];
}

export const ActivityDashboard: React.FC<ActivityDashboardProps> = ({ user, courses }) => {
  // Safe fallbacks for statistics
  const streak = user.streakDays ?? 0;
  const totalHours = user.studyHours ?? 0;
  const weeklyHours = user.weeklyActivity ?? [0, 0, 0, 0, 0, 0, 0];
  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  // Calculate average hours
  const nonZeroDays = weeklyHours.filter(h => h > 0).length;
  const averageHours = parseFloat((weeklyHours.reduce((a, b) => a + b, 0) / 7).toFixed(1));

  const [selectedDayIdx, setSelectedDayIdx] = React.useState<number | null>(null);
  const [maximIndex, setMaximIndex] = React.useState<number | null>(0); // Default to first maxim

  const hospitalityMaxims = [
    {
      quote: "L'exactitude est la politesse des rois.",
      translation: "Punctuality is the politeness of kings.",
      author: "Swiss Hotelier Tradition",
      context: "In elite hotel operations, flawless timing forms the invisible fabric of luxury."
    },
    {
      quote: "Luxury is not the absence of noise, but the presence of meticulous care.",
      translation: "La distinction réside dans le soin.",
      author: "St. Moritz Heritage Manual",
      context: "Every guest gesture holds a silent requirement. Anticipate before they formulate."
    },
    {
      quote: "Perfect service is felt, never seen.",
      translation: "Le service invisible est le plus grand art.",
      author: "Geneva Academic Protocol",
      context: "True hospitality runs like a Swiss timepiece: silent, precise, and infinitely reliable."
    },
    {
      quote: "Excellence is an art won by training and habituation.",
      translation: "L'excellence est un art forgé par l'habitude.",
      author: "Aristotle (Adapted for Swiss PHMS)",
      context: "Your daily study streak builds the operational muscle memory of future leaders."
    },
    {
      quote: "A grand host possesses the ear of a confessor and the discipline of a diplomat.",
      translation: "La discrétion et la discipline font le maître.",
      author: "Caux Palace Archives",
      context: "Discretion, alignment, and poise under extreme pressure define Swiss-trained hoteliers."
    }
  ];

  const getStreakBadge = (days: number) => {
    if (days >= 7) {
      return {
        name: "Swiss Grand Virtuoso",
        desc: "Executing flawless operational mastery.",
        bg: "bg-red-50/50",
        border: "border-red-100",
        textClass: "text-[#9B2C2C]",
        iconColor: "text-red-600 fill-red-100",
        nextMilestone: "14 Days (Legendary Status)",
        nextProgress: Math.min(100, Math.round((days / 14) * 100))
      };
    }
    if (days >= 4) {
      return {
        name: "Gold Excellence Scholar",
        desc: "Demonstrating high-tier hospitality discipline.",
        bg: "bg-[#FFFDF5]",
        border: "border-[#FEF3C7]",
        textClass: "text-[#D4A373]",
        iconColor: "text-[#D4A373] fill-[#FFFDF5]",
        nextMilestone: "7 Days (Swiss Grand Virtuoso)",
        nextProgress: Math.round((days / 7) * 100)
      };
    }
    if (days >= 2) {
      return {
        name: "Silver Professional",
        desc: "Establishing consistent service standards.",
        bg: "bg-[#F7F7F9]",
        border: "border-[#E2E8F0]",
        textClass: "text-[#5A5A40]",
        iconColor: "text-[#5A5A40] fill-slate-50",
        nextMilestone: "4 Days (Gold Excellence)",
        nextProgress: Math.round((days / 4) * 100)
      };
    }
    return {
      name: "Bronze Initiate",
      desc: "Embarking on the Swiss path of perfection.",
      bg: "bg-[#FFFDF9]",
      border: "border-[#FFEDD5]",
      textClass: "text-[#C39262]",
      iconColor: "text-[#C39262] fill-orange-50",
      nextMilestone: "2 Days (Silver Professional)",
      nextProgress: Math.round((days / 2) * 100)
    };
  };

  const streakBadge = getStreakBadge(streak);

  const getDayDetail = (idx: number) => {
    const hours = weeklyHours[idx] || 0;
    const name = weekdays[idx];
    if (hours > 0) {
      return {
        status: "Completed",
        msg: `On ${name}, you dedicated ${hours} hrs to mastering your courses. Your commitment keeps your streak alive!`,
        colorClass: "text-emerald-700 bg-emerald-50/50 border-emerald-100"
      };
    } else {
      return {
        status: "Pending",
        msg: `No hours recorded yet for ${name}. Complete a chapter, quiz, or custom module to log academic credit!`,
        colorClass: "text-amber-700 bg-amber-50/50 border-amber-100"
      };
    }
  };

  // Determine recent completions
  const completions: {
    type: "chapter" | "course";
    title: string;
    parentTitle: string;
    completedAt?: string;
  }[] = [];

  // Iterate over courses to gather completed items
  courses.forEach(courseObj => {
    const prog = user.progress[courseObj.id];
    if (!prog) return;

    // Completed chapters
    if (prog.completedChapters) {
      prog.completedChapters.forEach(chapId => {
        const chapObj = courseObj.chapters.find(ch => ch.id === chapId);
        if (chapObj) {
          completions.push({
            type: "chapter",
            title: chapObj.title,
            parentTitle: courseObj.title,
          });
        }
      });
    }

    // Completed course / quiz
    if (prog.quizCompleted && (prog.quizScore || 0) >= 80) {
      completions.push({
        type: "course",
        title: `Verifiable Diploma Unlocked`,
        parentTitle: courseObj.title,
        completedAt: prog.completedAt || "Recently",
      });
    }
  });

  // Limit to most recent 3 completions
  const recentCompletions = completions.slice(-4).reverse();

  // Find max hour in weekly activity to scale bar chart properly
  const maxHour = Math.max(...weeklyHours, 1);

  // Get the last 3 activities performed
  const lastThreeActivities = (user.recentActivities || []).slice(0, 3);

  const formatActivityTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      
      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch (e) {
      return "Recently";
    }
  };

  const getActivityIcon = (actionText: string) => {
    const text = actionText.toLowerCase();
    if (text.includes("quiz")) {
      return <Award className="w-4 h-4 text-[#D4A373]" />;
    }
    if (text.includes("chapter") || text.includes("module")) {
      return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
    }
    if (text.includes("ai") || text.includes("pathway") || text.includes("roadmap")) {
      return <Sparkles className="w-4 h-4 text-indigo-500" />;
    }
    if (text.includes("enroll") || text.includes("course")) {
      return <BookOpen className="w-4 h-4 text-[#5A5A40]" />;
    }
    return <History className="w-4 h-4 text-[#7C7A72]" />;
  };

  return (
    <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-xs overflow-hidden" id="visual-activity-dashboard">
      {/* Dashboard Header */}
      <div className="bg-gradient-to-r from-[#5A5A40] to-[#6B6B4E] p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-[#D4A373] uppercase font-bold block mb-1">
            Student Analytics & Streaks
          </span>
          <h3 className="font-serif font-bold text-lg md:text-xl text-[#FDFBF7]">
            Your Swiss Hospitality Study Ledger
          </h3>
        </div>
        <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/10 backdrop-blur-md">
          <Calendar className="w-4 h-4 text-[#D4A373]" />
          <span className="text-xs font-medium font-mono text-[#FDFBF7]">
            Active Academic Week
          </span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Hero Metrics & Streak Days (4 cols) */}
        <div className="lg:col-span-4 space-y-6 flex flex-col justify-stretch">
          
          {/* Streak Flame Container & Learning Streak Tracker */}
          <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden group flex-1" id="learning-streak-card">
            <div className="absolute top-0 right-0 p-3 opacity-15 pointer-events-none">
              <Sparkles className="w-12 h-12 text-[#D4A373]" />
            </div>
            
            <div>
              {/* Header */}
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#FAECE1] border border-[#F3CFC0] flex items-center justify-center shrink-0">
                  <Flame className="w-5.5 h-5.5 text-[#D4A373] fill-[#D4A373] animate-pulse" />
                </div>
                <div>
                  <span className="text-[9px] font-bold font-mono text-[#D4A373] tracking-widest uppercase block">Continuous Excellence</span>
                  <h4 className="text-[14px] font-serif font-bold text-[#5A5A40]">Learning Streak Ledger</h4>
                </div>
              </div>

              {/* Main Streak Figure */}
              <div className="bg-white border border-[#E6E1D6] rounded-xl p-4 text-center mb-4 shadow-3xs relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5A5A40] via-[#D4A373] to-[#5A5A40]" />
                <span className="text-[36px] font-serif font-black text-[#5A5A40] block leading-none tracking-tight">
                  {streak} {streak === 1 ? 'Day' : 'Days'}
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#7C7A72] uppercase font-bold block mt-1">
                  Active Academic Streak
                </span>
                
                {/* Streak Rank Badge */}
                <div className={`mt-3 py-1.5 px-3 rounded-lg border text-xs font-semibold ${streakBadge.bg} ${streakBadge.border} ${streakBadge.textClass} inline-flex items-center gap-1.5 shadow-2xs`}>
                  <Trophy className="w-3.5 h-3.5 shrink-0" />
                  <span>Rank: {streakBadge.name}</span>
                </div>
                <span className="block text-[10px] text-[#7C7A72] italic mt-1.5 leading-snug">
                  "{streakBadge.desc}"
                </span>
              </div>

              {/* Next Milestone progress */}
              <div className="mb-5 bg-white border border-[#E6E1D6] rounded-xl p-3 shadow-3xs">
                <div className="flex justify-between items-center text-[10px] text-[#7C7A72] font-semibold mb-1.5 font-mono">
                  <span>To Next Level:</span>
                  <span className="text-[#5A5A40] font-bold">{streakBadge.nextMilestone}</span>
                </div>
                <div className="w-full bg-[#F5F5F0] h-2 rounded-full overflow-hidden border border-[#E6E1D6]/50">
                  <div 
                    className="bg-gradient-to-r from-[#5A5A40] to-[#D4A373] h-full rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${streakBadge.nextProgress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-[#7C7A72] font-mono mt-1">
                  <span>Current: {streak}d</span>
                  <span>{streakBadge.nextProgress}% Complete</span>
                </div>
              </div>

              {/* Visual 7-day checklist indicators */}
              <div className="w-full space-y-2 mb-4 bg-white border border-[#E6E1D6] rounded-xl p-3 shadow-3xs">
                <div className="flex justify-between items-center text-[10px] text-[#7C7A72] font-semibold uppercase tracking-wider mb-2 font-mono">
                  <span>Weekly Trail</span>
                  <span className="text-[#5A5A40] font-bold">{weeklyHours.filter(h => h > 0).length}/7 Active</span>
                </div>
                <div className="flex justify-between gap-1.5">
                  {weekdays.map((day, idx) => {
                    const dayStudied = weeklyHours[idx] > 0;
                    const isSelected = selectedDayIdx === idx;
                    return (
                      <button 
                        key={day} 
                        onClick={() => setSelectedDayIdx(isSelected ? null : idx)}
                        className="flex flex-col items-center flex-1 cursor-pointer group/btn focus:outline-none"
                        type="button"
                      >
                        <div 
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                            dayStudied
                              ? "bg-[#5A5A40] text-white border-[#5A5A40] group-hover/btn:bg-[#4A4A33]"
                              : "bg-[#F5F5F0] text-[#7C7A72] border-[#E6E1D6] group-hover/btn:bg-[#E6E1D6]/40"
                          } ${isSelected ? "ring-2 ring-[#D4A373] ring-offset-1" : ""}`}
                          title={`${day}: ${weeklyHours[idx]} hours studied`}
                        >
                          {dayStudied ? "✓" : day.charAt(0)}
                        </div>
                        <span className="text-[9px] font-mono text-[#7C7A72] mt-1 font-bold group-hover/btn:text-[#5A5A40]">{day}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Day details dropdown */}
                {selectedDayIdx !== null && (
                  <div className={`mt-3 p-2.5 rounded-lg border text-[10px] leading-relaxed transition-all duration-300 ${getDayDetail(selectedDayIdx).colorClass} animate-fade-in`}>
                    <div className="font-bold uppercase tracking-wider mb-0.5 font-mono flex justify-between">
                      <span>{weekdays[selectedDayIdx]} Log Summary</span>
                      <span className="text-[8px] underline cursor-pointer hover:text-black" onClick={(e) => { e.stopPropagation(); setSelectedDayIdx(null); }}>Dismiss</span>
                    </div>
                    <p>{getDayDetail(selectedDayIdx).msg}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Daily Hospitality Maxim / Inspiration widget */}
            {maximIndex !== null && (
              <div className="mt-2 p-3.5 bg-[#F5F5F0] border border-[#E6E1D6] rounded-xl relative overflow-hidden shadow-3xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[8px] font-bold font-mono tracking-widest text-[#D4A373] uppercase flex items-center gap-1">
                    <Gift className="w-3 h-3" /> Daily Philosophy
                  </span>
                  <button 
                    onClick={() => setMaximIndex((prev) => prev !== null ? (prev + 1) % hospitalityMaxims.length : 0)}
                    className="text-[8px] font-bold font-mono text-[#5A5A40] hover:text-[#D4A373] transition-colors font-bold"
                  >
                    Next Maxim →
                  </button>
                </div>
                <p className="font-serif italic text-xs text-[#2D2D2A] leading-relaxed font-bold">
                  "{hospitalityMaxims[maximIndex].quote}"
                </p>
                <p className="text-[10px] text-[#7C7A72] mt-1 leading-snug">
                  {hospitalityMaxims[maximIndex].translation}
                </p>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-[#E6E1D6]/60">
                  <span className="text-[8px] font-mono font-bold text-[#5A5A40]">
                    — {hospitalityMaxims[maximIndex].author}
                  </span>
                  <span className="text-[8px] font-mono text-[#7C7A72] italic bg-white/65 px-1.5 py-0.5 rounded border border-[#E6E1D6]/40">
                    Swiss Standard
                  </span>
                </div>
                <p className="text-[9px] text-[#7C7A72] mt-1.5 leading-normal italic">
                  {hospitalityMaxims[maximIndex].context}
                </p>
              </div>
            )}
          </div>

          {/* Quick Study Hours Hero Metric */}
          <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-5 rounded-2xl flex items-center gap-4">
            <div className="p-3 bg-white rounded-xl border border-[#E6E1D6] flex items-center justify-center shadow-2xs text-[#5A5A40]">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[22px] font-mono font-bold text-[#5A5A40] leading-none block">
                {totalHours} hrs
              </span>
              <span className="text-[10px] font-semibold text-[#7C7A72] tracking-wider uppercase font-mono block mt-1">
                Total Study Duration
              </span>
              <span className="text-[9px] text-[#7C7A72] block mt-0.5">
                Avg: <strong className="text-[#5A5A40] font-mono">{averageHours}h</strong> daily focus session
              </span>
            </div>
          </div>

          {/* Academy Achievements Quick Badge */}
          <div className="bg-gradient-to-br from-[#FCF9F2] to-[#FDF4E5] border border-[#D4A373]/30 p-5 rounded-2xl flex items-center gap-4 shadow-3xs">
            <div className="p-3 bg-white rounded-xl border border-[#D4A373]/30 flex items-center justify-center shadow-2xs text-[#D4A373] shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[22px] font-mono font-bold text-[#B27013] leading-none block">
                {[
                  (user?.enrolledCourses?.length || 0) >= 1,
                  Object.values(user?.progress || {}).some((p: any) => p.quizCompleted),
                  Object.values(user?.progress || {}).some((p: any) => p.quizCompleted && p.quizScore === 100),
                  user?.reminderSchedule?.enabled === true,
                  (user?.studyHours || 0) >= 10,
                  (user?.streakDays || 0) >= 3,
                  user?.personalizedPath !== null,
                  Object.values(user?.progress || {}).filter((p: any) => p.certificateGenerated).length >= 2
                ].filter(Boolean).length} / 8 Badges
              </span>
              <span className="text-[10px] font-semibold text-[#7C7A72] tracking-wider uppercase font-mono block mt-1">
                Academy Achievements
              </span>
              <span className="text-[9px] text-[#7C7A72] block mt-0.5">
                View unlocked honors in the Sidebar!
              </span>
            </div>
          </div>

        </div>

        {/* Middle column: Visual Weekly Study Chart (5 cols) */}
        <div className="lg:col-span-5 bg-[#FDFBF7] border border-[#E6E1D6] p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#D4A373]" />
              <span className="text-[11px] font-semibold text-[#5A5A40] uppercase tracking-wider font-mono">
                Weekly Distribution
              </span>
            </div>
            <p className="text-[11px] text-[#7C7A72] leading-relaxed mb-6">
              Hourly effort logged across standard curriculum studies and personalized diagnostic learning modules.
            </p>
          </div>

          {/* Visual Bar Chart */}
          <div className="space-y-4">
            <div className="flex items-end justify-between h-36 gap-2 pt-2 border-b border-[#E6E1D6] px-1">
              {weeklyHours.map((hours, idx) => {
                const pct = Math.max(5, (hours / maxHour) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group cursor-help relative">
                    {/* Tooltip on hover */}
                    <div className="absolute -top-6 bg-[#2D2D2A] text-white text-[9px] font-mono px-1.5 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10 shadow-md">
                      {hours} hours
                    </div>
                    
                    {/* Visual Bar */}
                    <div 
                      className={`w-full rounded-t-md transition-all duration-500 ease-out ${
                        hours > 0 
                          ? "bg-gradient-to-t from-[#5A5A40] to-[#D4A373] group-hover:from-[#4A4A33] group-hover:to-[#C39262]" 
                          : "bg-[#E6E1D6]/60 group-hover:bg-[#E6E1D6]"
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                    
                    {/* Bar value label */}
                    {hours > 0 && (
                      <span className="text-[9px] font-mono text-[#5A5A40] font-bold mt-1.5">
                        {hours}h
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Chart X Axis Labels */}
            <div className="flex justify-between px-1">
              {weekdays.map((day) => (
                <span key={day} className="text-[10px] font-mono text-[#7C7A72] flex-1 text-center font-bold">
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Recent Activity (3 cols) */}
        <div className="lg:col-span-3 bg-[#FDFBF7] border border-[#E6E1D6] p-5 rounded-2xl flex flex-col justify-between" id="recent-activity-panel">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <History className="w-4 h-4 text-[#D4A373]" />
              <span className="text-[11px] font-semibold text-[#5A5A40] uppercase tracking-wider font-mono">
                Recent Activity
              </span>
            </div>

            {lastThreeActivities.length > 0 ? (
              <div className="space-y-4">
                {lastThreeActivities.map((act) => (
                  <div key={act.id} className="flex items-start gap-2.5 border-b border-[#E6E1D6]/55 pb-3 last:border-0 last:pb-0" id={`activity-item-${act.id}`}>
                    <div className="mt-0.5 shrink-0 bg-white p-1 rounded-md border border-[#E6E1D6]/50 shadow-3xs flex items-center justify-center">
                      {getActivityIcon(act.action)}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#2D2D2A] leading-snug">
                        {act.action}
                      </span>
                      <span className="block text-[8px] font-semibold text-[#D4A373] font-mono uppercase mt-1">
                        {formatActivityTime(act.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-6 px-2 space-y-2 flex-1">
                <BookOpen className="w-8 h-8 text-[#E6E1D6] stroke-1" />
                <span className="text-[10px] font-semibold text-[#7C7A72]">No recent actions</span>
                <p className="text-[9px] text-[#7C7A72]/80 leading-relaxed max-w-[160px]">
                  Explore and enroll in courses, complete chapters, or take quizzes to log academic activity.
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E6E1D6] mt-4 text-[9px] text-center text-[#7C7A72] leading-relaxed font-medium">
            Progress verified automatically against Switzerland Blockchain Ledger.
          </div>
        </div>

      </div>
    </div>
  );
};
