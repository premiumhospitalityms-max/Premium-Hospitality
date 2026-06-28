import React, { useState } from "react";
import { 
  X, 
  Send, 
  MessageSquare, 
  AlertTriangle, 
  Lightbulb, 
  CheckCircle,
  HelpCircle,
  Loader2
} from "lucide-react";

interface FeedbackModalProps {
  onClose: () => void;
  userEmail: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ onClose, userEmail }) => {
  const [feedbackType, setFeedbackType] = useState<"feature" | "issue" | "other">("feature");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setError("Please fill out all fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/feedback/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userEmail,
          type: feedbackType,
          subject,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit feedback. Please try again.");
      }

      const data = await response.json();
      if (data.success) {
        setIsSuccess(true);
      } else {
        throw new Error(data.error || "Submission failed.");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" 
      id="feedback-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="bg-white border border-[#E6E1D6] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-scale-in"
        id="feedback-modal-container"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#5A5A40] to-[#6B6B4E] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#D4A373]" />
            <h3 className="font-serif font-bold text-base md:text-lg text-[#FDFBF7]" id="feedback-modal-title">
              Submit Platform Feedback
            </h3>
          </div>
          <button 
            type="button" 
            id="btn-close-feedback-modal-header"
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          /* Success Screen */
          <div className="p-8 text-center space-y-4" id="feedback-success-state">
            <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h4 className="font-serif font-bold text-lg text-[#5A5A40]">
                Thank you for your feedback!
              </h4>
              <p className="text-xs text-[#7C7A72] max-w-sm mx-auto leading-relaxed">
                Your message regarding <strong className="text-[#5A5A40]">{subject}</strong> has been logged into the Swiss Academy Administrator ledger. Our technical support team reviews every request to ensure pristine service.
              </p>
            </div>

            <div className="pt-4">
              <button
                type="button"
                id="btn-feedback-success-done"
                onClick={onClose}
                className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs md:text-sm px-6 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Submission Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-4" id="feedback-submission-form">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2" id="feedback-error-banner">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Email Field (ReadOnly) */}
            <div>
              <label className="block text-xs font-semibold text-[#7C7A72] uppercase tracking-wider mb-1.5 font-mono">
                Submitting As
              </label>
              <input
                type="text"
                disabled
                value={userEmail}
                className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2 text-xs bg-[#F5F5F0] text-[#7C7A72] font-mono cursor-not-allowed"
                id="input-feedback-email"
              />
            </div>

            {/* Feedback Type Tabs / Selector */}
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2 font-mono">
                Feedback Category
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  id="btn-category-feature"
                  onClick={() => setFeedbackType("feature")}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    feedbackType === "feature"
                      ? "bg-[#5A5A40] border-[#5A5A40] text-white shadow-xs"
                      : "bg-[#FDFBF7] border-[#E6E1D6] text-[#5A5A40] hover:bg-[#F5F5F0]"
                  }`}
                >
                  <Lightbulb className={`w-4 h-4 ${feedbackType === "feature" ? "text-[#D4A373]" : "text-[#7C7A72]"}`} />
                  <span>Feature Request</span>
                </button>

                <button
                  type="button"
                  id="btn-category-issue"
                  onClick={() => setFeedbackType("issue")}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    feedbackType === "issue"
                      ? "bg-rose-900 border-rose-900 text-white shadow-xs"
                      : "bg-[#FDFBF7] border-[#E6E1D6] text-[#5A5A40] hover:bg-[#F5F5F0]"
                  }`}
                >
                  <AlertTriangle className={`w-4 h-4 ${feedbackType === "issue" ? "text-rose-400" : "text-[#7C7A72]"}`} />
                  <span>Platform Issue</span>
                </button>

                <button
                  type="button"
                  id="btn-category-other"
                  onClick={() => setFeedbackType("other")}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    feedbackType === "other"
                      ? "bg-[#D4A373] border-[#D4A373] text-white shadow-xs"
                      : "bg-[#FDFBF7] border-[#E6E1D6] text-[#5A5A40] hover:bg-[#F5F5F0]"
                  }`}
                >
                  <HelpCircle className={`w-4 h-4 ${feedbackType === "other" ? "text-white" : "text-[#7C7A72]"}`} />
                  <span>Other / Inquiry</span>
                </button>
              </div>
            </div>

            {/* Subject Field */}
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5 font-mono">
                Subject
              </label>
              <input
                type="text"
                id="input-feedback-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Intermittent luxury-path loading delay"
                required
                className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] text-[#5A5A40]"
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5 font-mono">
                Message / Detail
              </label>
              <textarea
                id="textarea-feedback-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your suggestion or the problem you encountered in complete detail. Our team will read this ledger item immediately."
                rows={4}
                required
                className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] text-[#5A5A40] placeholder-[#7C7A72]/60 resize-none"
              />
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                id="btn-cancel-feedback"
                onClick={onClose}
                className="border border-[#E6E1D6] hover:bg-[#F5F5F0] text-[#5A5A40] px-5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                type="submit"
                id="btn-submit-feedback"
                disabled={isSubmitting}
                className={`text-white font-bold text-xs md:text-sm px-6 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer flex items-center gap-1.5 ${
                  feedbackType === "issue" 
                    ? "bg-rose-800 hover:bg-rose-900" 
                    : "bg-[#5A5A40] hover:bg-[#4A4A33]"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Ledger Entry
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
