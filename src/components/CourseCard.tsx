import React, { useState } from 'react';
import JSZip from 'jszip';
import { Course, StudentProgress, UserState } from '../types';
import { BookOpen, Award, CheckCircle, Lock, Star, Clock, ChevronDown, ChevronUp, Play, Sparkles, Edit3, Save, Check, Trash2, MessageSquare, User, Bookmark, EyeOff, Maximize2, Minimize2, FileText, Upload, ShieldCheck, Download } from 'lucide-react';

interface CourseCardProps {
  key?: any;
  course: Course;
  progress?: StudentProgress;
  user: UserState;
  onEnroll: (courseId: string) => any;
  onReadChapter: (courseId: string, chapterId: string, complete: boolean) => any;
  onStartQuiz: (course: Course) => void;
  onOpenPremiumModal: () => void;
  onShowToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
  onUpdateCourseReviews?: (courseId: string, avgRating: number, reviews: any[]) => void;
  onToggleSave?: (courseId: string, saved: boolean) => void;
  isExamMode?: boolean;
  isAdminMode?: boolean;
  onUploadNote?: (courseId: string, title: string, content: string, description?: string, tags?: string[]) => any;
  onDeleteNote?: (courseId: string, noteId: string) => any;
  onUploadVideo?: (courseId: string, title: string, videoUrl: string, description?: string, tags?: string[]) => any;
  onDeleteVideo?: (courseId: string, videoId: string) => any;
  courses?: Course[];
}

const getCourseTags = (course: Course) => {
  const tags: Array<{ text: string; bg: string; textCol: string; border: string }> = [];
  const idLower = course.id.toLowerCase();
  const titleLower = course.title.toLowerCase();

  // 1. Operations: Muted Slate Blue
  if (
    idLower.includes('hfh') || idLower.includes('hsk') || idLower.includes('bgh') || idLower.includes('cms') || idLower.includes('ebc') ||
    titleLower.includes('operations') || titleLower.includes('housekeeping') || titleLower.includes('laundry') || titleLower.includes('butler') || titleLower.includes('protocols')
  ) {
    tags.push({ 
      text: 'Operations', 
      bg: 'bg-[#EAF3F5]', 
      textCol: 'text-[#2C6274]', 
      border: 'border-[#BFDADF]' 
    });
  }

  // 2. Culinary: Warm Terracotta / Rose-Gold
  if (
    idLower.includes('fb') || idLower.includes('fpp') || idLower.includes('cat') || idLower.includes('bar') ||
    titleLower.includes('sommelier') || titleLower.includes('dining') || titleLower.includes('menu') || titleLower.includes('kitchen') || titleLower.includes('food') || titleLower.includes('beverage') || titleLower.includes('wine') || titleLower.includes('culinary')
  ) {
    tags.push({ 
      text: 'Culinary', 
      bg: 'bg-[#FDF2E9]', 
      textCol: 'text-[#A05E2B]', 
      border: 'border-[#FADCC3]' 
    });
  }

  // 3. Management: Herbal Sage
  if (
    idLower.includes('trm') || idLower.includes('evm') || idLower.includes('hfh') ||
    titleLower.includes('management') || titleLower.includes('tourism') || titleLower.includes('development') || titleLower.includes('engineering') || titleLower.includes('events') || titleLower.includes('corporate')
  ) {
    tags.push({ 
      text: 'Management', 
      bg: 'bg-[#EAECE6]', 
      textCol: 'text-[#5A6E4D]', 
      border: 'border-[#C5D0BA]' 
    });
  }

  // Fallback if no specific category matched
  if (tags.length === 0) {
    if (course.category === 'Hotel') {
      tags.push({ text: 'Operations', bg: 'bg-[#EAF3F5]', textCol: 'text-[#2C6274]', border: 'border-[#BFDADF]' });
    } else if (course.category === 'Hospitality') {
      tags.push({ text: 'Culinary', bg: 'bg-[#FDF2E9]', textCol: 'text-[#A05E2B]', border: 'border-[#FADCC3]' });
    } else {
      tags.push({ text: 'Management', bg: 'bg-[#EAECE6]', textCol: 'text-[#5A6E4D]', border: 'border-[#C5D0BA]' });
    }
  }

  return tags;
};

const getYoutubeEmbedUrl = (url: string) => {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  
  // extract youtube ID
  let videoId = '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    videoId = match[2];
  }
  
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return '';
};

export default function CourseCard({
  course,
  progress,
  user,
  onEnroll,
  onReadChapter,
  onStartQuiz,
  onOpenPremiumModal,
  onShowToast,
  onUpdateCourseReviews,
  onToggleSave,
  isExamMode = false,
  isAdminMode = false,
  onUploadNote,
  onDeleteNote,
  onUploadVideo,
  onDeleteVideo,
  courses = []
}: CourseCardProps) {
  const isSaved = user?.savedCourses?.includes(course.id) || false;
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [chapterQuizFinished, setChapterQuizFinished] = useState(false);

  // Admin notes and videos portal states
  const [adminNoteTitle, setAdminNoteTitle] = useState('');
  const [adminNoteDescription, setAdminNoteDescription] = useState('');
  const [adminNoteTags, setAdminNoteTags] = useState('');
  const [isSuggestingNoteTags, setIsSuggestingNoteTags] = useState(false);
  const [adminNoteContent, setAdminNoteContent] = useState('');
  const [adminVideoTitle, setAdminVideoTitle] = useState('');
  const [adminVideoDescription, setAdminVideoDescription] = useState('');
  const [adminVideoTags, setAdminVideoTags] = useState('');
  const [adminVideoUrl, setAdminVideoUrl] = useState('');
  const [activeVideo, setActiveVideo] = useState<{ id: string; title: string; videoUrl: string } | null>(null);
  const [activeNote, setActiveNote] = useState<{ id: string; title: string; content: string } | null>(null);
  const [dragActiveNote, setDragActiveNote] = useState(false);
  const [dragActiveVideo, setDragActiveVideo] = useState(false);

  // Comments for learning resources (notes and videos)
  const [resourceComments, setResourceComments] = useState<any[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  React.useEffect(() => {
    const activeResourceId = activeNote?.id || activeVideo?.id;
    if (activeResourceId) {
      setLoadingComments(true);
      setNewCommentText('');
      fetch(`/api/resources/${activeResourceId}/comments`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setResourceComments(data.comments || []);
          }
        })
        .catch(err => console.error("Error fetching comments:", err))
        .finally(() => setLoadingComments(false));
    } else {
      setResourceComments([]);
    }
  }, [activeNote, activeVideo]);

  const handlePostComment = async () => {
    const activeResourceId = activeNote?.id || activeVideo?.id;
    if (!activeResourceId || !newCommentText.trim()) return;

    setSubmittingComment(true);
    try {
      const response = await fetch(`/api/resources/${activeResourceId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          text: newCommentText,
          role: isAdminMode ? 'admin' : 'student'
        })
      });
      const data = await response.json();
      if (data.success) {
        setResourceComments(prev => [...prev, data.comment]);
        setNewCommentText('');
        onShowToast?.("Insight posted successfully! 💬", "success");
      } else {
        onShowToast?.("Failed to post comment: " + data.error, "error");
      }
    } catch (err) {
      console.error("Error posting comment:", err);
      onShowToast?.("An error occurred while posting your comment.", "error");
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    const activeResourceId = activeNote?.id || activeVideo?.id;
    if (!activeResourceId) return;

    try {
      const response = await fetch(`/api/resources/${activeResourceId}/comments/${commentId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        setResourceComments(prev => prev.filter(c => c.id !== commentId));
        onShowToast?.("Comment deleted.", "info");
      } else {
        onShowToast?.("Failed to delete comment.", "error");
      }
    } catch (err) {
      console.error("Error deleting comment:", err);
      onShowToast?.("An error occurred while deleting the comment.", "error");
    }
  };

  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg' | 'xl' | '2xl'>('md');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [readingTheme, setReadingTheme] = useState<'light' | 'sepia' | 'dark' | 'cream'>('light');
  const [isGeneratingDeepDive, setIsGeneratingDeepDive] = useState(false);
  const [deepDiveContent, setDeepDiveContent] = useState<string | null>(null);

  React.useEffect(() => {
    setDeepDiveContent(null);
  }, [activeChapterId]);

  const handleDownloadAllNotes = async () => {
    if (!course.uploadedNotes || course.uploadedNotes.length === 0) {
      onShowToast?.("No notes available to download.", "error");
      return;
    }
    try {
      const zip = new JSZip();
      
      // Add a readme file to explain the contents
      zip.file("README.md", `# ${course.title} Study Guide\n\nThis ZIP contains the study guides and learning resources for the **${course.title}** course.\nDownloaded on: ${new Date().toLocaleDateString()}\n`);

      course.uploadedNotes.forEach((note, index) => {
        // Sanitize note title to create a safe file name
        const sanitizedTitle = note.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() || `resource_${index + 1}`;
        const fileName = `${index + 1}_${sanitizedTitle}.md`;
        
        // Construct the note content with a nice header
        let fileContent = `# ${note.title}\n`;
        if (note.description) {
          fileContent += `> ${note.description}\n\n`;
        }
        fileContent += `*Uploaded: ${new Date(note.timestamp).toLocaleString()}*\n\n---\n\n${note.content}`;
        
        zip.file(fileName, fileContent);
      });

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${course.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_learning_resources.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      onShowToast?.(`Successfully downloaded all ${course.uploadedNotes.length} resources! 📚`, "success");
    } catch (err) {
      console.error("Error generating ZIP:", err);
      onShowToast?.("Failed to generate ZIP file. Please try again.", "error");
    }
  };

  const handleSuggestNoteTags = async () => {
    if (!adminNoteTitle.trim() && !adminNoteContent.trim()) {
      onShowToast?.("Please enter a title or some content first to suggest tags.", "error");
      return;
    }
    setIsSuggestingNoteTags(true);
    try {
      const response = await fetch('/api/ai/suggest-tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: adminNoteTitle,
          description: adminNoteDescription,
          content: adminNoteContent
        })
      });
      const data = await response.json();
      if (data.success && Array.isArray(data.tags)) {
        const existingTags = adminNoteTags ? adminNoteTags.split(',').map(t => t.trim()).filter(Boolean) : [];
        const newTags = data.tags.filter((t: string) => !existingTags.includes(t));
        const merged = [...existingTags, ...newTags].join(', ');
        setAdminNoteTags(merged);
        onShowToast?.("AI suggested tags added! ✨", "success");
      } else {
        onShowToast?.(data.error || "Failed to suggest tags.", "error");
      }
    } catch (err) {
      console.error(err);
      onShowToast?.("Error contacting AI tagging service.", "error");
    } finally {
      setIsSuggestingNoteTags(false);
    }
  };

  const handleGenerateDeepDive = async () => {
    const currentChapter = course.chapters.find(c => c.id === activeChapterId);
    if (!currentChapter) return;
    setIsGeneratingDeepDive(true);
    try {
      const response = await fetch('/api/course/chapter-deep-dive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          chapterId: currentChapter.id,
          chapterTitle: currentChapter.title,
          courseTitle: course.title
        })
      });
      const data = await response.json();
      if (data.success) {
        setDeepDiveContent(data.content);
        if (data.warning) {
          onShowToast?.(data.warning, "info");
        } else {
          onShowToast?.("Advanced study guide loaded successfully!", "success");
        }
      } else {
        onShowToast?.(data.error || "Failed to generate study guide.", "error");
      }
    } catch (err) {
      console.error("Failed to generate deep dive:", err);
      onShowToast?.("An error occurred while loading the study guide.", "error");
    } finally {
      setIsGeneratingDeepDive(false);
    }
  };

  const existingReview = course.reviews?.find(r => r.studentEmail === user?.email);
  const [rating, setRating] = useState(existingReview?.rating || 0);
  const [feedback, setFeedback] = useState(existingReview?.feedback || '');
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  React.useEffect(() => {
    const rev = course.reviews?.find(r => r.studentEmail === user?.email);
    setRating(rev?.rating || 0);
    setFeedback(rev?.feedback || '');
  }, [course.id, course.reviews, user?.email]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      onShowToast?.("Please select a rating before submitting.", "error");
      return;
    }

    setSubmittingReview(true);
    try {
      const response = await fetch(`/api/courses/${course.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, feedback })
      });
      const data = await response.json();
      if (data.success) {
        onUpdateCourseReviews?.(course.id, data.avgRating, data.reviews);
        onShowToast?.("Thank you! Your course rating and feedback have been published.", "success");
      } else {
        onShowToast?.(data.error || "Failed to submit review.", "error");
      }
    } catch (err) {
      console.error("Failed to submit course review:", err);
      onShowToast?.("An error occurred while publishing your review.", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  const [privateNotes, setPrivateNotes] = useState(() => {
    try {
      const emailKey = user?.email || 'guest';
      return localStorage.getItem(`phms_notes_${emailKey}_${course.id}`) || '';
    } catch (e) {
      return '';
    }
  });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  React.useEffect(() => {
    try {
      const emailKey = user?.email || 'guest';
      const saved = localStorage.getItem(`phms_notes_${emailKey}_${course.id}`) || '';
      setPrivateNotes(saved);
      setSaveStatus('idle');
    } catch (e) {
      // ignore
    }
  }, [course.id, user?.email]);

  const handleSaveNotes = (val: string) => {
    setPrivateNotes(val);
    setSaveStatus('saving');
    try {
      const emailKey = user?.email || 'guest';
      localStorage.setItem(`phms_notes_${emailKey}_${course.id}`, val);
      setSaveStatus('saved');
    } catch (e) {
      console.error('Error saving private notes:', e);
    }
  };

  const handleClearNotes = () => {
    const confirmClear = window.confirm ? window.confirm("Are you sure you want to clear your private study notes for this course?") : true;
    if (confirmClear) {
      setPrivateNotes('');
      setSaveStatus('saving');
      try {
        const emailKey = user?.email || 'guest';
        localStorage.removeItem(`phms_notes_${emailKey}_${course.id}`);
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
      } catch (e) {
        console.error('Error clearing private notes:', e);
      }
    }
  };

  React.useEffect(() => {
    setSelectedOption(null);
    setSubmitted(false);
    setQuizFeedback(null);
    setCurrentQuestionIdx(0);
    setCorrectCount(0);
    setChapterQuizFinished(false);
  }, [activeChapterId]);

  const isEnrolled = !!progress?.enrolled;
  
  const unmetPrerequisites = (course.prerequisites || []).filter(prereqId => {
    const prog = user?.progress?.[prereqId];
    const passed = !!prog && prog.quizCompleted && (prog.quizScore || 0) >= 80;
    return !passed;
  });
  const hasUnmetPrerequisites = unmetPrerequisites.length > 0;
  
  const isPrerequisiteLocked = hasUnmetPrerequisites;
  const isPremiumLocked = course.isPremium && user.subscriptionType !== 'premium';
  const isLocked = isPremiumLocked || isPrerequisiteLocked;
  
  const completedCount = progress?.completedChapters?.length || 0;
  const totalChapters = course.chapters.length;
  const percentComplete = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const currentChapter = course.chapters.find(c => c.id === activeChapterId);

  return (
    <div className="bg-white border border-[#E6E1D6] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full" id={`course-card-${course.id}`}>
      {/* Course Image Header */}
      {!isExamMode && (
        <div className="relative h-48 overflow-hidden bg-[#F5F5F0]">
          <img 
            src={course.image} 
            alt={course.title} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 bg-[#5A5A40]/90 backdrop-blur-xs text-white text-xs font-mono px-2 py-1 rounded-md">
            {course.code}
          </div>
          {course.isPremium && (
            <div className="absolute top-3 right-3 bg-[#D4A373] text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
              <Lock className="w-3.5 h-3.5" />
              <span>PREMIUM</span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs text-[#2D2D2A] text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-2xs">
            <Clock className="w-3 h-3 text-[#5A5A40]" />
            <span>{course.duration}</span>
          </div>
          {((course.uploadedNotes?.length || 0) > 0 || (course.uploadedVideos?.length || 0) > 0) && (
            <div className="absolute bottom-3 right-3 bg-[#FDFBF7]/95 backdrop-blur-xs text-[#8B5E3C] text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-2xs border border-[#D4A373]/25 font-mono">
              <Sparkles className="w-3 h-3 text-[#D4A373] animate-pulse" />
              <span>{((course.uploadedNotes?.length || 0) + (course.uploadedVideos?.length || 0))} Study Aids</span>
            </div>
          )}
        </div>
      )}

      {/* Card Content */}
      <div className={`${isExamMode ? 'p-6 pb-2' : 'p-5'} flex-1 flex flex-col justify-between`}>
        {isExamMode ? (
          <div className="border-b border-[#E6E1D6]/60 pb-3 mb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-serif font-bold text-lg text-[#5A5A40] tracking-tight leading-snug">
                {course.title}
              </h3>
              <span className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 text-[10px] bg-[#5A5A40] text-[#F5F5F0] px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider shadow-sm border border-[#5A5A40]">
                <EyeOff className="w-3.5 h-3.5" />
                Exam Environment Active
              </span>
            </div>
            <p className="text-[10px] text-[#7C7A72] font-mono mt-1">
              Course Code: <span className="font-bold text-[#5A5A40]">{course.code}</span> • Standard certification proctoring session
            </p>
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-2 mb-3">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${
                  course.category === 'Hotel' ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6]' :
                  course.category === 'Tourism' ? 'bg-[#F5F5F0] text-[#D4A373] border-[#E6E1D6]' : 'bg-[#F5F5F0] text-[#7C7A72] border-[#E6E1D6]'
                }`}>
                  {course.category} Management
                </span>
                <div className="flex items-center gap-1 text-xs text-[#D4A373] font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                  <span>{course.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Colourful Focus Category Tags */}
              <div className="flex flex-wrap gap-1.5" id={`course-tags-${course.id}`}>
                {getCourseTags(course).map((tag, idx) => (
                  <span 
                    key={idx} 
                    className={`text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-md border ${tag.bg} ${tag.textCol} ${tag.border}`}
                  >
                    {tag.text}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="font-serif font-bold text-lg text-[#5A5A40] tracking-tight leading-snug mb-2">
              {course.title}
            </h3>
            <p className="text-xs text-[#7C7A72] line-clamp-2 mb-4 leading-relaxed">
              {course.description}
            </p>
          </div>
        )}

        {!isExamMode && (
          <div>
            {/* Progress / Locked State Indicators */}
            {isPrerequisiteLocked ? (
              <div className="bg-[#FFF5F5] border border-[#FECACA] p-3 rounded-xl flex items-start gap-2.5 mb-4 shadow-3xs animate-fade-in" id={`prereq-locked-indicator-${course.id}`}>
                <Lock className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                <div className="text-xs text-[#7F1D1D] flex-1">
                  <span className="font-bold text-[#991B1B]">Prerequisites Required:</span>
                  <div className="mt-1 font-medium">
                    You must pass the following with an 80%+ score:
                    <ul className="list-disc list-inside mt-1 font-semibold space-y-0.5">
                      {(course.prerequisites || []).map(prereqId => {
                        const match = courses.find(c => c.id === prereqId);
                        return (
                          <li key={prereqId} className="text-[#B91C1C]">
                            {match ? `${match.code} - ${match.title}` : prereqId.toUpperCase()}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            ) : isPremiumLocked ? (
              <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-3 rounded-xl flex items-center gap-2.5 mb-4">
                <Lock className="w-5 h-5 text-[#D4A373] shrink-0" />
                <div className="text-xs text-[#7C7A72]">
                  <span className="font-semibold text-[#5A5A40]">Subscription Required.</span> Level: <span className="font-mono">{course.level}</span>. Enroll to unlock this standard.
                </div>
              </div>
            ) : isEnrolled ? (
              <div className="mb-4">
                {/* Radial Progress Ring & Stats Card */}
                <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-3 rounded-xl flex items-center justify-between gap-3 shadow-3xs" id={`progress-container-${course.id}`}>
                  <div className="flex items-center gap-3">
                    {/* Radial Progress Ring */}
                    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          className="stroke-[#E6E1D6]/70 fill-none"
                          strokeWidth="3.5"
                        />
                        {/* Progress Circle with beautiful animated transitions */}
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          className="stroke-[#5A5A40] fill-none transition-all duration-700 ease-out"
                          strokeWidth="3.5"
                          strokeDasharray={2 * Math.PI * 18}
                          strokeDashoffset={2 * Math.PI * 18 - (percentComplete / 100) * (2 * Math.PI * 18)}
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Central Text */}
                      <span className="absolute text-[10px] font-bold text-[#5A5A40] font-mono">
                        {percentComplete}%
                      </span>
                    </div>
                    
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-[#2D2D2A] truncate">
                        Curriculum Progress
                      </span>
                      <span className="block text-[10px] text-[#7C7A72] font-mono mt-0.5">
                        {completedCount} of {totalChapters} chapters complete
                      </span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="shrink-0 flex flex-col items-end">
                    {percentComplete === 100 ? (
                      <span className="text-[8px] bg-emerald-50 border border-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider font-mono">
                        Ready
                      </span>
                    ) : (
                      <span className="text-[8px] bg-[#F5F5F0] border border-[#E6E1D6] text-[#7C7A72] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider font-mono">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>

                {progress?.quizCompleted && (
                  <div className="flex items-center gap-1.5 mt-2 bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6] p-2.5 rounded-xl text-xs font-medium">
                    <Award className="w-4 h-4 text-[#D4A373] shrink-0" />
                    <div>
                      Quiz Passed: <span className="font-bold">{progress.quizScore}%</span>
                      {(progress.quizScore || 0) >= 80 ? ' (Certified)' : ' (Needs 80% to pass)'}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-[#7C7A72] mb-4 bg-[#F5F5F0] p-2.5 rounded-xl border border-[#E6E1D6]">
                <BookOpen className="w-4 h-4 text-[#5A5A40] shrink-0" />
                <span>Includes {totalChapters} chapters, active quizzes, and verifiable credential.</span>
              </div>
            )}

            {/* Counter badge row for uploaded learning resources & videos */}
            {((course.uploadedNotes?.length || 0) > 0 || (course.uploadedVideos?.length || 0) > 0) ? (
              <div className="flex items-center justify-between text-[11px] text-[#8B5E3C] mb-4 bg-[#FDFBF7] p-2.5 rounded-xl border border-[#D4A373]/25 shadow-3xs" id={`materials-status-active-${course.id}`}>
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4A373] animate-pulse shrink-0" />
                  <span className="font-semibold truncate">Learning Materials Available:</span>
                </div>
                <div className="flex gap-1.5 shrink-0 font-mono text-[10px] font-bold">
                  {(course.uploadedNotes?.length || 0) > 0 && (
                    <span className="bg-[#5A5A40]/10 text-[#5A5A40] px-2 py-0.5 rounded-md flex items-center gap-0.5">
                      <FileText className="w-2.5 h-2.5" />
                      {course.uploadedNotes?.length}
                    </span>
                  )}
                  {(course.uploadedVideos?.length || 0) > 0 && (
                    <span className="bg-[#D4A373]/15 text-[#D4A373] px-2 py-0.5 rounded-md flex items-center gap-0.5">
                      <Play className="w-2.5 h-2.5 fill-current" />
                      {course.uploadedVideos?.length}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-[11px] text-[#7C7A72] mb-4 bg-[#FDFBF7]/50 p-2.5 rounded-xl border border-[#E6E1D6] border-dashed" id={`materials-status-empty-${course.id}`}>
                <div className="flex items-center gap-1.5 min-w-0">
                  <FileText className="w-3.5 h-3.5 text-[#A2A097] shrink-0" />
                  <span className="font-medium text-[#7C7A72] truncate">Learning Resources: No resources uploaded yet</span>
                </div>
                <span className="text-[9px] uppercase font-mono tracking-wider text-[#A2A097] font-bold shrink-0">Standard Syllabus</span>
              </div>
            )}

            {/* Call to Actions */}
            <div className="flex gap-2">
              {isPrerequisiteLocked ? (
                <button
                  id={`btn-prereq-locked-${course.id}`}
                  disabled
                  className="flex-1 bg-[#F5F5F0] text-[#A2A097] border border-[#E6E1D6] font-semibold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed shadow-3xs"
                >
                  <Lock className="w-4 h-4 text-[#A2A097]" />
                  Prerequisites Locked 🔒
                </button>
              ) : isPremiumLocked ? (
                <button
                  id={`btn-unlock-${course.id}`}
                  onClick={onOpenPremiumModal}
                  className="flex-1 bg-[#D4A373] hover:bg-[#C39262] text-white font-semibold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Lock className="w-4 h-4" />
                  Unlock Premium Path
                </button>
              ) : isEnrolled ? (
                <button
                  id={`btn-resume-${course.id}`}
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex-1 bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-semibold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  {isExpanded ? 'Hide Chapters' : 'Resume Learning'}
                </button>
              ) : (
                <button
                  id={`btn-enroll-${course.id}`}
                  onClick={() => onEnroll(course.id)}
                  className="flex-1 bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1"
                >
                  Enroll For Free
                </button>
              )}

              {/* Save for Later Button */}
              <button
                id={`btn-save-later-${course.id}`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave?.(course.id, !isSaved);
                }}
                className={`p-2.5 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                  isSaved 
                    ? 'bg-[#D4A373]/10 border-[#D4A373] text-[#D4A373]' 
                    : 'bg-white border-[#E6E1D6] hover:bg-[#F5F5F0] text-[#7C7A72] hover:text-[#5A5A40]'
                }`}
                title={isSaved ? 'Remove from Saved' : 'Save for Later'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#D4A373]' : ''}`} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Expanded Chapter Drawer */}
      {((isExpanded || isExamMode) && !isLocked && isEnrolled) && (
        <div className="border-t border-[#E6E1D6] bg-[#FDFBF7] p-5 transition-all animate-fade-in">
          {/* Learning Objectives & Study Notes */}
          {!isExamMode && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Objectives */}
              {course.learningObjectives && course.learningObjectives.length > 0 && (
                <div className="bg-white border border-[#E6E1D6] p-4 rounded-xl shadow-2xs">
                  <h5 className="font-bold text-xs text-[#5A5A40] uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-mono">
                    <CheckCircle className="w-3.5 h-3.5 text-[#D4A373]" />
                    Learning Objectives
                  </h5>
                  <ul className="space-y-1.5 text-xs text-[#5A5A40] leading-relaxed">
                    {course.learningObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#D4A373] mt-0.5">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Study Notes */}
              {course.notes && (
                <div className="bg-[#FFFDF9] border border-[#E6E1D6] p-4 rounded-xl shadow-2xs relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-12 h-12 bg-[#D4A373]/5 rounded-bl-full flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-[#D4A373]/30" />
                  </div>
                  <h5 className="font-bold text-xs text-[#5A5A40] uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                    Course Study Notes
                  </h5>
                  <p className="text-xs text-[#7C7A72] leading-relaxed whitespace-pre-line">
                    {course.notes}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Private Student Study Notepad */}
          {!isExamMode && (
            <div className="bg-white border border-[#E6E1D6] p-4.5 rounded-2xl shadow-3xs mb-6 relative overflow-hidden animate-fade-in" id={`student-notepad-${course.id}`}>
              {/* Header */}
              <div className="flex items-center justify-between gap-3 mb-3 border-b border-[#E6E1D6]/60 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#5A5A40]/10 text-[#5A5A40] rounded-lg">
                    <Edit3 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#5A5A40] uppercase tracking-wider font-mono flex items-center gap-1.5">
                      Private Study Notepad
                    </h5>
                    <p className="text-[10px] text-[#7C7A72]">
                      Write private learning logs, translation aids, or reference memos.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  {saveStatus === 'saving' && (
                    <span className="text-[10px] text-[#7C7A72] font-medium font-mono animate-pulse">
                      Saving...
                    </span>
                  )}
                  {saveStatus === 'saved' && (
                    <span className="text-[10px] text-emerald-600 font-bold font-mono flex items-center gap-1">
                      <Check className="w-3 h-3" /> Auto-saved
                    </span>
                  )}
                  <button
                    onClick={() => {
                      handleSaveNotes(privateNotes);
                      onShowToast?.(`Private study thoughts for "${course.title}" saved successfully!`, 'success');
                    }}
                    className="px-2.5 py-1 bg-[#5A5A40] hover:bg-[#454530] text-white text-[10px] font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1 font-mono shadow-3xs"
                    title="Save Notes"
                  >
                    <Save className="w-3 h-3" /> Save
                  </button>
                  {privateNotes.trim() && (
                    <button
                      onClick={handleClearNotes}
                      className="p-1 hover:bg-rose-50 text-rose-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Clear Notepad"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Note Textarea */}
              <div className="relative">
                <textarea
                  id={`textarea-notes-${course.id}`}
                  value={privateNotes}
                  onChange={(e) => handleSaveNotes(e.target.value)}
                  onBlur={() => {
                    if (privateNotes.trim()) {
                      onShowToast?.(`Private study thoughts for "${course.title}" updated successfully!`, 'success');
                    }
                  }}
                  placeholder="Type your personal thoughts, vocab translations, and key observations here... (Saved automatically to your device)"
                  className="w-full h-24 p-3 text-xs bg-[#FDFBF7] text-[#2D2D2A] border border-[#E6E1D6] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#5A5A40] placeholder:text-gray-400 resize-none font-sans leading-relaxed shadow-inner"
                />
              </div>

              {/* Bottom Info Bar */}
              <div className="flex justify-between items-center mt-2 text-[9px] text-[#7C7A72] font-mono">
                <span>{privateNotes.length} characters</span>
                <span>Your private notes are only saved on this browser</span>
              </div>
            </div>
          )}

          <h4 className="font-bold text-xs text-[#7C7A72] uppercase tracking-wider mb-3 font-mono">
            Course Curriculum Modules
          </h4>
          <div className="space-y-2 mb-4">
            {course.chapters.map((chapter) => {
              const isCompleted = progress?.completedChapters?.includes(chapter.id);
              const isActive = activeChapterId === chapter.id;

              return (
                <div 
                  key={chapter.id}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-[#F5F5F0] border-[#5A5A40] shadow-sm' 
                      : 'bg-white border-[#E6E1D6] hover:border-[#5A5A40]/40'
                  }`}
                  onClick={() => setActiveChapterId(chapter.id)}
                >
                  <div className="flex items-start gap-2.5 justify-between">
                    <div className="flex items-start gap-2.5">
                      <button
                        id={`btn-toggle-chap-${chapter.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onReadChapter(course.id, chapter.id, !isCompleted);
                        }}
                        className="mt-0.5"
                      >
                        <CheckCircle className={`w-5 h-5 transition-all ${
                          isCompleted ? 'text-[#5A5A40] fill-[#F5F5F0]' : 'text-gray-300'
                        }`} />
                      </button>
                      <div>
                        <p className={`text-sm font-semibold tracking-tight ${isActive ? 'text-[#5A5A40]' : 'text-[#2D2D2A]'}`}>
                          {chapter.title}
                        </p>
                        <span className="text-xs text-[#7C7A72] flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {chapter.duration}
                        </span>
                      </div>
                    </div>
                    {!isCompleted && !isActive && (
                      <span className="text-[9px] bg-[#F5F5F0] border border-[#E6E1D6] text-[#5A5A40] px-1.5 py-0.5 rounded-sm font-mono mt-0.5 uppercase font-bold">
                        Read
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Chapter Reading Pane */}
          {currentChapter ? (
            <div className="bg-white border border-[#E6E1D6] p-4 rounded-xl shadow-xs animate-fade-in mb-4">
              <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-2 mb-3">
                <span className="text-xs text-[#D4A373] font-mono uppercase tracking-wider font-bold">Active Module Reader</span>
                
                {/* Legibility & Expansion Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const idx = (['sm', 'md', 'lg', 'xl', '2xl'] as const).indexOf(fontSize);
                      if (idx > 0) setFontSize((['sm', 'md', 'lg', 'xl', '2xl'] as const)[idx - 1]);
                    }}
                    disabled={fontSize === 'sm'}
                    className="p-1 hover:bg-[#F5F5F0] text-[#5A5A40] disabled:opacity-30 rounded transition-all cursor-pointer text-xs font-mono font-bold"
                    title="Decrease Text Size"
                  >
                    A-
                  </button>
                  <span className="text-[10px] font-mono text-gray-400 capitalize">{fontSize}</span>
                  <button
                    onClick={() => {
                      const idx = (['sm', 'md', 'lg', 'xl', '2xl'] as const).indexOf(fontSize);
                      if (idx < 4) setFontSize((['sm', 'md', 'lg', 'xl', '2xl'] as const)[idx + 1]);
                    }}
                    disabled={fontSize === '2xl'}
                    className="p-1 hover:bg-[#F5F5F0] text-[#5A5A40] disabled:opacity-30 rounded transition-all cursor-pointer text-xs font-mono font-bold"
                    title="Increase Text Size"
                  >
                    A+
                  </button>
                  
                  <span className="text-[#E6E1D6] w-[1px] h-3 mx-1" />
                  
                  <button
                    onClick={() => setIsFullscreen(true)}
                    className="p-1 hover:bg-[#F5F5F0] text-[#5A5A40] rounded transition-all cursor-pointer flex items-center gap-1"
                    title="Expand to Fullscreen Immersive Reader"
                    id={`btn-expand-reader-${course.id}`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-sans font-bold hidden sm:inline">Fullscreen</span>
                  </button>
                </div>
              </div>
              
              <h5 className="font-serif font-bold text-[#5A5A40] text-base mb-2">{currentChapter.title}</h5>
              <p className={`text-[#2D2D2A] leading-relaxed whitespace-pre-line font-sans mb-4 transition-all ${
                fontSize === 'sm' ? 'text-xs' :
                fontSize === 'md' ? 'text-sm' :
                fontSize === 'lg' ? 'text-base' :
                fontSize === 'xl' ? 'text-lg' :
                'text-xl font-medium'
              }`}>
                {currentChapter.content}
              </p>

              {/* Study Guide loading indicator or loaded text */}
              {isGeneratingDeepDive && (
                <div className="p-4 border border-dashed rounded-xl animate-pulse text-center mb-4 text-xs bg-[#D4A373]/5">
                  <Sparkles className="w-4 h-4 text-[#D4A373] animate-spin inline-block mr-1.5" />
                  Formulating study guide...
                </div>
              )}

              {deepDiveContent && !isGeneratingDeepDive && (
                <div className="p-4 rounded-xl border border-[#D4A373]/20 bg-[#FDFBF7] text-xs leading-relaxed whitespace-pre-line font-sans mb-4">
                  <div className="flex items-center gap-1.5 text-[#5A5A40] font-bold mb-1.5 font-serif">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
                    AI Supplementary Deep-Dive Study Guide
                  </div>
                  <div className={`text-[#2D2D2A] whitespace-pre-line leading-relaxed ${
                    fontSize === 'sm' ? 'text-[11px]' :
                    fontSize === 'md' ? 'text-xs' :
                    fontSize === 'lg' ? 'text-sm' :
                    fontSize === 'xl' ? 'text-base' :
                    'text-lg font-medium'
                  }`}>
                    {deepDiveContent}
                  </div>
                </div>
              )}

              {/* Trigger deep dive inline */}
              {!deepDiveContent && !isGeneratingDeepDive && (
                <button
                  onClick={handleGenerateDeepDive}
                  className="w-full mb-4 py-1.5 px-3 bg-[#D4A373]/10 hover:bg-[#D4A373]/20 text-[#8B5E3C] border border-[#D4A373]/20 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Enrich Course Content with AI Study Guide
                </button>
              )}

              {currentChapter && (
                (() => {
                  const chapterQuizzes = currentChapter.quizzes || (currentChapter.quiz ? [{
                    id: `${currentChapter.id}-q1`,
                    question: currentChapter.quiz.question,
                    options: currentChapter.quiz.options,
                    correctAnswer: currentChapter.quiz.correctAnswer,
                    explanation: currentChapter.quiz.explanation
                  }] : []);

                  if (chapterQuizzes.length === 0) return null;

                  if (chapterQuizFinished) {
                    const passPercent = Math.round((correctCount / chapterQuizzes.length) * 100);
                    return (
                      <div className="mt-4 pt-4 border-t border-[#E6E1D6] mb-4">
                        <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-5 rounded-xl text-center">
                          <span className="text-[10px] text-[#D4A373] font-mono uppercase tracking-wider font-bold block mb-1">Assessment Completed</span>
                          <h6 className="text-sm font-bold text-[#5A5A40] mb-2 font-serif">
                            {currentChapter.title} Quiz Results
                          </h6>
                          <div className="inline-flex items-center justify-center p-3 bg-emerald-50 rounded-full text-emerald-600 mb-3 font-mono font-bold text-sm">
                            Score: {correctCount} / {chapterQuizzes.length} ({passPercent}%)
                          </div>
                          <p className="text-xs text-[#7C7A72] mb-4">
                            {passPercent >= 80 
                              ? "Excellent! You have fully mastered the compliance standards for this module."
                              : "Review the reading material above and retake the assessment to solidify your understanding."}
                          </p>
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => {
                                setCurrentQuestionIdx(0);
                                setSelectedOption(null);
                                setSubmitted(false);
                                setQuizFeedback(null);
                                setCorrectCount(0);
                                setChapterQuizFinished(false);
                              }}
                              className="py-1.5 px-4 bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] rounded-xl text-xs font-semibold transition-all cursor-pointer"
                            >
                              Retake Assessment
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  const activeQuestion = chapterQuizzes[currentQuestionIdx];

                  return (
                    <div className="mt-4 pt-4 border-t border-[#E6E1D6] mb-4">
                      <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-4 rounded-xl shadow-2xs">
                        <div className="flex justify-between items-center mb-2 border-b border-[#E6E1D6] pb-1">
                          <span className="text-[10px] text-[#D4A373] font-mono uppercase tracking-wider font-bold">
                            Module Assessment
                          </span>
                          <span className="text-[10px] text-[#7C7A72] font-mono uppercase font-semibold">
                            Question {currentQuestionIdx + 1} of {chapterQuizzes.length}
                          </span>
                        </div>
                        
                        <h6 className="text-xs font-semibold text-[#5A5A40] mb-3 leading-snug">
                          {activeQuestion.question}
                        </h6>
                        
                        <div className="space-y-2 mb-3">
                          {activeQuestion.options.map((option, idx) => {
                            const isSelected = selectedOption === idx;
                            const isCorrectAnswer = activeQuestion.correctAnswer === idx;
                            let optionStyle = "border-[#E6E1D6] bg-white hover:bg-[#F5F5F0]";
                            
                            if (submitted) {
                              if (isCorrectAnswer) {
                                optionStyle = "border-emerald-500 bg-emerald-50/50 text-emerald-950 font-medium";
                              } else if (isSelected) {
                                optionStyle = "border-rose-500 bg-rose-50/50 text-rose-950";
                              } else {
                                optionStyle = "border-[#E6E1D6] bg-white opacity-60";
                              }
                            } else if (isSelected) {
                              optionStyle = "border-[#5A5A40] bg-[#F5F5F0] text-[#5A5A40] font-medium";
                            }
                            
                            return (
                              <button
                                key={idx}
                                disabled={submitted}
                                onClick={() => setSelectedOption(idx)}
                                className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                              >
                                <span>{option}</span>
                                {submitted && isCorrectAnswer && (
                                  <span className="text-emerald-600 font-bold font-mono text-[10px] uppercase ml-1 shrink-0">✓ Correct</span>
                                )}
                                {submitted && isSelected && !isCorrectAnswer && (
                                  <span className="text-rose-600 font-bold font-mono text-[10px] uppercase ml-1 shrink-0">✗ Incorrect</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        
                        {!submitted ? (
                          <button
                            disabled={selectedOption === null}
                            onClick={() => {
                              if (selectedOption === null) return;
                              const isCorrect = selectedOption === activeQuestion.correctAnswer;
                              if (isCorrect) {
                                setCorrectCount(prev => prev + 1);
                              }
                              setSubmitted(true);
                              setQuizFeedback({
                                isCorrect,
                                message: isCorrect 
                                  ? `Correct! ${activeQuestion.explanation}`
                                  : `Incorrect. ${activeQuestion.explanation}`
                              });
                            }}
                            className={`w-full py-2 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              selectedOption === null
                                ? 'bg-[#F5F5F0] text-gray-400 border border-[#E6E1D6] cursor-not-allowed'
                                : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white shadow-xs'
                            }`}
                          >
                            Submit Answer
                          </button>
                        ) : (
                          <div className="space-y-3">
                            <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                              quizFeedback?.isCorrect 
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' 
                                : 'bg-rose-50 text-rose-800 border border-rose-100'
                            }`}>
                              <p className="font-semibold mb-1 font-mono text-[10px] uppercase tracking-wider">
                                {quizFeedback?.isCorrect ? 'Protocol Validated' : 'Protocol Failed'}
                              </p>
                              <p>{quizFeedback?.message}</p>
                            </div>
                            
                            <div className="flex gap-2">
                              {currentQuestionIdx < chapterQuizzes.length - 1 ? (
                                <button
                                  onClick={() => {
                                    setCurrentQuestionIdx(prev => prev + 1);
                                    setSelectedOption(null);
                                    setSubmitted(false);
                                    setQuizFeedback(null);
                                  }}
                                  className="w-full py-2 px-4 bg-[#5A5A40] hover:bg-[#4A4A33] text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
                                >
                                  Next Question
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    onReadChapter(course.id, currentChapter.id, true);
                                    setChapterQuizFinished(true);
                                  }}
                                  className="w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
                                >
                                  Finish & Complete Module
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()
              )}
              
              <div className="flex justify-between items-center">
                <button
                  id={`btn-mark-done-${currentChapter.id}`}
                  onClick={() => {
                    const isCompleted = progress?.completedChapters?.includes(currentChapter.id);
                    onReadChapter(course.id, currentChapter.id, !isCompleted);
                  }}
                  className={`text-xs font-semibold px-4 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                    progress?.completedChapters?.includes(currentChapter.id)
                      ? 'bg-[#F5F5F0] border-[#E6E1D6] text-[#5A5A40] hover:bg-[#E6E1D6]'
                      : 'bg-[#5A5A40] border-[#5A5A40] text-white hover:bg-[#4A4A33]'
                  }`}
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  {progress?.completedChapters?.includes(currentChapter.id) ? 'Completed ✓' : 'Mark Module as Read'}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#F5F5F0] border border-dashed border-[#E6E1D6] rounded-xl p-6 text-center text-[#7C7A72] text-xs mb-4">
              Select a module above to access full interactive textbooks, standards diagrams, and reading metrics.
            </div>
          )}

          {/* Start Quiz button */}
          <div className="pt-2 border-t border-[#E6E1D6]">
            <button
              id={`btn-quiz-${course.id}`}
              disabled={percentComplete < 100}
              onClick={() => onStartQuiz(course)}
              className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                percentComplete < 100
                  ? 'bg-[#F5F5F0] text-gray-400 border border-[#E6E1D6] cursor-not-allowed'
                  : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white shadow-sm'
              }`}
            >
              <Award className="w-4 h-4" />
              {progress?.quizCompleted 
                ? 'Retake Final Assessment' 
                : percentComplete < 100 
                  ? 'Complete All Chapters to Unlock Quiz' 
                  : 'Unlock Final Certification Quiz'}
            </button>
          </div>

          {/* UPLOADED LEARNING RESOURCES & TRAINING VIDEOS */}
          {!isExamMode && (
            <div className="border-t border-[#E6E1D6]/60 pt-6 mt-6">
              {/* Section Header with Counter Badges */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 bg-[#FDFBF7] p-4 rounded-2xl border border-[#D4A373]/20 shadow-3xs" id={`resources-section-header-${course.id}`}>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#5A5A40] flex items-center gap-2 mb-1">
                    <Sparkles className="w-5 h-5 text-[#D4A373] animate-pulse" />
                    <span>Learning Resources & Practical Training</span>
                  </h4>
                  <p className="text-[11px] text-[#7C7A72] mb-0">
                    Bespoke training guides, checklists, and immersive masterclass videos.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-mono font-bold px-3 py-1.5 rounded-xl border border-[#5A5A40]/20 flex items-center gap-1.5 shadow-3xs">
                    <FileText className="w-4 h-4" />
                    <span>{course.uploadedNotes?.length || 0} Notes Available</span>
                  </div>
                  <div className="bg-[#D4A373]/15 text-[#D4A373] text-xs font-mono font-bold px-3 py-1.5 rounded-xl border border-[#D4A373]/30 flex items-center gap-1.5 shadow-3xs">
                    <Play className="w-4 h-4 fill-[#D4A373]/10" />
                    <span>{course.uploadedVideos?.length || 0} Videos Available</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* LEARNING RESOURCES / NOTES SECTION */}
                <div className="bg-white border border-[#E6E1D6] rounded-2xl p-5 shadow-3xs flex flex-col justify-between" id={`course-resources-sec-${course.id}`}>
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E6E1D6]/60 pb-3 mb-4">
                      <h4 className="font-serif font-bold text-sm text-[#5A5A40] flex items-center gap-2 mb-0">
                        <FileText className="w-4 h-4 text-[#D4A373]" />
                        <span>Additional Learning Resources</span>
                      </h4>
                      <div className="flex items-center gap-2">
                        {course.uploadedNotes && course.uploadedNotes.length > 0 && (
                          <button
                            onClick={handleDownloadAllNotes}
                            id={`btn-download-all-${course.id}`}
                            className="bg-[#FDFBF7] text-[#D4A373] hover:bg-[#D4A373] hover:text-white border border-[#D4A373]/30 text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-3xs"
                            title="Download All Notes as ZIP"
                          >
                            <Download className="w-3 h-3" />
                            <span>Download All (ZIP)</span>
                          </button>
                        )}
                        <span className="bg-[#5A5A40]/10 text-[#5A5A40] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                          {course.uploadedNotes?.length || 0} Files
                        </span>
                      </div>
                    </div>

                    {/* Admin Portal for Uploading Notes */}
                    {isAdminMode && (
                      <div className="bg-[#FDFBF7] border border-[#D4A373]/20 p-4 rounded-xl mb-4 text-xs">
                        <h5 className="font-bold text-[#8B5E3C] uppercase tracking-wider text-[10px] font-mono mb-2 flex items-center gap-1">
                          <Upload className="w-3 h-3 text-[#D4A373]" />
                          Resource Upload Portal
                        </h5>
                        <div className="space-y-2.5">
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Resource Title</label>
                            <input 
                              type="text"
                              value={adminNoteTitle}
                              onChange={(e) => setAdminNoteTitle(e.target.value)}
                              placeholder="e.g. Michelin Protocol Checklist, Sustainable Guest Relations PDF"
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Brief Description (1-2 sentences)</label>
                            <input 
                              type="text"
                              value={adminNoteDescription}
                              onChange={(e) => setAdminNoteDescription(e.target.value)}
                              placeholder="e.g. A comprehensive guide detailing fine dining setup, napkin folding standards, and order of service."
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono">Custom Tags (comma separated)</label>
                              <button
                                type="button"
                                onClick={handleSuggestNoteTags}
                                disabled={isSuggestingNoteTags || (!adminNoteTitle.trim() && !adminNoteContent.trim())}
                                className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-lg transition-all flex items-center gap-1.5 ${
                                  isSuggestingNoteTags
                                    ? "bg-[#D4A373]/10 text-[#D4A373] animate-pulse cursor-not-allowed"
                                    : (!adminNoteTitle.trim() && !adminNoteContent.trim())
                                    ? "bg-[#7C7A72]/15 text-[#7C7A72]/40 cursor-not-allowed"
                                    : "bg-[#D4A373]/20 text-[#8B5E3C] hover:bg-[#D4A373]/30 cursor-pointer"
                                }`}
                              >
                                <Sparkles className="w-2.5 h-2.5 text-[#D4A373]" />
                                <span>{isSuggestingNoteTags ? "Suggesting..." : "Suggest AI Tags ✨"}</span>
                              </button>
                            </div>
                            <input 
                              type="text"
                              value={adminNoteTags}
                              onChange={(e) => setAdminNoteTags(e.target.value)}
                              placeholder="e.g. PDF, Reference, Checklist"
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Learning Resource Content (Markdown Supported)</label>
                            <textarea
                              rows={3}
                              value={adminNoteContent}
                              onChange={(e) => setAdminNoteContent(e.target.value)}
                              placeholder="Type or paste rich study logs, course guidelines, or checklists here..."
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none font-sans"
                            />
                          </div>

                          {/* DRAG AND DROP PORTAL */}
                          <div 
                            onDragEnter={(e) => { e.preventDefault(); setDragActiveNote(true); }}
                            onDragOver={(e) => { e.preventDefault(); setDragActiveNote(true); }}
                            onDragLeave={(e) => { e.preventDefault(); setDragActiveNote(false); }}
                            onDrop={(e) => {
                              e.preventDefault();
                              setDragActiveNote(false);
                              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                                const file = e.dataTransfer.files[0];
                                setAdminNoteTitle(file.name.replace(/\.[^/.]+$/, ""));
                                const reader = new FileReader();
                                reader.onload = (evt) => {
                                  if (evt.target?.result) {
                                    setAdminNoteContent(evt.target.result as string);
                                  }
                                };
                                reader.readAsText(file);
                                onShowToast?.(`File "${file.name}" loaded successfully into input fields!`, 'success');
                              }
                            }}
                            className={`border border-dashed p-3 rounded-lg text-center cursor-pointer transition-all ${
                              dragActiveNote ? 'border-[#D4A373] bg-[#D4A373]/5' : 'border-[#E6E1D6] hover:bg-gray-50'
                            }`}
                          >
                            <p className="text-[10px] text-[#7C7A72]">
                              Drag & Drop a <strong>.txt</strong> or <strong>.md</strong> learning resource file here to autofill.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              if (!adminNoteTitle.trim() || !adminNoteContent.trim()) {
                                onShowToast?.("Please provide both a title and content for the resource.", "error");
                                return;
                              }
                              const tagsArray = adminNoteTags ? adminNoteTags.split(',').map(t => t.trim()).filter(Boolean) : [];
                              onUploadNote?.(course.id, adminNoteTitle, adminNoteContent, adminNoteDescription, tagsArray);
                              setAdminNoteTitle('');
                              setAdminNoteDescription('');
                              setAdminNoteTags('');
                              setAdminNoteContent('');
                            }}
                            className="w-full py-1.5 bg-[#D4A373] hover:bg-[#C29262] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer font-mono shadow-3xs flex items-center justify-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Upload Learning Resource
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Resources List */}
                    {(!course.uploadedNotes || course.uploadedNotes.length === 0) ? (
                      <div className="text-center py-6 px-4 bg-[#FDFBF7] border border-dashed border-[#E6E1D6] rounded-xl text-[#7C7A72]">
                        <FileText className="w-6 h-6 text-[#E6E1D6] mx-auto mb-1.5" />
                        <p className="text-[11px] font-semibold text-[#5A5A40]">No additional resources uploaded yet</p>
                        <p className="text-[10px] leading-relaxed max-w-xs mx-auto">
                          As an Admin, toggle "Admin Mode" above to upload bespoke learning checklists, PDF guides, or syllabus files.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {course.uploadedNotes.map((note) => (
                          <div 
                            key={note.id}
                            className="p-3 bg-white border border-[#E6E1D6] rounded-xl hover:border-[#D4A373]/50 transition-all flex items-center justify-between gap-3 shadow-3xs"
                          >
                            <div className="min-w-0 cursor-pointer flex-1" onClick={() => setActiveNote(note)}>
                              <p className="text-xs font-semibold text-[#5A5A40] truncate hover:text-[#D4A373] transition-colors mb-0">
                                {note.title}
                              </p>
                              {note.description && (
                                <p className="text-[10px] text-[#8B5E3C] mt-0.5 mb-0 font-medium leading-relaxed italic line-clamp-2">
                                  {note.description}
                                </p>
                              )}
                              {note.tags && note.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-1 mb-0.5">
                                  {note.tags.map((tag, idx) => (
                                    <span 
                                      key={idx} 
                                      className="text-[8px] font-mono font-bold bg-[#5A5A40]/10 text-[#5A5A40] border border-[#5A5A40]/15 px-1.5 py-0.5 rounded uppercase tracking-wider"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                              <p className="text-[9px] text-[#7C7A72] font-mono mt-0.5 mb-0">
                                Uploaded: {new Date(note.timestamp).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => setActiveNote(note)}
                                className="p-1 text-[#7C7A72] hover:text-[#5A5A40] hover:bg-[#F5F5F0] rounded-lg transition-all cursor-pointer"
                                title="Read Note"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                              </button>
                              {isAdminMode && (
                                <button
                                  onClick={() => onDeleteNote?.(course.id, note.id)}
                                  className="p-1 text-red-500 hover:text-red-700 hover:bg-red-55 rounded-lg transition-all cursor-pointer"
                                  title="Delete Resource"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* VIDEO TRAINING CENTRE */}
                <div className="bg-white border border-[#E6E1D6] rounded-2xl p-5 shadow-3xs flex flex-col justify-between" id={`course-videos-sec-${course.id}`}>
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E6E1D6]/60 pb-3 mb-4">
                      <h4 className="font-serif font-bold text-sm text-[#5A5A40] flex items-center gap-2 mb-0">
                        <Play className="w-4 h-4 text-[#D4A373] fill-[#D4A373]/10" />
                        <span>Training Video Portal</span>
                      </h4>
                      <span className="bg-[#D4A373]/15 text-[#D4A373] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                        {course.uploadedVideos?.length || 0} Videos
                      </span>
                    </div>

                    {/* Admin Portal for Uploading Videos */}
                    {isAdminMode && (
                      <div className="bg-[#FDFBF7] border border-[#D4A373]/20 p-4 rounded-xl mb-4 text-xs">
                        <h5 className="font-bold text-[#8B5E3C] uppercase tracking-wider text-[10px] font-mono mb-2 flex items-center gap-1">
                          <Play className="w-3 h-3 text-[#D4A373]" />
                          Video Upload Portal
                        </h5>
                        <div className="space-y-2.5">
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Video Title</label>
                            <input 
                              type="text"
                              value={adminVideoTitle}
                              onChange={(e) => setAdminVideoTitle(e.target.value)}
                              placeholder="e.g. Masterclass: Butler Suite Check-in SOP"
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Brief Description (1-2 sentences)</label>
                            <input 
                              type="text"
                              value={adminVideoDescription}
                              onChange={(e) => setAdminVideoDescription(e.target.value)}
                              placeholder="e.g. Masterclass teaching five-star guest reception protocols and room walkthrough details."
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Custom Tags (comma separated)</label>
                            <input 
                              type="text"
                              value={adminVideoTags}
                              onChange={(e) => setAdminVideoTags(e.target.value)}
                              placeholder="e.g. Video Summary, SOP, Walkthrough"
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono mb-1">Video URL / Media Path</label>
                            <input 
                              type="text"
                              value={adminVideoUrl}
                              onChange={(e) => setAdminVideoUrl(e.target.value)}
                              placeholder="YouTube embed URL, direct MP4 URL, or 'demo' for dynamic playback"
                              className="w-full bg-white border border-[#E6E1D6] rounded-lg p-2 text-xs focus:ring-1 focus:ring-[#5A5A40] focus:outline-none"
                            />
                          </div>

                          {/* SIMULATED VIDEO FILE DRAG AND DROP */}
                          <div 
                            onDragEnter={(e) => { e.preventDefault(); setDragActiveVideo(true); }}
                            onDragOver={(e) => { e.preventDefault(); setDragActiveVideo(true); }}
                            onDragLeave={(e) => { e.preventDefault(); setDragActiveVideo(false); }}
                            onDrop={(e) => {
                              e.preventDefault();
                              setDragActiveVideo(false);
                              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                                const file = e.dataTransfer.files[0];
                                setAdminVideoTitle(file.name.replace(/\.[^/.]+$/, ""));
                                setAdminVideoUrl('demo'); // Simulated training loop video
                                onShowToast?.(`Video "${file.name}" loaded successfully as Simulated Training Video!`, 'success');
                              }
                            }}
                            className={`border border-dashed p-3 rounded-lg text-center cursor-pointer transition-all ${
                              dragActiveVideo ? 'border-[#D4A373] bg-[#D4A373]/5' : 'border-[#E6E1D6] hover:bg-gray-50'
                            }`}
                          >
                            <p className="text-[10px] text-[#7C7A72]">
                              Drag & Drop an <strong>.mp4</strong> or video file here to auto-configure simulation training.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              if (!adminVideoTitle.trim() || !adminVideoUrl.trim()) {
                                onShowToast?.("Please provide both a video title and URL.", "error");
                                return;
                              }
                              const tagsArray = adminVideoTags ? adminVideoTags.split(',').map(t => t.trim()).filter(Boolean) : [];
                              onUploadVideo?.(course.id, adminVideoTitle, adminVideoUrl, adminVideoDescription, tagsArray);
                              setAdminVideoTitle('');
                              setAdminVideoDescription('');
                              setAdminVideoTags('');
                              setAdminVideoUrl('');
                            }}
                            className="w-full py-1.5 bg-[#D4A373] hover:bg-[#C29262] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer font-mono shadow-3xs flex items-center justify-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Upload Training Video
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Videos List */}
                    {(!course.uploadedVideos || course.uploadedVideos.length === 0) ? (
                      <div className="text-center py-6 px-4 bg-[#FDFBF7] border border-dashed border-[#E6E1D6] rounded-xl text-[#7C7A72]">
                        <Play className="w-6 h-6 text-[#E6E1D6] mx-auto mb-1.5" />
                        <p className="text-[11px] font-semibold text-[#5A5A40]">No training videos uploaded yet</p>
                        <p className="text-[10px] leading-relaxed max-w-xs mx-auto">
                          Toggle "Admin Mode" above to upload luxury Masterclass video lectures, SOP walkthroughs, or training streams.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {course.uploadedVideos.map((video) => (
                          <div 
                            key={video.id}
                            className="p-3 bg-white border border-[#E6E1D6] rounded-xl hover:border-[#D4A373]/50 transition-all flex items-center justify-between gap-3 shadow-3xs"
                          >
                            <div className="min-w-0 cursor-pointer flex-1 flex items-center gap-2" onClick={() => setActiveVideo(video)}>
                              <div className="p-1.5 bg-[#D4A373]/10 text-[#D4A373] rounded-lg shrink-0">
                                <Play className="w-3 h-3 fill-current" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#5A5A40] truncate hover:text-[#D4A373] transition-colors mb-0">
                                  {video.title}
                                </p>
                                {video.description && (
                                  <p className="text-[10px] text-[#8B5E3C] mt-0.5 mb-0 font-medium leading-relaxed italic line-clamp-2">
                                    {video.description}
                                  </p>
                                )}
                                {video.tags && video.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-1 mb-0.5">
                                    {video.tags.map((tag, idx) => (
                                      <span 
                                        key={idx} 
                                        className="text-[8px] font-mono font-bold bg-[#D4A373]/10 text-[#D4A373] border border-[#D4A373]/15 px-1.5 py-0.5 rounded uppercase tracking-wider"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                                <p className="text-[9px] text-[#7C7A72] font-mono mt-0.5 mb-0">
                                  Uploaded: {new Date(video.timestamp).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => setActiveVideo(video)}
                                className="px-2 py-1 bg-[#5A5A40]/10 hover:bg-[#5A5A40] text-[#5A5A40] hover:text-white text-[9px] font-bold font-mono rounded-lg transition-all cursor-pointer shadow-3xs flex items-center gap-0.5"
                              >
                                <span>Play</span>
                              </button>
                              {isAdminMode && (
                                <button
                                  onClick={() => onDeleteVideo?.(course.id, video.id)}
                                  className="p-1 text-red-500 hover:text-red-700 hover:bg-red-55 rounded-lg transition-all cursor-pointer"
                                  title="Delete Video"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Reviews & Ratings Section */}
          {!isExamMode && (
            <div className="mt-6 pt-5 border-t border-[#E6E1D6]" id={`course-reviews-sec-${course.id}`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-[#D4A373]/10 text-[#D4A373] rounded-lg">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-bold text-xs text-[#5A5A40] uppercase tracking-wider font-mono">
                  Student Reviews & Feedback
                </h5>
                <p className="text-[10px] text-[#7C7A72]">
                  Read feedback from other professional hospitality students.
                </p>
              </div>
            </div>

            {/* List of existing reviews */}
            <div className="space-y-3 mb-5 max-h-60 overflow-y-auto pr-1">
              {course.reviews && course.reviews.length > 0 ? (
                course.reviews.map((rev) => (
                  <div key={rev.id} className="bg-white border border-[#E6E1D6] p-3.5 rounded-xl shadow-3xs text-left">
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] flex items-center justify-center text-[10px] font-bold shrink-0">
                          {rev.studentName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-[#2D2D2A] block leading-tight">
                            {rev.studentName}
                          </span>
                          <span className="text-[9px] text-[#7C7A72] font-mono leading-none">
                            {new Date(rev.timestamp).toLocaleDateString('en-US', {
                              year: 'numeric', month: 'short', day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${
                              s <= rev.rating 
                                ? 'fill-[#D4A373] text-[#D4A373]' 
                                : 'text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {rev.feedback ? (
                      <p className="text-xs text-[#5A5A40] italic bg-[#FDFBF7] p-2 rounded-lg border border-[#E6E1D6]/40 leading-relaxed">
                        "{rev.feedback}"
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400 italic">No written feedback provided.</p>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-4 bg-[#FDFBF7] border border-dashed border-[#E6E1D6] rounded-xl text-xs text-[#7C7A72]">
                  No reviews have been left for this course yet.
                </div>
              )}
            </div>

            {/* Leave a review section */}
            {progress?.quizCompleted ? (
              <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-4 rounded-xl shadow-3xs text-left">
                <h6 className="text-xs font-bold text-[#5A5A40] mb-2 font-mono uppercase">
                  {existingReview ? 'Update Your Review' : 'Leave a Course Review'}
                </h6>
                <p className="text-[10px] text-[#7C7A72] mb-3">
                  You have successfully completed this course! Your perspective helps fellow hospitality professionals choose the right compliance paths.
                </p>

                {/* Star selection */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-[#5A5A40]">Your Rating:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => {
                      const isHighlighted = hoverRating !== null ? s <= hoverRating : s <= rating;
                      return (
                        <button
                          type="button"
                          id={`star-btn-${course.id}-${s}`}
                          key={s}
                          onClick={() => setRating(s)}
                          onMouseEnter={() => setHoverRating(s)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="p-0.5 hover:scale-110 transition-transform cursor-pointer focus:outline-none"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              isHighlighted 
                                ? 'fill-[#D4A373] text-[#D4A373]' 
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Feedback comment */}
                <div className="mb-3">
                  <textarea
                    id={`feedback-text-${course.id}`}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Provide optional short text feedback regarding curriculum quality, standard relevance, or training usefulness..."
                    maxLength={300}
                    rows={2}
                    className="w-full p-2.5 text-xs bg-white text-[#2D2D2A] border border-[#E6E1D6] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#5A5A40] placeholder:text-gray-400 resize-none font-sans leading-relaxed"
                  />
                  <div className="flex justify-end text-[9px] text-[#7C7A72] font-mono mt-1">
                    {feedback.length}/300 characters
                  </div>
                </div>

                <button
                  type="button"
                  id={`submit-review-${course.id}`}
                  onClick={handleSubmitReview}
                  disabled={submittingReview || rating === 0}
                  className={`w-full py-2 px-4 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-3xs cursor-pointer ${
                    rating === 0
                      ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                      : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white'
                  }`}
                >
                  {submittingReview ? (
                    <span>Publishing...</span>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{existingReview ? 'Update Feedback' : 'Publish Review'}</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="bg-[#FDFBF7] border border-dashed border-[#E6E1D6] p-3 rounded-xl text-center text-[10px] text-[#7C7A72]">
                🔒 Leave your own rating and feedback once you have successfully passed the final certification quiz.
              </div>
            )}
          </div>
          )}
        </div>
      )}
      
      {/* Bottom edge visual progress bar */}
      {!isExamMode && (
        <div className="w-full bg-[#E6E1D6]/30 h-1.5 mt-auto overflow-hidden shrink-0" title={isEnrolled ? `Course Progress: ${percentComplete}% completed` : 'Not Enrolled'}>
          <div 
            className="bg-[#D4A373] h-full transition-all duration-700 ease-out" 
            style={{ width: `${isEnrolled ? percentComplete : 0}%` }}
          />
        </div>
      )}

      {/* Fullscreen Overlay Immersive Reader */}
      {isFullscreen && currentChapter && (
        <div className="fixed inset-0 z-[999] bg-zinc-900/60 backdrop-blur-xs flex items-center justify-center p-4 md:p-10 animate-fade-in" id="fullscreen-reader-overlay">
          <div 
            className={`w-full max-w-5xl h-[90vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl transition-all duration-300 ${
              readingTheme === 'light' ? 'bg-white text-[#2D2D2A]' :
              readingTheme === 'sepia' ? 'bg-[#FDF6E3] text-[#5C4636]' :
              readingTheme === 'cream' ? 'bg-[#FAF6EE] text-[#3D3D3D]' :
              'bg-[#1E1E1E] text-zinc-300'
            }`}
          >
            {/* Header Bar */}
            <div className={`p-4 border-b flex items-center justify-between shrink-0 ${
              readingTheme === 'dark' ? 'border-zinc-800' : 'border-[#E6E1D6]'
            }`}>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#D4A373]" />
                <div className="text-left">
                  <span className="text-[10px] font-mono uppercase tracking-wider block opacity-75">
                    PHMS Advanced Immersive Reader — {course.id.toUpperCase()}
                  </span>
                  <h4 className={`font-serif font-bold text-sm md:text-base leading-tight ${
                    readingTheme === 'dark' ? 'text-white' : 'text-[#5A5A40]'
                  }`}>
                    {course.title}
                  </h4>
                </div>
              </div>
              
              {/* Close/Minimize Button */}
              <button 
                onClick={() => setIsFullscreen(false)}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  readingTheme === 'dark' ? 'hover:bg-zinc-800 text-white' : 'hover:bg-[#F5F5F0] text-[#5A5A40]'
                }`}
                title="Minimize Reader"
                id="btn-close-fullscreen-reader"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>

            {/* Reading Tool-Bar */}
            <div className={`px-5 py-3 border-b flex flex-wrap gap-4 items-center justify-between text-xs shrink-0 ${
              readingTheme === 'dark' ? 'border-zinc-800 bg-zinc-900/40' : 'border-[#E6E1D6] bg-[#FDFBF7]'
            }`}>
              {/* Font Size Adjustments */}
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase font-bold mr-1 opacity-75">Text Size:</span>
                {(['sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`px-2 py-1 rounded-md font-mono font-bold transition-all cursor-pointer ${
                      fontSize === size 
                        ? 'bg-[#5A5A40] text-white scale-105 shadow-3xs' 
                        : readingTheme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-[#E6E1D6]/50 text-[#5A5A40]'
                    }`}
                    style={{ fontSize: size === 'sm' ? '10px' : size === 'md' ? '11px' : size === 'lg' ? '12px' : size === 'xl' ? '13px' : '14px' }}
                  >
                    {size.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Theme Selectors */}
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase font-bold opacity-75 mr-1">Contrast Theme:</span>
                {(['light', 'sepia', 'cream', 'dark'] as const).map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setReadingTheme(theme)}
                    className={`px-2.5 py-1 rounded-md font-sans text-[10px] font-bold border transition-all cursor-pointer uppercase ${
                      readingTheme === theme 
                        ? 'border-[#5A5A40] ring-1 ring-[#5A5A40]' 
                        : 'border-transparent'
                    } ${
                      theme === 'light' ? 'bg-white text-black border-gray-200' :
                      theme === 'sepia' ? 'bg-[#FDF6E3] text-[#5C4636] border-[#E6D4A8]' :
                      theme === 'cream' ? 'bg-[#FAF6EE] text-[#3D3D3D] border-[#E6E1D6]' :
                      'bg-[#2A2A2A] text-zinc-300 border-zinc-800'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>

              {/* Deep Dive Button */}
              <button
                onClick={handleGenerateDeepDive}
                disabled={isGeneratingDeepDive}
                className="px-3 py-1 bg-[#D4A373] hover:bg-[#C39262] text-white rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer text-[11px] font-sans disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isGeneratingDeepDive ? "Formulating Advanced Guide..." : deepDiveContent ? "Refresh Study Guide" : "AI Deep-Dive Study Guide"}
              </button>
            </div>

            {/* Main Double Panel (Scrollable content on left, Assessment / Quiz on right) */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
              {/* Left Side: Chapter Content & Deep Dive */}
              <div className={`flex-1 overflow-y-auto p-6 md:p-8 space-y-6 ${
                readingTheme === 'dark' ? 'bg-[#1E1E1E]' : ''
              }`}>
                {/* Main Title */}
                <div className="max-w-3xl mx-auto space-y-4 text-left">
                  <div className="flex items-center gap-2 opacity-80">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider">{currentChapter.duration} Reading Time</span>
                    <span className="h-3 w-[1px] bg-gray-400" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D4A373]">{course.id.toUpperCase()}</span>
                  </div>
                  <h2 className="font-serif font-bold text-2xl md:text-3xl tracking-tight text-[#5A5A40]">
                    {currentChapter.title}
                  </h2>
                  <hr className={readingTheme === 'dark' ? 'border-zinc-800' : 'border-[#E6E1D6]'} />
                  
                  {/* Standard Chapter Content */}
                  <p className={`leading-relaxed whitespace-pre-line font-sans ${
                    fontSize === 'sm' ? 'text-xs' :
                    fontSize === 'md' ? 'text-sm md:text-base' :
                    fontSize === 'lg' ? 'text-base md:text-lg' :
                    fontSize === 'xl' ? 'text-lg md:text-xl' :
                    'text-xl md:text-2xl font-medium'
                  }`}>
                    {currentChapter.content}
                  </p>

                  {/* AI Deep Dive Panel inside scroll view */}
                  {isGeneratingDeepDive && (
                    <div className="p-6 border border-dashed rounded-2xl animate-pulse flex flex-col items-center justify-center text-center space-y-3 bg-[#D4A373]/5">
                      <Sparkles className="w-8 h-8 text-[#D4A373] animate-spin" />
                      <div>
                        <h5 className="font-bold text-sm text-[#5A5A40]">Formulating Academic Material</h5>
                        <p className="text-xs text-gray-500 max-w-sm mt-1">
                          Analyzing standard course curriculum and querying Swiss compliant guidelines via Gemini to write your study guide...
                        </p>
                      </div>
                    </div>
                  )}

                  {deepDiveContent && !isGeneratingDeepDive && (
                    <div className={`mt-8 p-6 md:p-8 rounded-2xl border transition-all text-left ${
                      readingTheme === 'dark' 
                        ? 'bg-zinc-900/60 border-zinc-800 text-zinc-300' 
                        : 'bg-[#FDFBF7] border-[#D4A373]/30 shadow-xs'
                    }`}>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="p-2 bg-[#D4A373]/10 text-[#D4A373] rounded-xl">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-lg text-[#5A5A40]">AI Supplementary Deep-Dive Study Guide</h4>
                          <span className="text-[10px] font-mono text-[#7C7A72] block uppercase tracking-wider">SWISS ACADEMY SYSTEM PROVISION</span>
                        </div>
                      </div>
                      <div className={`leading-relaxed whitespace-pre-line font-sans ${
                        fontSize === 'sm' ? 'text-xs' :
                        fontSize === 'md' ? 'text-sm md:text-base' :
                        fontSize === 'lg' ? 'text-base md:text-lg' :
                        fontSize === 'xl' ? 'text-lg md:text-xl' :
                        'text-xl md:text-2xl font-medium'
                      }`}>
                        {deepDiveContent}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Quiz Assessment (Durable on screen side) */}
              <div className={`w-full md:w-[380px] shrink-0 overflow-y-auto p-6 border-t md:border-t-0 md:border-l flex flex-col justify-start text-left ${
                readingTheme === 'dark' ? 'border-zinc-800 bg-zinc-900/20' : 'border-[#E6E1D6] bg-[#FDFBF7]/40'
              }`}>
                <div className="space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-wider font-mono opacity-85">
                    Module Assessment
                  </h4>
                  {/* Render the quiz block in fullscreen */}
                  {(() => {
                    const chapterQuizzes = currentChapter.quizzes || (currentChapter.quiz ? [{
                      id: `${currentChapter.id}-q1`,
                      question: currentChapter.quiz.question,
                      options: currentChapter.quiz.options,
                      correctAnswer: currentChapter.quiz.correctAnswer,
                      explanation: currentChapter.quiz.explanation
                    }] : []);

                    if (chapterQuizzes.length === 0) {
                      return (
                        <div className="p-4 border border-dashed rounded-xl text-center text-xs opacity-70">
                          No assessments registered for this study chapter. Feel free to read the course guide.
                        </div>
                      );
                    }

                    if (chapterQuizFinished) {
                      const passPercent = Math.round((correctCount / chapterQuizzes.length) * 100);
                      return (
                        <div className={`p-5 rounded-xl text-center border ${
                          readingTheme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E6E1D6]'
                        }`}>
                          <span className="text-[10px] text-[#D4A373] font-mono uppercase tracking-wider font-bold block mb-1">Assessment Completed</span>
                          <h6 className="text-sm font-bold text-[#5A5A40] mb-2 font-serif">
                            {currentChapter.title}
                          </h6>
                          <div className="inline-flex items-center justify-center p-3 bg-emerald-50 rounded-full text-emerald-600 mb-3 font-mono font-bold text-sm">
                            Score: {correctCount} / {chapterQuizzes.length} ({passPercent}%)
                          </div>
                          <p className="text-xs text-[#7C7A72] mb-4">
                            {passPercent >= 80 
                              ? "Excellent! You have fully mastered the compliance standards for this module."
                              : "Review the reading material and retake the assessment to solidify your understanding."}
                          </p>
                          <button
                            onClick={() => {
                              setCurrentQuestionIdx(0);
                              setSelectedOption(null);
                              setSubmitted(false);
                              setQuizFeedback(null);
                              setCorrectCount(0);
                              setChapterQuizFinished(false);
                            }}
                            className="w-full py-2 bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] rounded-xl text-xs font-semibold transition-all cursor-pointer"
                          >
                            Retake Assessment
                          </button>
                        </div>
                      );
                    }

                    const activeQuestion = chapterQuizzes[currentQuestionIdx];

                    return (
                      <div className={`p-4 rounded-xl shadow-2xs border ${
                        readingTheme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-[#E6E1D6]'
                      }`}>
                        <div className="flex justify-between items-center mb-2 border-b border-opacity-10 pb-1">
                          <span className="text-[10px] text-[#D4A373] font-mono uppercase tracking-wider font-bold">Question {currentQuestionIdx + 1} of {chapterQuizzes.length}</span>
                        </div>
                        
                        <h6 className="text-xs font-semibold text-[#5A5A40] mb-3 leading-snug">
                          {activeQuestion.question}
                        </h6>
                        
                        <div className="space-y-2 mb-3">
                          {activeQuestion.options.map((option, idx) => {
                            const isSelected = selectedOption === idx;
                            const isCorrectAnswer = activeQuestion.correctAnswer === idx;
                            let optionStyle = readingTheme === 'dark' 
                              ? "border-zinc-800 bg-zinc-950/40 text-zinc-300 hover:bg-zinc-800" 
                              : "border-[#E6E1D6] bg-white hover:bg-[#F5F5F0]";
                            
                            if (submitted) {
                              if (isCorrectAnswer) {
                                optionStyle = "border-emerald-500 bg-emerald-50/50 text-emerald-950 font-medium";
                              } else if (isSelected) {
                                optionStyle = "border-rose-500 bg-rose-50/50 text-rose-950";
                              } else {
                                optionStyle = readingTheme === 'dark' ? "border-zinc-800 bg-zinc-950 opacity-40" : "border-[#E6E1D6] bg-white opacity-60";
                              }
                            } else if (isSelected) {
                              optionStyle = "border-[#5A5A40] bg-[#F5F5F0] text-[#5A5A40] font-medium";
                            }
                            
                            return (
                              <button
                                key={idx}
                                disabled={submitted}
                                onClick={() => setSelectedOption(idx)}
                                className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                              >
                                <span>{option}</span>
                                {submitted && isCorrectAnswer && (
                                  <span className="text-emerald-600 font-bold font-mono text-[10px] uppercase ml-1 shrink-0">✓ Correct</span>
                                )}
                                {submitted && isSelected && !isCorrectAnswer && (
                                  <span className="text-rose-600 font-bold font-mono text-[10px] uppercase ml-1 shrink-0">✗ Incorrect</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        
                        {!submitted ? (
                          <button
                            disabled={selectedOption === null}
                            onClick={() => {
                              if (selectedOption === null) return;
                              const isCorrect = selectedOption === activeQuestion.correctAnswer;
                              if (isCorrect) {
                                setCorrectCount(prev => prev + 1);
                              }
                              setSubmitted(true);
                              setQuizFeedback({
                                isCorrect,
                                message: isCorrect 
                                  ? `Correct! ${activeQuestion.explanation}`
                                  : `Incorrect. ${activeQuestion.explanation}`
                              });
                            }}
                            className={`w-full py-2 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              selectedOption === null
                                ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                                : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white shadow-xs'
                            }`}
                          >
                            Submit Answer
                          </button>
                        ) : (
                          <div className="space-y-3">
                            <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                              quizFeedback?.isCorrect 
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' 
                                : 'bg-rose-50 text-rose-800 border border-rose-100'
                            }`}>
                              <p className="font-semibold mb-1 font-mono text-[10px] uppercase tracking-wider">
                                {quizFeedback?.isCorrect ? 'Protocol Validated' : 'Protocol Failed'}
                              </p>
                              <p>{quizFeedback?.message}</p>
                            </div>
                            
                            <div className="flex gap-2">
                              {currentQuestionIdx < chapterQuizzes.length - 1 ? (
                                <button
                                  onClick={() => {
                                    setCurrentQuestionIdx(prev => prev + 1);
                                    setSelectedOption(null);
                                    setSubmitted(false);
                                    setQuizFeedback(null);
                                  }}
                                  className="w-full py-2 px-4 bg-[#5A5A40] hover:bg-[#4A4A33] text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
                                >
                                  Next Question
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setChapterQuizFinished(true);
                                    if (correctCount + (quizFeedback?.isCorrect ? 1 : 0) >= chapterQuizzes.length * 0.8) {
                                      onReadChapter(course.id, currentChapter.id, true);
                                    }
                                  }}
                                  className="w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
                                >
                                  Finish Quiz
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Immersive Learning Resource Modal */}
      {activeNote && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overflow-y-auto animate-fade-in animate-duration-200" id={`note-modal-${activeNote.id}`}>
          <div className="bg-white border border-[#E6E1D6] rounded-2xl max-w-2xl w-full shadow-lg overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-5 border-b border-[#E6E1D6] bg-[#FDFBF7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#D4A373]" />
                <h3 className="font-serif font-bold text-base text-[#5A5A40] mb-0">
                  {activeNote.title}
                </h3>
              </div>
              <button 
                onClick={() => setActiveNote(null)}
                className="text-[#7C7A72] hover:text-[#5A5A40] p-1.5 hover:bg-gray-100 rounded-lg transition-all cursor-pointer font-bold"
              >
                ✕
              </button>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto text-xs sm:text-sm text-[#5A5A40] leading-relaxed whitespace-pre-line bg-white flex-1 markdown-body">
              <div>{activeNote.content}</div>

              {/* Interactive Comments Segment */}
              <div className="mt-8 border-t border-[#E6E1D6] pt-6 space-y-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#D4A373]" />
                  <h4 className="font-serif font-bold text-sm text-[#5A5A40] mb-0">
                    Academic Discussion & Peer Insights ({resourceComments.length})
                  </h4>
                </div>
                <p className="text-[11px] text-[#7C7A72] leading-relaxed">
                  Have questions or professional insights about this study material? Share them with fellow students and instructors below.
                </p>

                {/* Comments List */}
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {loadingComments ? (
                    <div className="text-center py-4 text-xs text-[#7C7A72]">
                      <span className="inline-block animate-spin mr-2">⏳</span> Loading discussions...
                    </div>
                  ) : resourceComments.length === 0 ? (
                    <div className="text-center py-6 px-4 bg-[#FDFBF7] border border-dashed border-[#E6E1D6] rounded-xl text-[#7C7A72]">
                      <MessageSquare className="w-5 h-5 text-[#E6E1D6] mx-auto mb-1" />
                      <p className="text-[10px] font-semibold text-[#5A5A40] mb-0.5">No questions or insights shared yet</p>
                      <p className="text-[9px] max-w-xs mx-auto mb-0 leading-relaxed">
                        Be the first to start the conversation! Type your question or contribution below.
                      </p>
                    </div>
                  ) : (
                    resourceComments.map((comment) => {
                      const canDelete = isAdminMode || comment.studentEmail === user.email;
                      return (
                        <div key={comment.id} className="p-3 bg-[#FDFBF7] border border-[#E6E1D6] rounded-xl space-y-1.5 shadow-3xs relative">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-[#5A5A40]">
                                {comment.studentName}
                              </span>
                              <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                                comment.role === 'admin' 
                                  ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                                  : comment.role === 'instructor'
                                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                    : 'bg-gray-100 text-gray-700 border border-gray-200'
                              }`}>
                                {comment.role === 'admin' ? 'Instructor/Admin' : comment.role === 'instructor' ? 'Instructor' : 'Student'}
                              </span>
                            </div>
                            <span className="text-[9px] text-[#7C7A72] font-mono">
                              {new Date(comment.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs text-[#2D2D2A] leading-relaxed whitespace-pre-line mb-0">
                            {comment.text}
                          </p>
                          {canDelete && (
                            <button
                              onClick={() => handleDeleteComment(comment.id)}
                              className="absolute top-2.5 right-2.5 text-red-400 hover:text-red-600 transition-colors cursor-pointer border-0 bg-transparent"
                              title="Delete Comment"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* New Comment Input */}
                <div className="bg-white border border-[#E6E1D6] rounded-xl p-3 space-y-2">
                  <textarea
                    rows={2}
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Type your question or professional insight here..."
                    className="w-full text-xs bg-transparent resize-none border-0 focus:ring-0 focus:outline-none text-[#5A5A40] p-1 focus:border-[#D4A373]"
                  />
                  <div className="flex justify-between items-center border-t border-[#E6E1D6]/50 pt-2.5">
                    <span className="text-[10px] text-[#7C7A72] font-mono">
                      Posting as: <strong className="font-semibold text-[#5A5A40]">{user.name} ({isAdminMode ? 'Instructor' : 'Student'})</strong>
                    </span>
                    <button
                      onClick={handlePostComment}
                      disabled={submittingComment || !newCommentText.trim()}
                      className="bg-[#5A5A40] hover:bg-[#454530] disabled:opacity-40 text-white font-bold text-xs px-4 py-1.5 rounded-lg shadow-2xs transition-colors cursor-pointer"
                    >
                      {submittingComment ? 'Posting...' : 'Post Discussion'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-gray-50 border-t border-[#E6E1D6] flex justify-end">
              <button
                onClick={() => setActiveNote(null)}
                className="px-4 py-2 bg-[#5A5A40] hover:bg-[#454530] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Close Resource
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Immersive Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 animate-fade-in animate-duration-200" id={`video-modal-${activeVideo.id}`}>
          <div className="bg-[#1C1B17] border border-[#2E2C24] rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
            {/* Header */}
            <div className="p-4 bg-[#23211B] border-b border-[#2E2C24] flex items-center justify-between text-white shrink-0">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-[#D4A373] fill-current" />
                <h3 className="font-serif font-bold text-sm text-[#E6E1D6] mb-0">
                  {activeVideo.title}
                </h3>
              </div>
              <button 
                onClick={() => setActiveVideo(null)}
                className="text-[#A2A097] hover:text-white p-1.5 hover:bg-white/5 rounded-lg transition-all cursor-pointer font-bold"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Container */}
            <div className="overflow-y-auto flex-1">
              {/* Video Canvas Container */}
              <div className="p-6 bg-black flex items-center justify-center">
                {(() => {
                  const embedUrl = getYoutubeEmbedUrl(activeVideo.videoUrl);
                  if (embedUrl) {
                    return (
                      <iframe 
                        src={embedUrl}
                        className="w-full aspect-video rounded-xl shadow-2xl border border-white/5" 
                        allowFullScreen 
                        title={activeVideo.title}
                      />
                    );
                  } else {
                    return (
                      <video 
                        src={activeVideo.videoUrl === 'demo' ? "https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-and-palm-trees-40387-large.mp4" : activeVideo.videoUrl} 
                        controls 
                        autoPlay 
                        className="w-full aspect-video rounded-xl shadow-2xl bg-[#000]"
                      />
                    );
                  }
                })()}
              </div>

              {/* Interactive Comments Segment (Video Modal) */}
              <div className="p-6 border-t border-[#2E2C24] bg-[#1C1B17] space-y-4 text-white">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#D4A373]" />
                  <h4 className="font-serif font-bold text-sm text-[#E6E1D6] mb-0">
                    Academic Discussion & Peer Insights ({resourceComments.length})
                  </h4>
                </div>
                <p className="text-[11px] text-[#A2A097] leading-relaxed">
                  Have questions or professional insights about this training video? Share them with fellow students and instructors below.
                </p>

                {/* Comments List */}
                <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                  {loadingComments ? (
                    <div className="text-center py-4 text-xs text-[#A2A097]">
                      <span className="inline-block animate-spin mr-2">⏳</span> Loading discussions...
                    </div>
                  ) : resourceComments.length === 0 ? (
                    <div className="text-center py-6 px-4 bg-[#23211B] border border-dashed border-[#2E2C24] rounded-xl text-[#A2A097]">
                      <MessageSquare className="w-5 h-5 text-[#2E2C24] mx-auto mb-1" />
                      <p className="text-[10px] font-semibold text-[#E6E1D6] mb-0.5">No questions or insights shared yet</p>
                      <p className="text-[9px] max-w-xs mx-auto mb-0 leading-relaxed">
                        Be the first to start the conversation! Type your question or contribution below.
                      </p>
                    </div>
                  ) : (
                    resourceComments.map((comment) => {
                      const canDelete = isAdminMode || comment.studentEmail === user.email;
                      return (
                        <div key={comment.id} className="p-3 bg-[#23211B] border border-[#2E2C24] rounded-xl space-y-1.5 shadow-3xs relative text-left">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-xs font-bold text-[#E6E1D6]">
                                {comment.studentName}
                              </span>
                              <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                                comment.role === 'admin' 
                                  ? 'bg-amber-950 text-amber-300 border border-amber-800' 
                                  : comment.role === 'instructor'
                                    ? 'bg-blue-950 text-blue-300 border border-blue-800'
                                    : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                              }`}>
                                {comment.role === 'admin' ? 'Instructor/Admin' : comment.role === 'instructor' ? 'Instructor' : 'Student'}
                              </span>
                            </div>
                            <span className="text-[9px] text-[#A2A097] font-mono">
                              {new Date(comment.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs text-[#D5D4CD] leading-relaxed whitespace-pre-line mb-0">
                            {comment.text}
                          </p>
                          {canDelete && (
                            <button
                              onClick={() => handleDeleteComment(comment.id)}
                              className="absolute top-2.5 right-2.5 text-red-400 hover:text-red-500 transition-colors cursor-pointer border-0 bg-transparent"
                              title="Delete Comment"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* New Comment Input */}
                <div className="bg-[#23211B] border border-[#2E2C24] rounded-xl p-3 space-y-2 text-left">
                  <textarea
                    rows={2}
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Type your question or professional insight here..."
                    className="w-full text-xs bg-transparent resize-none border-0 focus:ring-0 focus:outline-none text-[#E6E1D6] placeholder-[#A2A097] p-1"
                  />
                  <div className="flex justify-between items-center border-t border-[#2E2C24] pt-2.5">
                    <span className="text-[10px] text-[#A2A097] font-mono">
                      Posting as: <strong className="font-semibold text-[#E6E1D6]">{user.name} ({isAdminMode ? 'Instructor' : 'Student'})</strong>
                    </span>
                    <button
                      onClick={handlePostComment}
                      disabled={submittingComment || !newCommentText.trim()}
                      className="bg-[#D4A373] hover:bg-[#C29262] disabled:opacity-40 text-white font-bold text-xs px-4 py-1.5 rounded-lg shadow-2xs transition-colors cursor-pointer"
                    >
                      {submittingComment ? 'Posting...' : 'Post Discussion'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Metadata Footer */}
            <div className="p-4 bg-[#23211B] border-t border-[#2E2C24] flex items-center justify-between text-xs text-[#A2A097] shrink-0">
              <span>Training Series • Official Hospitality Resource</span>
              <button
                onClick={() => setActiveVideo(null)}
                className="px-4 py-1.5 bg-[#D4A373] hover:bg-[#C29262] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer font-mono"
              >
                Close Video Player
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
