import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  Clock, 
  BookOpen, 
  TrendingUp, 
  Zap, 
  Globe, 
  Flame, 
  Calendar, 
  Lock, 
  CheckCircle,
  Volume2
} from 'lucide-react';
import { UserState, Course } from '../types';

interface AchievementsProps {
  user: UserState;
  courses: Course[];
}

export interface AchievementItem {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: 'academic' | 'discipline' | 'elite';
  metricLabel: string;
  currentValue: number;
  targetValue: number;
  isUnlocked: boolean;
  unlockedMsg: string;
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    iconBg: string;
    badgeGlow: string;
  };
}

export default function Achievements({ user, courses }: AchievementsProps) {
  // Compute user metrics for achievements
  const enrolledCount = user?.enrolledCourses?.length || 0;
  
  const completedCourses = Object.values(user?.progress || {}).filter(
    (p) => p.quizCompleted
  ).length;

  const hasPerfectScore = Object.values(user?.progress || {}).some(
    (p) => p.quizCompleted && p.quizScore === 100
  );

  const highestScore = Object.values(user?.progress || {}).reduce(
    (max, p) => (p.quizScore && p.quizScore > max ? p.quizScore : max), 
    0
  );

  const isReminderEnabled = user?.reminderSchedule?.enabled === true;
  const studyHours = user?.studyHours || 0;
  const streakDays = user?.streakDays || 0;
  const hasPersonalPath = user?.personalizedPath !== null;
  const certificateCount = Object.values(user?.progress || {}).filter(
    (p) => p.certificateGenerated
  ).length;

  const achievementsList: AchievementItem[] = [
    {
      id: 'swiss-initiate',
      name: 'Swiss Initiate',
      description: 'Take your first step into professional excellence. Enroll in at least one standard curriculum course.',
      icon: <BookOpen className="w-6 h-6" />,
      category: 'academic',
      metricLabel: 'Enrolled Courses',
      currentValue: enrolledCount,
      targetValue: 1,
      isUnlocked: enrolledCount >= 1,
      unlockedMsg: 'Admitted to the Academy',
      colorTheme: {
        bg: 'from-[#FDFBF7] to-[#F5F5F0]',
        border: 'border-[#C5D0BA]',
        text: 'text-[#5A5A40]',
        iconBg: 'bg-[#5A5A40]/10 text-[#5A5A40]',
        badgeGlow: 'shadow-[0_0_15px_rgba(90,90,64,0.15)]',
      }
    },
    {
      id: 'first-course-completed',
      name: 'First Course Completed',
      description: 'Complete all lessons and pass the final examination of any curriculum library course.',
      icon: <Award className="w-6 h-6" />,
      category: 'academic',
      currentValue: completedCourses,
      targetValue: 1,
      metricLabel: 'Completed Courses',
      isUnlocked: completedCourses >= 1,
      unlockedMsg: 'First Graduate Honor',
      colorTheme: {
        bg: 'from-[#FEFDF9] to-[#FEF5E7]',
        border: 'border-[#F5DEBC]',
        text: 'text-[#B27013]',
        iconBg: 'bg-[#B27013]/10 text-[#B27013]',
        badgeGlow: 'shadow-[0_0_15px_rgba(178,112,19,0.15)]',
      }
    },
    {
      id: 'perfect-quiz-score',
      name: 'Perfect Quiz Score',
      description: 'Demonstrate impeccable Swiss precision. Pass any examination with a flawless score of 100%.',
      icon: <Trophy className="w-6 h-6" />,
      category: 'academic',
      currentValue: hasPerfectScore ? 100 : highestScore,
      targetValue: 100,
      metricLabel: 'Highest Exam Score',
      isUnlocked: hasPerfectScore,
      unlockedMsg: 'Valedictorian Grade',
      colorTheme: {
        bg: 'from-[#FCF9F2] to-[#FDF4E5]',
        border: 'border-[#D4A373]/60',
        text: 'text-[#D4A373]',
        iconBg: 'bg-[#D4A373]/10 text-[#D4A373]',
        badgeGlow: 'shadow-[0_0_15px_rgba(212,163,115,0.2)]',
      }
    },
    {
      id: 'early-bird-learner',
      name: 'Early Bird Learner',
      description: 'Punctuality and rigorous preparation define a leader. Enable a daily Study Reminder schedule to stay ahead.',
      icon: <Clock className="w-6 h-6" />,
      category: 'discipline',
      currentValue: isReminderEnabled ? 1 : 0,
      targetValue: 1,
      metricLabel: 'Reminder Active',
      isUnlocked: isReminderEnabled,
      unlockedMsg: 'Punctual & Prepared',
      colorTheme: {
        bg: 'from-[#F6F8F5] to-[#EAECE6]',
        border: 'border-[#A3C1AD]',
        text: 'text-[#5A6E4D]',
        iconBg: 'bg-[#5A6E4D]/10 text-[#5A6E4D]',
        badgeGlow: 'shadow-[0_0_15px_rgba(90,110,77,0.15)]',
      }
    },
    {
      id: 'dedicated-scholar',
      name: 'Dedicated Scholar',
      description: 'Excellence is an act of repetition. Accumulate at least 10 hours of active lecture study time.',
      icon: <TrendingUp className="w-6 h-6" />,
      category: 'discipline',
      currentValue: studyHours,
      targetValue: 10,
      metricLabel: 'Study Hours Logged',
      isUnlocked: studyHours >= 10,
      unlockedMsg: 'High Diligence',
      colorTheme: {
        bg: 'from-[#EAF3F5] to-[#DCEEF2]',
        border: 'border-[#BFDADF]',
        text: 'text-[#2C6274]',
        iconBg: 'bg-[#2C6274]/10 text-[#2C6274]',
        badgeGlow: 'shadow-[0_0_15px_rgba(44,98,116,0.15)]',
      }
    },
    {
      id: 'academic-streak',
      name: 'Academic Streak',
      description: 'Maintain deep engagement. Keep your study streak active for 3 consecutive days.',
      icon: <Flame className="w-6 h-6" />,
      category: 'discipline',
      currentValue: streakDays,
      targetValue: 3,
      metricLabel: 'Streak Days',
      isUnlocked: streakDays >= 3,
      unlockedMsg: 'Habitual Learner',
      colorTheme: {
        bg: 'from-[#FFF8F8] to-[#FFF0F0]',
        border: 'border-rose-200',
        text: 'text-rose-600',
        iconBg: 'bg-rose-50 text-rose-600',
        badgeGlow: 'shadow-[0_0_15px_rgba(225,29,72,0.15)]',
      }
    },
    {
      id: 'pathfinder',
      name: 'Pathfinder',
      description: 'Envision your career goals. Utilize the server-side AI model to synthesize a custom learning roadmap.',
      icon: <Sparkles className="w-6 h-6" />,
      category: 'elite',
      currentValue: hasPersonalPath ? 1 : 0,
      targetValue: 1,
      metricLabel: 'Custom Path generated',
      isUnlocked: hasPersonalPath,
      unlockedMsg: 'AI Strategist',
      colorTheme: {
        bg: 'from-[#FAF6FE] to-[#F2E5FC]',
        border: 'border-purple-200',
        text: 'text-purple-700',
        iconBg: 'bg-purple-100 text-purple-700',
        badgeGlow: 'shadow-[0_0_15px_rgba(126,34,206,0.15)]',
      }
    },
    {
      id: 'global-ambassador',
      name: 'Global Ambassador',
      description: 'The pinnacle of academic distinction. Earn at least 2 verified, high-contrast digital diploma certificates.',
      icon: <Globe className="w-6 h-6" />,
      category: 'elite',
      currentValue: certificateCount,
      targetValue: 2,
      metricLabel: 'Certificates Issued',
      isUnlocked: certificateCount >= 2,
      unlockedMsg: 'Elite Swiss Graduate',
      colorTheme: {
        bg: 'from-[#F1F7F9] to-[#E0F2FE]',
        border: 'border-sky-200',
        text: 'text-sky-700',
        iconBg: 'bg-sky-100 text-sky-700',
        badgeGlow: 'shadow-[0_0_15px_rgba(3,105,161,0.15)]',
      }
    }
  ];

  const unlockedCount = achievementsList.filter(a => a.isUnlocked).length;
  const percentageAll = Math.round((unlockedCount / achievementsList.length) * 100);

  return (
    <div className="space-y-6" id="achievements-dashboard">
      {/* Hero Stats Panel */}
      <div className="bg-white border border-[#E6E1D6] p-6 rounded-2xl shadow-xs relative overflow-hidden" id="achievements-hero">
        <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 opacity-5 pointer-events-none">
          <Trophy className="w-72 h-72 text-[#5A5A40]" />
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[10px] font-mono font-bold text-[#D4A373] uppercase tracking-wider block">
              Swiss Academy Gamification Ledger
            </span>
            <h3 className="font-serif font-bold text-[#5A5A40] text-2xl">
              Professional Badges & Achievements
            </h3>
            <p className="text-xs text-[#7C7A72] leading-relaxed">
              Earn distinctive digital credentials and luxury-tier badges as you master hospitality principles, lock down perfect exam grades, and practice consistent study scheduling.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#FDFBF7] border border-[#E6E1D6] p-4 rounded-xl shrink-0">
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  className="stroke-[#E6E1D6]/70 fill-none"
                  strokeWidth="5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  className="stroke-[#5A5A40] fill-none transition-all duration-1000 ease-out"
                  strokeWidth="5"
                  strokeDasharray={2 * Math.PI * 26}
                  strokeDashoffset={2 * Math.PI * 26 - (percentageAll / 100) * (2 * Math.PI * 26)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-sm font-black text-[#5A5A40] font-mono">{percentageAll}%</span>
              </div>
            </div>
            
            <div className="space-y-0.5">
              <span className="block text-[10px] font-mono text-[#7C7A72] uppercase font-bold tracking-wider">
                Unlocks Completed
              </span>
              <span className="block text-lg font-serif font-black text-[#5A5A40]">
                {unlockedCount} / {achievementsList.length}
              </span>
              <span className="block text-[9px] text-[#7C7A72] italic">
                Keep learning to unlock elite statuses
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout of Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="achievements-grid">
        {achievementsList.map((ach) => {
          const progressPercent = Math.min(100, Math.round((ach.currentValue / ach.targetValue) * 100));
          
          return (
            <div 
              key={ach.id}
              id={`achievement-card-${ach.id}`}
              className={`bg-white border p-5 rounded-2xl flex flex-col justify-between gap-4 transition-all duration-300 relative overflow-hidden ${
                ach.isUnlocked 
                  ? `border-[#E6E1D6] hover:shadow-md ${ach.colorTheme.badgeGlow}` 
                  : 'border-[#E6E1D6]/60 opacity-80'
              }`}
            >
              {/* Overlay for locked achievements */}
              {!ach.isUnlocked && (
                <div className="absolute top-2 right-2 bg-[#F5F5F0] border border-[#E6E1D6] p-1.5 rounded-lg text-[#7C7A72]" title="Locked">
                  <Lock className="w-3 h-3" />
                </div>
              )}

              {/* Status Ribbon for unlocked */}
              {ach.isUnlocked && (
                <div className="absolute top-2 right-2 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md text-[8px] font-bold font-mono text-emerald-700 uppercase tracking-wider">
                  ✓ {ach.unlockedMsg}
                </div>
              )}

              {/* Header Content */}
              <div className="flex gap-4">
                {/* Icon Circle */}
                <div className={`p-3 rounded-xl shrink-0 flex items-center justify-center border ${
                  ach.isUnlocked 
                    ? `bg-gradient-to-br ${ach.colorTheme.bg} ${ach.colorTheme.border} ${ach.colorTheme.text}` 
                    : 'bg-[#F5F5F0] border-[#E6E1D6] text-gray-400'
                }`}>
                  {ach.icon}
                </div>

                <div className="space-y-1 pr-6">
                  <span className={`text-[8px] font-bold font-mono uppercase tracking-widest px-1.5 py-0.2 rounded-sm border ${
                    ach.category === 'academic' 
                      ? 'bg-amber-50 border-amber-200 text-amber-800'
                      : ach.category === 'discipline'
                      ? 'bg-blue-50 border-blue-200 text-blue-800'
                      : 'bg-purple-50 border-purple-200 text-purple-800'
                  }`}>
                    {ach.category}
                  </span>
                  
                  <h4 className={`font-serif font-black text-sm mt-1 ${
                    ach.isUnlocked ? 'text-[#2D2D2A]' : 'text-gray-500'
                  }`}>
                    {ach.name}
                  </h4>
                  
                  <p className="text-[11px] text-[#7C7A72] leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Footer and Progress */}
              <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-3 rounded-xl">
                <div className="flex justify-between items-center text-[10px] font-semibold text-[#5A5A40] mb-1.5 font-mono">
                  <span>{ach.metricLabel}</span>
                  <span>{ach.currentValue} / {ach.targetValue}</span>
                </div>
                <div className="w-full bg-[#E6E1D6]/40 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${
                      ach.isUnlocked 
                        ? 'bg-[#5A5A40]' 
                        : 'bg-gray-400'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
