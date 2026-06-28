import React, { useState, useRef, useEffect } from "react";
import { 
  Award, 
  Trophy, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  BookOpen, 
  ChevronRight, 
  X, 
  HelpCircle,
  TrendingUp,
  ChevronDown
} from "lucide-react";
import { UserState } from "../types";

interface ScholarRankBadgeProps {
  user: UserState;
}

interface RankDefinition {
  name: "Novice" | "Apprentice" | "Expert" | "Master";
  badgeClass: string;
  iconColor: string;
  badgeBorder: string;
  themeColor: string;
  description: string;
  benefit: string;
}

const RANKS: Record<string, RankDefinition> = {
  Novice: {
    name: "Novice",
    badgeClass: "bg-[#F3F1EC] text-[#7C7A72]",
    badgeBorder: "border-[#E6E1D6]",
    iconColor: "text-[#9A9890]",
    themeColor: "#7C7A72",
    description: "Beginning your premium journey into Swiss hospitality excellence.",
    benefit: "Access to baseline standard curriculum modules."
  },
  Apprentice: {
    name: "Apprentice",
    badgeClass: "bg-[#EAECE6] text-[#5A6E4D]",
    badgeBorder: "border-[#C5D0BA]",
    iconColor: "text-[#5A6E4D]",
    themeColor: "#5A6E4D",
    description: "Demonstrating consistent study habits and operational foundation.",
    benefit: "Priority Coach Sophie response guidelines enabled."
  },
  Expert: {
    name: "Expert",
    badgeClass: "bg-[#FEF5E7] text-[#B27013]",
    badgeBorder: "border-[#F5DEBC]",
    iconColor: "text-[#B27013]",
    themeColor: "#B27013",
    description: "Highly proficient in luxury-tier simulations and management theories.",
    benefit: "Custom AI study planner generation tier enabled."
  },
  Master: {
    name: "Master",
    badgeClass: "bg-[#EAF3F5] text-[#2C6274]",
    badgeBorder: "border-[#BFDADF]",
    iconColor: "text-[#2C6274]",
    themeColor: "#2C6274",
    description: "The peak of hotel administration expertise and strategic execution.",
    benefit: "Elite Swiss Diplomatic Certificate validation ledger enabled."
  }
};

export const ScholarRankBadge: React.FC<ScholarRankBadgeProps> = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Compute metrics
  const totalHours = user.studyHours || 0;
  // A course is completed if the progress quizCompleted flag is true
  const completedCourses = Object.values(user.progress || {}).filter(
    (p: any) => p.quizCompleted
  ).length;

  // Determine Rank
  let currentRank: "Novice" | "Apprentice" | "Expert" | "Master" = "Novice";
  let nextRank: "Apprentice" | "Expert" | "Master" | null = "Apprentice";

  if (totalHours >= 20 && completedCourses >= 3) {
    currentRank = "Master";
    nextRank = null;
  } else if (totalHours >= 12 && completedCourses >= 2) {
    currentRank = "Expert";
    nextRank = "Master";
  } else if (totalHours >= 5 || completedCourses >= 1) {
    currentRank = "Apprentice";
    nextRank = "Expert";
  } else {
    currentRank = "Novice";
    nextRank = "Apprentice";
  }

  const rankData = RANKS[currentRank];

  // Requirements for next levels
  const getRequirements = (rank: "Apprentice" | "Expert" | "Master") => {
    switch (rank) {
      case "Apprentice":
        return { hours: 5, courses: 1, type: "OR" };
      case "Expert":
        return { hours: 12, courses: 2, type: "AND" };
      case "Master":
        return { hours: 20, courses: 3, type: "AND" };
    }
  };

  const reqs = nextRank ? getRequirements(nextRank) : null;

  // Calculate percentage progress to next rank
  let progressPercent = 100;
  if (reqs) {
    const hoursPart = Math.min(1, totalHours / reqs.hours);
    const coursesPart = Math.min(1, completedCourses / reqs.courses);
    if (reqs.type === "OR") {
      progressPercent = Math.round(Math.max(hoursPart, coursesPart) * 100);
    } else {
      progressPercent = Math.round(((hoursPart + coursesPart) / 2) * 100);
    }
  }

  const getRankIcon = (rankName: string, className = "w-4 h-4") => {
    switch (rankName) {
      case "Master":
        return <Trophy className={`${className} text-[#2C6274]`} />;
      case "Expert":
        return <Sparkles className={`${className} text-[#B27013]`} />;
      case "Apprentice":
        return <ShieldCheck className={`${className} text-[#5A6E4D]`} />;
      default:
        return <Award className={`${className} text-[#7C7A72]`} />;
    }
  };

  return (
    <div className="relative shrink-0" ref={containerRef} id="scholar-rank-badge-container">
      {/* Clickable Badge Button */}
      <button
        type="button"
        id="btn-scholar-rank-badge"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all hover:brightness-95 cursor-pointer shadow-3xs ${rankData.badgeClass} ${rankData.badgeBorder}`}
      >
        {getRankIcon(currentRank, "w-3.5 h-3.5")}
        <span className="hidden sm:inline font-mono tracking-wide text-[10px] uppercase">Rank:</span>
        <span className="font-serif font-bold">{currentRank}</span>
        <ChevronDown className="w-3 h-3 opacity-60" />
      </button>

      {/* Popover Dropdown Card */}
      {isOpen && (
        <div 
          className="absolute right-0 mt-2.5 w-80 bg-white border border-[#E6E1D6] rounded-2xl shadow-xl z-50 overflow-hidden animate-scale-in"
          id="scholar-rank-popover"
        >
          {/* Header */}
          <div className="bg-gradient-to-br from-[#FDFBF7] to-[#F5F5F0] border-b border-[#E6E1D6] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#D4A373]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4A373]">
                Scholar Rank Ledger
              </span>
            </div>
            <button 
              type="button" 
              onClick={() => setIsOpen(false)}
              className="text-[#7C7A72] hover:text-[#5A5A40] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Current Rank Panel */}
          <div className="p-4 space-y-4">
            
            {/* Rank Spotlight */}
            <div className="flex items-center gap-3 bg-[#FDFBF7] border border-[#E6E1D6] p-3 rounded-xl">
              <div className="p-2.5 bg-white rounded-xl border border-[#E6E1D6] flex items-center justify-center shadow-3xs shrink-0">
                {getRankIcon(currentRank, "w-6 h-6")}
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-[#D4A373] uppercase font-bold tracking-wider">Current Standing</span>
                <h4 className="font-serif font-bold text-base text-[#5A5A40] flex items-center gap-1.5">
                  {currentRank}
                </h4>
              </div>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 bg-[#F5F5F0]/60 border border-[#E6E1D6]/70 rounded-xl flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#7C7A72]" />
                <div className="space-y-0.5">
                  <span className="text-[9px] text-[#7C7A72] font-semibold block uppercase tracking-wider">Study Time</span>
                  <span className="font-mono text-xs font-bold text-[#5A5A40]">{totalHours} hrs</span>
                </div>
              </div>
              <div className="p-3 bg-[#F5F5F0]/60 border border-[#E6E1D6]/70 rounded-xl flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#7C7A72]" />
                <div className="space-y-0.5">
                  <span className="text-[9px] text-[#7C7A72] font-semibold block uppercase tracking-wider">Completed</span>
                  <span className="font-mono text-xs font-bold text-[#5A5A40]">{completedCourses} modules</span>
                </div>
              </div>
            </div>

            {/* Rank Description */}
            <div className="text-xs text-[#7C7A72] leading-relaxed border-t border-[#E6E1D6]/50 pt-3">
              <p className="mb-2">
                <strong>Description:</strong> {rankData.description}
              </p>
              <p className="text-[#5A5A40]">
                <strong>Active Perk:</strong> {rankData.benefit}
              </p>
            </div>

            {/* Next Rank Goal / Progress */}
            {nextRank && reqs ? (
              <div className="border-t border-[#E6E1D6]/50 pt-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#7C7A72] flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-[#D4A373]" />
                    Progress to {nextRank}
                  </span>
                  <span className="font-mono text-[#D4A373]">{progressPercent}%</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 bg-[#F3F1EC] rounded-full overflow-hidden border border-[#E6E1D6]/50">
                  <div 
                    className="h-full bg-gradient-to-r from-[#D4A373] to-[#5A5A40] transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Requirement list */}
                <div className="bg-[#FDFBF7] p-2.5 rounded-lg border border-[#E6E1D6] text-[10px] text-[#7C7A72] space-y-1">
                  <span className="font-bold text-[#5A5A40] block uppercase tracking-wider mb-1">
                    Requirements for {nextRank}:
                  </span>
                  <div className="flex justify-between">
                    <span>• Study Hours:</span>
                    <span className={`font-mono font-semibold ${totalHours >= reqs.hours ? 'text-emerald-700 font-bold' : 'text-[#7C7A72]'}`}>
                      {totalHours} / {reqs.hours} hrs
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Completed Modules:</span>
                    <span className={`font-mono font-semibold ${completedCourses >= reqs.courses ? 'text-emerald-700 font-bold' : 'text-[#7C7A72]'}`}>
                      {completedCourses} / {reqs.courses} modules
                    </span>
                  </div>
                  <div className="text-[9px] italic text-center text-[#D4A373] mt-1">
                    Need {reqs.type === "OR" ? "either" : "both"} requirements.
                  </div>
                </div>
              </div>
            ) : (
              <div className="border-t border-[#E6E1D6]/50 pt-3 text-center py-2 bg-gradient-to-r from-[#FEF5E7] to-[#EAF3F5] rounded-xl border border-[#BFDADF] text-[11px] text-[#2C6274] font-bold">
                🏆 Congratulations! You have reached Master rank!
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};
