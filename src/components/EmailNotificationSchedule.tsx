import React from "react";
import { 
  Bell, 
  Clock, 
  Calendar, 
  Sparkles, 
  Mail, 
  Check, 
  ChevronRight,
  BookOpen
} from "lucide-react";

interface EmailNotificationScheduleProps {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  days: string[];
  setDays: (days: string[]) => void;
  time: string;
  setTime: (time: string) => void;
  studentName: string;
}

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];

export const EmailNotificationSchedule: React.FC<EmailNotificationScheduleProps> = ({
  enabled,
  setEnabled,
  days,
  setDays,
  time,
  setTime,
  studentName
}) => {
  const toggleDay = (day: string) => {
    if (days.includes(day)) {
      setDays(days.filter((d) => d !== day));
    } else {
      setDays([...days, day]);
    }
  };

  const toggleAllDays = () => {
    if (days.length === ALL_DAYS.length) {
      setDays([]);
    } else {
      setDays([...ALL_DAYS]);
    }
  };

  // Generate an AI-powered study reminder preview based on selected parameters
  const getAIPreviewText = () => {
    const formattedDays = days.length === 7 
      ? "every day" 
      : days.length === 0 
        ? "scheduled days" 
        : `every ${days.map(d => d.slice(0, 3)).join(", ")}`;

    return {
      subject: `✨ PHMS AI Study Ledger Reminder for ${studentName || "Alex"}`,
      body: `Grüezi ${studentName || "Alex"},

Based on your personalized Swiss Hospitality study path, our AI model recommends focusing on your active modules today at ${time || "09:00"}.

Your study streak is currently active. Join Coach Sophia to review your latest feedback on Hotel Operations!

Warm regards,
PHMS Academy Coach Bot`
    };
  };

  const preview = getAIPreviewText();

  return (
    <div className="border border-[#E6E1D6] bg-white rounded-2xl overflow-hidden mt-6" id="email-notification-schedule-section">
      {/* Header section */}
      <div className="bg-gradient-to-br from-[#FDFBF7] to-[#F5F5F0] p-5 border-b border-[#E6E1D6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono tracking-wider text-[#D4A373] uppercase font-bold block flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Driven Focus Reminders
          </span>
          <h4 className="font-serif font-bold text-sm text-[#5A5A40]">
            Weekly Study Reminder Schedule
          </h4>
          <p className="text-[11px] text-[#7C7A72] max-w-md">
            Enable automated, AI-personalized email alerts aligned with your optimal circadian learning window.
          </p>
        </div>

        {/* Master Switch Toggle Button */}
        <button
          type="button"
          id="btn-toggle-reminder-schedule"
          onClick={() => setEnabled(!enabled)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            enabled ? "bg-[#5A5A40]" : "bg-[#E6E1D6]"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
              enabled ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Main schedule selector body */}
      <div className={`p-5 transition-all duration-300 ${enabled ? "opacity-100" : "opacity-50 pointer-events-none bg-[#FDFBF7]/50"}`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Days picker column (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
                Select Practice Days
              </label>
              <p className="text-[11px] text-[#7C7A72] mb-3">
                Select the days of the week when your AI coach will prepare specific reading prompts for you.
              </p>
            </div>

            {/* Grid of Days */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ALL_DAYS.map((day) => {
                const isSelected = days.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    id={`btn-day-${day.toLowerCase()}`}
                    onClick={() => toggleDay(day)}
                    disabled={!enabled}
                    className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all text-center flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? "bg-[#5A5A40] border-[#5A5A40] text-white shadow-xs"
                        : "bg-[#FDFBF7] border-[#E6E1D6] text-[#5A5A40] hover:bg-[#F5F5F0]"
                    }`}
                  >
                    <span>{day.slice(0, 3)}</span>
                    {isSelected && <Check className="w-3 h-3 text-white shrink-0" />}
                  </button>
                );
              })}
              
              {/* Select All / Deselect All Button */}
              <button
                type="button"
                id="btn-toggle-all-days"
                onClick={toggleAllDays}
                disabled={!enabled}
                className="px-3 py-2 text-xs font-mono font-bold rounded-xl border border-[#D4A373] text-[#D4A373] bg-transparent hover:bg-[#FDFBF7] transition-all text-center"
              >
                {days.length === ALL_DAYS.length ? "Deselect All" : "Select All"}
              </button>
            </div>
          </div>

          {/* Time Picker Column (5 cols) */}
          <div className="md:col-span-5 space-y-4 flex flex-col justify-between">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2 font-mono flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                Remind At (Local Time)
              </label>
              <p className="text-[11px] text-[#7C7A72] mb-3">
                Pick your target focus window. Reminders will arrive exactly on time.
              </p>
              
              <div className="relative mt-2">
                <input
                  type="time"
                  id="reminder-time-input"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  disabled={!enabled}
                  className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#5A5A40] font-mono text-[#5A5A40] font-bold"
                />
              </div>
            </div>

            {/* Helper active badge status */}
            <div className="p-3 bg-[#F5F5F0] rounded-xl border border-[#E6E1D6] text-[10px] text-[#7C7A72] leading-relaxed">
              <strong>Circadian Integration:</strong> Early morning sessions (07:00 - 09:00) generally yield a 14% higher course completion rate.
            </div>
          </div>

        </div>

        {/* Separator */}
        <div className="w-full bg-[#E6E1D6] h-px my-5" />

        {/* AI Email Reminder Sample Mock Container */}
        <div className="space-y-2">
          <span className="block text-[10px] font-mono tracking-wider text-[#7C7A72] uppercase font-bold">
            Interactive Email Preview
          </span>
          <div className="bg-[#FDFBF7] border border-[#E6E1D6] rounded-xl p-4 font-mono text-[11px] text-[#5A5A40] space-y-2.5 shadow-2xs relative">
            {/* Visual Header bar for Mock email */}
            <div className="flex items-center gap-2 border-b border-[#E6E1D6] pb-2 text-[10px] text-[#7C7A72] overflow-hidden">
              <span className="bg-[#E6E1D6] px-1.5 py-0.5 rounded text-[9px] uppercase font-bold shrink-0">Subject</span>
              <span className="truncate font-semibold">{preview.subject}</span>
            </div>
            
            <div className="whitespace-pre-line leading-relaxed text-[#2D2D2A]">
              {preview.body}
            </div>

            {/* Watermark badge */}
            <div className="absolute bottom-2 right-2 text-[8px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AI Verified Dispatch
            </div>
          </div>
        </div>

      </div>

      {/* Disabled status banner */}
      {!enabled && (
        <div className="bg-amber-50/70 text-amber-800 border-t border-[#E6E1D6] px-5 py-3 text-xs flex items-center gap-2 font-medium">
          <Bell className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Reminders are currently paused. Enable above to begin receiving scheduled study alerts.</span>
        </div>
      )}
    </div>
  );
};
