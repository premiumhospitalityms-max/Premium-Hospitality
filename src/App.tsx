import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Course, Instructor, Message, UserState, StudentProgress, PersonalizedPath } from './types';
import CourseCard from './components/CourseCard';
import QuizView from './components/QuizView';
import InstructorChat from './components/InstructorChat';
import CertificateView from './components/CertificateView';
import PersonalizedPathView from './components/PersonalizedPathView';
import PaymentModal from './components/PaymentModal';
import { ActivityDashboard } from './components/ActivityDashboard';
import { EmailNotificationSchedule } from './components/EmailNotificationSchedule';
import { FeedbackModal } from './components/FeedbackModal';
import { ScholarRankBadge } from './components/ScholarRankBadge';
import AITutor from './components/AITutor';
import StudyRoom from './components/StudyRoom';
import ToastContainer, { ToastMessage } from './components/Toast';
import Achievements from './components/Achievements';

import { 
  Award, 
  BookOpen, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  User, 
  Settings, 
  HelpCircle, 
  CreditCard,
  Layers,
  LogOut,
  Edit,
  GraduationCap,
  Sparkle,
  Lock,
  Eye,
  EyeOff,
  Camera,
  Upload,
  Users,
  Mail,
  Phone,
  MessageCircle,
  ArrowUpDown,
  Trophy,
  Share2,
  Copy,
  Check,
  Download,
  FileText,
  Bookmark,
  Sun,
  Moon,
  Loader2
} from 'lucide-react';

const PREDEFINED_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
];

export default function App() {
  // Global Data States
  const [courses, setCourses] = useState<Course[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [user, setUser] = useState<UserState | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  // Layout Route States
  const [activeTab, setActiveTab] = useState<'courses' | 'personalized' | 'messages' | 'certificates' | 'settings' | 'studyroom' | 'achievements'>('courses');
  
  const handleTabClick = (tab: 'courses' | 'personalized' | 'messages' | 'certificates' | 'settings' | 'studyroom' | 'achievements') => {
    if (user?.isGuest && tab !== 'courses' && tab !== 'settings' && tab !== 'certificates') {
      setShowAuthRequiredModal(true);
      return;
    }
    setActiveTab(tab);
  };
  const [activeQuizCourse, setActiveQuizCourse] = useState<Course | null>(null);
  const [activeQuizPath, setActiveQuizPath] = useState<PersonalizedPath | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showAuthRequiredModal, setShowAuthRequiredModal] = useState(false);
  const [courseSortOrder, setCourseSortOrder] = useState<'default' | 'newest' | 'popularity' | 'difficulty'>('default');
  const [selectedCategoryChip, setSelectedCategoryChip] = useState<string>('All');

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Profile Edit States
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [editConfirmPassword, setEditConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [editAvatar, setEditAvatar] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Notification States
  const [prefFeedback, setPrefFeedback] = useState(true);
  const [prefAnnouncements, setPrefAnnouncements] = useState(true);
  const [prefCertificate, setPrefCertificate] = useState(true);

  // Reminder Schedule States
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderDays, setReminderDays] = useState<string[]>(["Monday", "Wednesday", "Friday"]);
  const [reminderTime, setReminderTime] = useState("09:00");

  // Auth States
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);
  const [selectedSignupAvatar, setSelectedSignupAvatar] = useState(PREDEFINED_AVATARS[0]);

  // Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Dossier Export State
  const [exportingDossier, setExportingDossier] = useState(false);

  // Exam Mode State
  const [isExamMode, setIsExamMode] = useState(false);

  // Admin Mode State
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Share States
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const handleShareApp = () => {
    const shareUrl = "https://ais-pre-66sdpcplhjvwjhchbvwxof-951012424672.europe-west2.run.app";
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedShare(true);
      showToast("Academy sharing link copied successfully! 🔗", "success");
      setTimeout(() => setCopiedShare(false), 2500);
    }).catch(err => {
      console.error("Failed to copy link:", err);
      showToast("Failed to copy sharing link. Please select and copy manually.", "error");
    });
  };

  // 1. Fetch State on Mount
  useEffect(() => {
    async function initApp() {
      try {
        const response = await fetch('/api/init');
        const data = await response.json();
        setCourses(data.courses || []);
        setInstructors(data.instructors || []);
        setMessages(data.messages || []);

        // Detect verification parameter in URL
        const params = new URLSearchParams(window.location.search);
        const verifyId = params.get('verify') || params.get('certificateId');

        if (data.user) {
          setUser(data.user);
          setEditName(data.user.name);
          setEditEmail(data.user.email);
          setEditPassword(data.user.password || '');
          setEditConfirmPassword(data.user.password || '');
          setEditAvatar(data.user.avatar || '');
          if (data.user.notificationPreferences) {
            setPrefFeedback(data.user.notificationPreferences.emailInstructorFeedback);
            setPrefAnnouncements(data.user.notificationPreferences.emailNewCourses);
            setPrefCertificate(data.user.notificationPreferences.emailCertificateIssuance);
          }
          if (data.user.reminderSchedule) {
            setReminderEnabled(data.user.reminderSchedule.enabled);
            setReminderDays(data.user.reminderSchedule.days || []);
            setReminderTime(data.user.reminderSchedule.time || "09:00");
          }
          if (verifyId) {
            setActiveTab('certificates');
          }
        } else if (verifyId) {
          // Auto-login as guest verifier if accessing from QR code scan
          const guestUser: UserState = {
            name: "Guest Verifier",
            email: "guest@phms-academy.ch",
            subscriptionType: "free",
            enrolledCourses: [],
            savedCourses: [],
            progress: {},
            personalizedPath: null,
            studentId: "GUEST-VERIFIER",
            isGuest: true,
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face"
          };
          setUser(guestUser);
          setActiveTab('certificates');
          showToast("Accessing Certificate Verification Ledger... 🔍", "info");
        }
      } catch (err) {
        console.error("Initial data load failed:", err);
      } finally {
        setLoading(false);
      }
    }
    initApp();
  }, []);

  const handleUpdateCourseReviews = (courseId: string, avgRating: number, reviews: any[]) => {
    setCourses(prev => prev.map(c => c.id === courseId ? { ...c, rating: avgRating, reviews } : c));
  };

  const handleDownloadProgress = () => {
    if (!user) {
      showToast("No active student profile found to export.", "error");
      return;
    }

    setExportingDossier(true);

    setTimeout(() => {
      try {
        let doc = `============================================================\n`;
        doc += `              SWISS PHMS ACADEMY STUDY RECORD\n`;
        doc += `============================================================\n\n`;

        doc += `STUDENT DOSSIER\n`;
        doc += `---------------\n`;
        doc += `Student Name   : ${user.name || 'Anonymous Scholar'}\n`;
        doc += `Student ID     : ${user.studentId || 'N/A'}\n`;
        doc += `Email Address  : ${user.email || 'N/A'}\n`;
        doc += `Account Tier   : ${user.subscriptionType ? user.subscriptionType.toUpperCase() : 'FREE'}\n`;
        doc += `Scholar Score  : ${user.scholarScore !== undefined ? user.scholarScore : 0} XP\n`;
        doc += `Study Streak   : ${user.streakDays || 0} days\n`;
        doc += `Study Time     : ${user.studyHours || 0} total hours logged\n`;
        doc += `Generated On   : ${new Date().toLocaleString()}\n\n`;

        doc += `ACADEMIC PROGRESS OVERVIEW\n`;
        doc += `--------------------------\n`;
        
        const enrolledIds = user.enrolledCourses || [];
        const userProgress = user.progress || {};
        
        doc += `Total Enrolled Courses: ${enrolledIds.length}\n`;
        
        let completedCount = 0;
        enrolledIds.forEach(id => {
          if (userProgress[id]?.quizCompleted) {
            completedCount++;
          }
        });
        doc += `Total Completed Exams : ${completedCount}\n\n`;

        doc += `COURSE BY COURSE DETAIL\n`;
        doc += `-----------------------\n`;

        if (enrolledIds.length === 0) {
          doc += `No courses enrolled yet. Browse the curriculum and select 'Enroll Course' to begin learning.\n\n`;
        } else {
          enrolledIds.forEach((courseId, idx) => {
            const course = courses.find(c => c.id === courseId);
            if (!course) return;

            const prog = userProgress[courseId];
            const completedChaps = prog?.completedChapters || [];
            const totalChaps = course.chapters?.length || 0;
            const chapPercentage = totalChaps > 0 ? Math.round((completedChaps.length / totalChaps) * 100) : 0;
            
            doc += `${idx + 1}. [${course.code}] ${course.title}\n`;
            doc += `   Category      : ${course.category || 'Hospitality'}\n`;
            doc += `   Difficulty    : ${course.level || 'Standard'}\n`;
            doc += `   Lectures Read : ${completedChaps.length} / ${totalChaps} (${chapPercentage}%)\n`;
            
            if (prog?.quizCompleted) {
              doc += `   Exam Status   : PASSED\n`;
              doc += `   Exam Score    : ${prog.quizScore || 100}%\n`;
              doc += `   Certificate ID: ${prog.certificateId || 'PHMS-CERT-GEN'}\n`;
            } else {
              doc += `   Exam Status   : IN PROGRESS (Final certificate exam locked)\n`;
            }
            doc += `\n`;
          });
        }

        doc += `PERSONALIZED AI LEARNING PATH\n`;
        doc += `-----------------------------\n`;
        if (user.personalizedPath) {
          const path = user.personalizedPath;
          const totalMods = path.modules?.length || 0;
          const compMods = path.completedModules?.length || 0;
          doc += `Focus Industry : ${path.industryFocus || 'N/A'}\n`;
          doc += `Target Role    : ${path.targetRole || 'N/A'}\n`;
          doc += `Target Level   : ${path.skillLevel || 'N/A'}\n`;
          doc += `Custom Modules : ${compMods} / ${totalMods} modules completed\n`;
          if (path.quizCompleted) {
            doc += `Path Final Exam: PASSED (${path.quizScore || 100}%)\n`;
          } else {
            doc += `Path Final Exam: INCOMPLETE\n`;
          }
        } else {
          doc += `No personalized AI learning path generated yet. Navigate to the AI Path Generator to build your custom curriculum.\n`;
        }
        doc += `\n`;

        doc += `RECENT ACTIVITY LOG\n`;
        doc += `-------------------\n`;
        const activities = user.recentActivities || [];
        if (activities.length === 0) {
          doc += `No learning activities logged yet.\n`;
        } else {
          activities.forEach(act => {
            doc += `[${new Date(act.timestamp).toLocaleDateString()}] ${act.action}\n`;
          });
        }
        doc += `\n`;

        doc += `============================================================\n`;
        doc += `         End of Swiss PHMS Academy Academic Dossier\n`;
        doc += `============================================================\n`;

        // Trigger download
        const blob = new Blob([doc], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const safeName = (user.name || 'Student').replace(/[^a-z0-9]/gi, '_').toLowerCase();
        link.href = url;
        link.download = `${safeName}_phms_progress_summary.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        showToast("Progress summary exported successfully! 📂", "success");
      } catch (err) {
        console.error("Failed to generate dossier:", err);
        showToast("Failed to generate progress dossier.", "error");
      } finally {
        setExportingDossier(false);
      }
    }, 1500);
  };

  const handleGenerateCareerRoadmap = () => {
    if (!user) {
      showToast("No active student profile found to analyze.", "error");
      return;
    }

    const enrolledIds = user.enrolledCourses || [];
    const userProgress = user.progress || {};
    const completedCoursesList: string[] = [];

    enrolledIds.forEach(id => {
      if (userProgress[id]?.quizCompleted) {
        const course = courses.find(c => c.id === id);
        if (course) {
          completedCoursesList.push(`${course.title} (${course.code})`);
        }
      }
    });

    let prompt = "";
    if (completedCoursesList.length === 0) {
      prompt = `Hello Professor! I haven't completed any final course certification exams yet, but I want to plan ahead. Based on my profile at PHMS Academy, can you suggest a career-specific hospitality study roadmap and professional progression next steps to inspire my learning journey?`;
    } else {
      prompt = `Hello Professor! Based on my completed courses: ${completedCoursesList.join(', ')}, please generate a personalized, career-specific hospitality study roadmap and professional next steps for me to elevate my career in elite standard management.`;
    }

    // Dispatch custom event to trigger AI Tutor
    const event = new CustomEvent('phms-trigger-ai-tutor', {
      detail: { prompt }
    });
    window.dispatchEvent(event);
    showToast("Opening AI Tutor and generating your career study roadmap... 🎓", "success");
  };

  // Toggle Save Course for Later
  const handleToggleSaveCourse = async (courseId: string, saved: boolean) => {
    if (user?.isGuest) {
      setShowAuthRequiredModal(true);
      return;
    }
    try {
      const response = await fetch('/api/user/save-course', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, saved })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        const course = courses.find(c => c.id === courseId);
        const title = course ? course.title : "Course";
        if (saved) {
          showToast(`Saved "${title}" for later!`, 'success');
        } else {
          showToast(`Removed "${title}" from saved courses.`, 'info');
        }
      }
    } catch (err) {
      console.error("Failed to toggle save course:", err);
      showToast("Failed to save course. Please try again.", "error");
    }
  };

  // Upload and Delete Resource Handlers for Admins
  const handleUploadNote = async (courseId: string, title: string, content: string, description?: string, tags?: string[]) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, description, tags })
      });
      const data = await response.json();
      if (data.success) {
        setCourses(prev => prev.map(c => {
          if (c.id === courseId) {
            return {
              ...c,
              uploadedNotes: [...(c.uploadedNotes || []), data.note]
            };
          }
          return c;
        }));
        showToast("Learning resources uploaded successfully! 📝", "success");
      } else {
        showToast(data.error || "Failed to upload resources", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error uploading learning resources", "error");
    }
  };

  const handleDeleteNote = async (courseId: string, noteId: string) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/notes/${noteId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        setCourses(prev => prev.map(c => {
          if (c.id === courseId) {
            return {
              ...c,
              uploadedNotes: (c.uploadedNotes || []).filter(n => n.id !== noteId)
            };
          }
          return c;
        }));
        showToast("Learning resources deleted successfully.", "info");
      }
    } catch (err) {
      console.error(err);
      showToast("Error deleting learning resources", "error");
    }
  };

  const handleUploadVideo = async (courseId: string, title: string, videoUrl: string, description?: string, tags?: string[]) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/videos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, videoUrl, description, tags })
      });
      const data = await response.json();
      if (data.success) {
        setCourses(prev => prev.map(c => {
          if (c.id === courseId) {
            return {
              ...c,
              uploadedVideos: [...(c.uploadedVideos || []), data.video]
            };
          }
          return c;
        }));
        showToast("Training video uploaded successfully! 🎥", "success");
      } else {
        showToast(data.error || "Failed to upload training video", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error uploading training video", "error");
    }
  };

  const handleDeleteVideo = async (courseId: string, videoId: string) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/videos/${videoId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      if (data.success) {
        setCourses(prev => prev.map(c => {
          if (c.id === courseId) {
            return {
              ...c,
              uploadedVideos: (c.uploadedVideos || []).filter(v => v.id !== videoId)
            };
          }
          return c;
        }));
        showToast("Training video deleted successfully.", "info");
      }
    } catch (err) {
      console.error(err);
      showToast("Error deleting training video", "error");
    }
  };

  // 2. Enroll in Course
  const handleEnroll = async (courseId: string) => {
    if (user?.isGuest) {
      setShowAuthRequiredModal(true);
      return;
    }
    try {
      const response = await fetch('/api/user/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId })
      });
      const data = await response.json();
      if (data.success) {
        const isFirstEnroll = !user || user.enrolledCourses.length === 0;
        setUser(data.user);
        const enrolledCourse = courses.find(c => c.id === courseId);
        const title = enrolledCourse ? enrolledCourse.title : "Course";
        showToast(`Successfully enrolled in "${title}"! Let's start learning!`, 'success');
        if (isFirstEnroll) {
          setTimeout(() => {
            showToast("Achievement Unlocked! 'Swiss Initiate' badge earned! 📖", "success");
          }, 1500);
        }
      } else {
        showToast(data.error || "Failed to enroll. Prerequisites are not met.", "error");
      }
    } catch (err) {
      console.error("Enrollment failed:", err);
      showToast("Failed to enroll in course. Please try again.", "error");
    }
  };

  // 3. Complete Chapter reading
  const handleReadChapter = async (courseId: string, chapterId: string, complete: boolean) => {
    try {
      const response = await fetch('/api/progress/chapter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, chapterId, complete })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
      }
    } catch (err) {
      console.error("Marking chapter complete failed:", err);
    }
  };

  // 4. Submit Standard Quiz Score
  const handleCompleteStandardQuiz = async (score: number) => {
    if (!activeQuizCourse) return;
    try {
      const response = await fetch('/api/progress/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: activeQuizCourse.id, score })
      });
      const data = await response.json();
      if (data.success) {
        const prevCompleted = Object.values(user?.progress || {}).filter((p: any) => p.quizCompleted).length;
        setUser(data.user);
        
        // Show success / passing toast
        if (score >= 80) {
          showToast(`Passed the final exam with ${score}%!`, 'success');
          // Switch to certificate tab on perfect pass
          setActiveTab('certificates');
          
          if (prevCompleted === 0) {
            setTimeout(() => {
              showToast("Achievement Unlocked! 'First Course Completed' badge earned! 🎓", "success");
            }, 1500);
          }
        } else {
          showToast(`Exam finished. Score: ${score}%. A passing grade of 80% is required for Swiss certification.`, 'info');
        }

        if (score === 100) {
          setTimeout(() => {
            showToast("Achievement Unlocked! 'Perfect Quiz Score' badge earned! 🏆", "success");
          }, 3000);
        }
      }
    } catch (err) {
      console.error("Saving standard quiz failed:", err);
    } finally {
      setActiveQuizCourse(null);
    }
  };

  // 5. Issue Course Certificate
  const handleGenerateCertificate = async (courseId: string, customDetails?: {
    customStudentName: string;
    customStudentId: string;
    customDate: string;
    customSpecialization: string;
  }) => {
    try {
      const response = await fetch('/api/progress/certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, ...customDetails })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
      }
    } catch (err) {
      console.error("Certificate generation failed:", err);
    }
  };

  // Email Course Certificate
  const handleEmailCertificate = async (courseId: string): Promise<boolean> => {
    try {
      const response = await fetch('/api/progress/certificate/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        return true;
      }
    } catch (err) {
      console.error("Email certificate failed:", err);
    }
    return false;
  };

  // 6. Messaging send
  const handleSendMessage = async (instructorId: string, text: string) => {
    // Optimistic student message insertion
    const tempStudentMsg: Message = {
      id: `temp-${Date.now()}`,
      sender: 'student',
      instructorId,
      text,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempStudentMsg]);

    try {
      const response = await fetch('/api/messages/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instructorId, text })
      });
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Message send failed:", err);
    }
  };

  // 7. AI personalized path generation
  const handleGenerateAIPath = async (diagnosticData: {
    industryFocus: string;
    skillLevel: string;
    targetRole: string;
    learningGoals: string[];
  }) => {
    try {
      const response = await fetch('/api/personalized-path/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(diagnosticData)
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
      }
    } catch (err) {
      console.error("Personalized study path generation failed:", err);
    }
  };

  // 8. Track module completed on Personalized Path
  const handleReadAIModule = async (moduleId: string, complete: boolean) => {
    try {
      const response = await fetch('/api/personalized-path/module', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ moduleId, complete })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
      }
    } catch (err) {
      console.error("Completing AI module failed:", err);
    }
  };

  // 9. Submit Personalized Path Quiz Score
  const handleCompletePathQuiz = async (score: number) => {
    try {
      const response = await fetch('/api/personalized-path/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
      }
    } catch (err) {
      console.error("Completing path quiz failed:", err);
    } finally {
      setActiveQuizPath(null);
    }
  };

  // 10. Update Profile details
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editPassword !== editConfirmPassword) {
      showToast("Passwords do not match. Please verify your credentials.", "error");
      return;
    }
    setSavingProfile(true);
    try {
      const response = await fetch('/api/user/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editName,
          email: editEmail,
          password: editPassword,
          avatar: editAvatar,
          notificationPreferences: {
            emailInstructorFeedback: prefFeedback,
            emailNewCourses: prefAnnouncements,
            emailCertificateIssuance: prefCertificate
          },
          reminderSchedule: {
            enabled: reminderEnabled,
            days: reminderDays,
            time: reminderTime
          }
        })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        showToast("Profile details and learning preferences updated successfully!", "success");
      }
    } catch (err) {
      console.error("Profile updates failed:", err);
      showToast("Failed to update profile. Please try again.", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  // 11. Handle Authentication Submit
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setSubmittingAuth(true);

    const url = authMode === 'login' ? '/api/auth/login' : '/api/auth/signup';
    const payload = authMode === 'login' 
      ? { email: authEmail, password: authPassword }
      : { name: authName, email: authEmail, password: authPassword, avatar: selectedSignupAvatar };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setUser(data.user);
        setMessages(data.messages || []);
        // Initialize edit states
        setEditName(data.user.name);
        setEditEmail(data.user.email);
        setEditPassword(data.user.password || '');
        setEditConfirmPassword(data.user.password || '');
        setEditAvatar(data.user.avatar || '');
        if (data.user.notificationPreferences) {
          setPrefFeedback(data.user.notificationPreferences.emailInstructorFeedback);
          setPrefAnnouncements(data.user.notificationPreferences.emailNewCourses);
          setPrefCertificate(data.user.notificationPreferences.emailCertificateIssuance);
        }
        if (data.user.reminderSchedule) {
          setReminderEnabled(data.user.reminderSchedule.enabled);
          setReminderDays(data.user.reminderSchedule.days || []);
          setReminderTime(data.user.reminderSchedule.time || "09:00");
        }
        // Switch tab to standard curriculum
        setActiveTab('courses');
      } else {
        setAuthError(data.error || 'Authentication failed. Please verify your credentials.');
      }
    } catch (err) {
      console.error("Authentication error:", err);
      setAuthError('Network communication failure. Please try again.');
    } finally {
      setSubmittingAuth(false);
    }
  };

  // 12. Handle Sign Out
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setMessages([]);
      // Clear input fields
      setAuthEmail('');
      setAuthPassword('');
      setAuthName('');
      setAuthError('');
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // 12b. Handle Guest Mode Access
  const handleGuestAccess = () => {
    const guestUser: UserState = {
      name: "Guest Scholar",
      email: "guest@phms-academy.ch",
      subscriptionType: "free",
      enrolledCourses: [],
      savedCourses: [],
      progress: {},
      personalizedPath: null,
      studentId: "GUEST-SCHOLAR",
      isGuest: true,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face"
    };
    setUser(guestUser);
    setMessages([]);
    setEditName(guestUser.name);
    setEditEmail(guestUser.email);
    setEditPassword('');
    setEditConfirmPassword('');
    setEditAvatar(guestUser.avatar || '');
    setActiveTab('courses');
    showToast("Welcome! You are browsing standard curriculum as a guest. ✨", "info");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6 text-center">
        <div className="w-10 h-10 border-4 border-[#5A5A40] border-t-transparent rounded-full animate-spin mb-4" />
        <h3 className="text-slate-800 font-sans font-semibold text-sm">PHMS-Class AI</h3>
        <p className="text-xs text-gray-400 mt-1">Booting luxury hotel & hospitality learning systems...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col md:flex-row justify-stretch items-stretch" id="auth-portal">
        {/* Left branding banner on desktop */}
        <div className="hidden md:flex md:w-5/12 bg-[#5A5A40] text-white p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80')" }} />
          <div className="relative z-10 flex items-center gap-2">
            <div className="p-2.5 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-xs">
              <GraduationCap className="w-6 h-6 text-[#D4A373]" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg block tracking-wide">PHMS Academy</span>
              <span className="text-[9px] font-mono tracking-widest text-[#D4A373] uppercase font-bold">Premium Hospitality Studies</span>
            </div>
          </div>

          <div className="relative z-10 space-y-6">
            <span className="text-xs font-mono text-[#D4A373] uppercase tracking-widest block font-bold">
              EST. 2026 • GENEVA, SWITZERLAND
            </span>
            <h2 className="font-serif font-bold text-4xl lg:text-5xl leading-tight text-[#FDFBF7]">
              The Art of Service is a Lifelong Pursuit.
            </h2>
            <div className="w-16 h-0.5 bg-[#D4A373]" />
            <p className="text-xs text-[#E6E1D6]/80 leading-relaxed font-medium">
              Join thousands of tourism and hotel experts mastering standard concierge chemistry, Michelin culinary pairing, and sustainable service recovery simulations with our specialized AI coaches.
            </p>
          </div>

          <div className="relative z-10 text-[10px] font-mono text-[#E6E1D6]/60">
            © 2026 PHMS-Class AI Academy • Secure Credentials Ledger
          </div>
        </div>

        {/* Right Auth form */}
        <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 relative bg-white">
          <button
            type="button"
            id="btn-auth-theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6] transition-all hover:scale-105 shadow-3xs cursor-pointer z-20"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Night Mode"}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <div className="w-full max-w-md space-y-8">
            <div className="text-center md:text-left">
              {/* Mobile Branding */}
              <div className="flex md:hidden items-center justify-center gap-2 mb-6">
                <div className="p-1.5 bg-[#5A5A40] text-white rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="font-serif font-bold text-base text-[#5A5A40]">PHMS Academy</span>
              </div>

              <h2 className="font-serif font-bold text-2xl md:text-3xl text-[#5A5A40]">
                {authMode === 'login' ? 'Scholar Portal Log In' : 'Enroll as a Scholar'}
              </h2>
              <p className="text-xs text-[#7C7A72] mt-1.5 leading-relaxed">
                {authMode === 'login' 
                  ? 'Access your personalized learning tracks, direct coach chats, and active diplomas.' 
                  : 'Register your legal profile to begin and unlock verifiable PDF diplomas.'}
              </p>
            </div>

            {/* Switch tabs */}
            <div className="flex bg-[#F5F5F0] border border-[#E6E1D6] p-1.5 rounded-xl">
              <button
                type="button"
                id="btn-auth-mode-login"
                onClick={() => { setAuthMode('login'); setAuthError(''); }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  authMode === 'login' 
                    ? 'bg-white text-[#5A5A40] shadow-xs font-bold' 
                    : 'text-[#7C7A72] hover:text-[#5A5A40]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                id="btn-auth-mode-signup"
                onClick={() => { setAuthMode('signup'); setAuthError(''); }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  authMode === 'signup' 
                    ? 'bg-white text-[#5A5A40] shadow-xs font-bold' 
                    : 'text-[#7C7A72] hover:text-[#5A5A40]'
                }`}
              >
                Create Account
              </button>
            </div>

            {authError && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 font-medium leading-relaxed flex items-center gap-2.5">
                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-rose-600" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                      Full Legal Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      required
                      className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                      placeholder="e.g. Alex Mercer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-2">
                      Choose Your Scholar Profile Avatar
                    </label>
                    <div className="grid grid-cols-6 gap-2" id="signup-avatar-grid">
                      {PREDEFINED_AVATARS.map((avatarUrl, idx) => {
                        const isSelected = selectedSignupAvatar === avatarUrl;
                        return (
                          <button
                            key={avatarUrl}
                            type="button"
                            onClick={() => setSelectedSignupAvatar(avatarUrl)}
                            className={`relative rounded-full aspect-square overflow-hidden border-2 transition-all p-0.5 cursor-pointer ${
                              isSelected 
                                ? 'border-[#D4A373] scale-105 shadow-md' 
                                : 'border-[#E6E1D6] hover:border-[#5A5A40]/50'
                            }`}
                          >
                            <img 
                              src={avatarUrl} 
                              alt={`Predefined Avatar ${idx + 1}`} 
                              className="w-full h-full rounded-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            {isSelected && (
                              <span className="absolute inset-0 bg-[#5A5A40]/40 flex items-center justify-center rounded-full">
                                <Check className="w-4 h-4 text-white stroke-[3px]" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                  Official Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                  className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                  placeholder="e.g. alex@phms.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                  Credential Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  required
                  className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                id="btn-auth-submit"
                disabled={submittingAuth}
                className="w-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-semibold text-xs md:text-sm py-3 px-6 rounded-xl transition-all shadow-sm cursor-pointer disabled:opacity-50 mt-2"
              >
                {submittingAuth 
                  ? 'Connecting to Academy Server...' 
                  : authMode === 'login' 
                    ? 'Verify & Sign In' 
                    : 'Enroll & Initialize Ledger'}
              </button>
            </form>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-[#E6E1D6]"></div>
              <span className="flex-shrink mx-3 text-[10px] font-mono font-bold text-[#7C7A72] uppercase tracking-wider">or</span>
              <div className="flex-grow border-t border-[#E6E1D6]"></div>
            </div>

            <button
              type="button"
              id="btn-auth-guest"
              onClick={handleGuestAccess}
              className="w-full bg-[#FDFBF7] hover:bg-[#F5F5F0] text-[#5A5A40] border border-[#5A5A40]/30 font-semibold text-xs md:text-sm py-2.5 px-6 rounded-xl transition-all shadow-3xs cursor-pointer flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4 text-[#D4A373]" />
              <span>Browse Curriculum as Guest</span>
            </button>

            <div className="text-center">
              <button
                type="button"
                id="btn-auth-footer-toggle"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'signup' : 'login');
                  setAuthError('');
                }}
                className="text-xs text-[#5A5A40] hover:text-[#D4A373] font-semibold transition-all cursor-pointer underline decoration-dotted underline-offset-4"
              >
                {authMode === 'login' 
                  ? "Don't have an account? Sign up as a new scholar" 
                  : "Already registered? Sign in to your portal"}
              </button>
            </div>

            <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-4 rounded-xl space-y-1 text-xs text-[#7C7A72]">
              <span className="font-bold text-[#5A5A40] block mb-0.5">Quick Demo Credentials:</span>
              <p>Email: <span className="font-mono text-[#5A5A40] font-semibold">premiumhospitality.ms@gmail.com</span></p>
              <p>Password: <span className="font-mono text-[#5A5A40] font-semibold">luxury123</span></p>
              <p className="text-[10px] italic mt-1 text-[#7C7A72]">Provides pre-filled high-quality progress and editable credentials instantly.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Calculate high level metrics
  const enrolledCount = user?.enrolledCourses?.length || 0;
  const certificateCount = Object.values(user?.progress || {}).filter((p: any) => p.certificateGenerated).length;

  // Sorted courses helper
  const sortedCourses = [...courses].sort((a, b) => {
    if (courseSortOrder === 'newest') {
      const idxA = courses.findIndex(c => c.id === a.id);
      const idxB = courses.findIndex(c => c.id === b.id);
      return idxB - idxA;
    }
    if (courseSortOrder === 'popularity') {
      return b.rating - a.rating;
    }
    if (courseSortOrder === 'difficulty') {
      const levelMap: Record<string, number> = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
      return (levelMap[a.level] || 0) - (levelMap[b.level] || 0);
    }
    return 0;
  });

  // Filter courses by category/tags/etc. based on selected category chip
  const displayCourses = sortedCourses.filter(course => {
    // In Exam Mode, only show enrolled courses (which can have active chapters / final quiz)
    if (isExamMode) {
      const progress = user?.progress[course.id];
      if (!progress?.enrolled) return false;
    }

    if (selectedCategoryChip === 'All') return true;
    
    const target = selectedCategoryChip.toLowerCase();
    
    // Exact category match
    if (course.category.toLowerCase() === target) return true;
    
    // Check if the title or description includes the target
    if (course.title.toLowerCase().includes(target)) return true;
    if (course.description.toLowerCase().includes(target)) return true;
    
    // Handle specific smart matching
    if (target === 'culinary' && (
      course.title.toLowerCase().includes('culinary') || 
      course.title.toLowerCase().includes('f&b') || 
      course.title.toLowerCase().includes('chef') ||
      course.description.toLowerCase().includes('dining') || 
      course.description.toLowerCase().includes('wine') || 
      course.description.toLowerCase().includes('beverage') ||
      course.description.toLowerCase().includes('culinary')
    )) return true;
    
    if (target === 'management' && (
      course.title.toLowerCase().includes('management') || 
      course.title.toLowerCase().includes('operations') || 
      course.description.toLowerCase().includes('manage') || 
      course.description.toLowerCase().includes('operation') ||
      course.category.toLowerCase().includes('management')
    )) return true;
    
    if (target === 'concierge' && (
      course.title.toLowerCase().includes('concierge') || 
      course.title.toLowerCase().includes('front') || 
      course.title.toLowerCase().includes('guest') ||
      course.description.toLowerCase().includes('guest') || 
      course.description.toLowerCase().includes('service') ||
      course.description.toLowerCase().includes('concierge')
    )) return true;

    return false;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D2D2A] flex flex-col font-sans" id="applet-viewport">
      {/* Upper Top Navbar */}
      <header className="bg-white text-[#2D2D2A] border-b border-[#E6E1D6] sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#5A5A40] text-white rounded-xl flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg md:text-xl tracking-tight flex items-center gap-1 leading-none text-[#5A5A40]">
                PHMS-Class AI
              </h1>
              <span className="text-[9px] font-mono tracking-widest text-[#D4A373] font-bold block mt-0.5 uppercase">
                Premium Hospitality School
              </span>
            </div>
          </div>

          {/* Quick User Badge Header */}
          {user && (
            <div className="flex items-center gap-3">
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-8 h-8 rounded-full border border-[#E6E1D6] object-cover shadow-2xs"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#F5F5F0] border border-[#E6E1D6] flex items-center justify-center text-xs font-bold text-[#5A5A40]">
                  {user.name.charAt(0)}
                </div>
              )}
              <div className="hidden md:block text-right">
                <span className="text-xs text-[#2D2D2A] font-bold block">{user.name}</span>
                <span className="text-[10px] text-[#7C7A72] font-mono">ID: {user.studentId}</span>
              </div>
              
              <ScholarRankBadge user={user} />
              
              <button 
                id="btn-header-theme"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 bg-[#F5F5F0] hover:bg-[#E6E1D6]/70 text-[#5A5A40] border border-[#E6E1D6] cursor-pointer transition-all"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Night Mode"}
              >
                {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isDarkMode ? 'Day Mode' : 'Night Mode'}</span>
              </button>

              <button 
                id="btn-header-share"
                onClick={() => setShowShareModal(true)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 bg-[#F5F5F0] hover:bg-[#E6E1D6]/70 text-[#5A5A40] border border-[#E6E1D6] cursor-pointer transition-all"
                title="Share Academy Portal"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Share Portal</span>
              </button>

              <button 
                id="btn-nav-subscription"
                onClick={() => user.subscriptionType === 'free' ? setShowPaymentModal(true) : null}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${
                  user.subscriptionType === 'premium'
                    ? 'bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6]'
                    : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white shadow-sm cursor-pointer'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                <span>{user.subscriptionType === 'premium' ? 'PREMIUM ACCESS' : 'GO PREMIUM'}</span>
              </button>
            </div>
          )}

        </div>
      </header>

      {/* Main Layout Container */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-6 py-6 flex-1 flex flex-col md:flex-row gap-6">
        
        {/* Navigation Sidebar Drawer */}
        <aside className="w-full md:w-64 shrink-0">
          <nav className="bg-white border border-[#E6E1D6] p-3.5 rounded-2xl shadow-xs space-y-1 sticky top-22">
            
            <span className="text-[9px] font-mono text-[#7C7A72] uppercase tracking-widest px-3.5 font-bold block mb-2">
              Learning Tracks
            </span>

            <button
              id="tab-courses"
              onClick={() => { handleTabClick('courses'); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'courses'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <BookOpen className="w-4.5 h-4.5" />
              <span>Standard Curriculum</span>
            </button>

            <button
              id="tab-personalized"
              onClick={() => { handleTabClick('personalized'); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'personalized'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-4.5 h-4.5" />
                <span>AI Personalized Path</span>
              </div>
              <span className="bg-[#D4A373] text-white text-[9px] px-1.5 py-0.2 rounded-full font-bold">
                NEW
              </span>
            </button>

            <button
              id="tab-messages"
              onClick={() => { handleTabClick('messages'); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'messages'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Direct Coaching Chat</span>
            </button>

            <button
              id="tab-studyroom"
              onClick={() => { handleTabClick('studyroom'); }}
              className={`w-full flex justify-between items-center px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'studyroom'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4.5 h-4.5" />
                <span>Virtual Study Room</span>
              </div>
              <span className="bg-[#5A5A40] text-[#FAF9F5] text-[7px] tracking-wider font-mono px-1.5 py-0.5 rounded font-black uppercase">
                LIVE
              </span>
            </button>

            <div className="w-full bg-[#E6E1D6] h-px my-4" />

            <span className="text-[9px] font-mono text-[#7C7A72] uppercase tracking-widest px-3.5 font-bold block mb-2">
              Credentials
            </span>

            <button
              id="tab-certificates"
              onClick={() => { handleTabClick('certificates'); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'certificates'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <Award className="w-4.5 h-4.5" />
              <span>Diplomas & Awards</span>
            </button>

            <button
              id="tab-achievements"
              onClick={() => { handleTabClick('achievements'); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'achievements'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <Trophy className="w-4.5 h-4.5" />
              <span>Academy Achievements</span>
            </button>

            <button
              id="tab-settings"
              onClick={() => { handleTabClick('settings'); }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer border ${
                activeTab === 'settings'
                  ? 'bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs font-bold'
                  : 'text-[#7C7A72] border-transparent hover:bg-[#F5F5F0]/60 hover:text-[#5A5A40]'
              }`}
            >
              <Settings className="w-4.5 h-4.5" />
              <span>Academy Settings</span>
            </button>

            <div className="w-full bg-[#E6E1D6] h-px my-4" />

            <button
              id="btn-nav-logout"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-semibold rounded-xl text-rose-600 border border-transparent hover:bg-rose-50 hover:text-rose-700 transition-all text-left cursor-pointer"
            >
              <LogOut className="w-4.5 h-4.5" />
              <span>Sign Out Session</span>
            </button>

            {/* Share Academy Call-to-Action Card */}
            <div className="bg-gradient-to-br from-[#FCF9F2] to-[#FDF4E5] border border-[#D4A373]/30 rounded-2xl p-4 mt-4 space-y-3" id="sidebar-share-card">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-[#D4A373]/10 text-[#D4A373] rounded-lg">
                  <Share2 className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5A5A40]">
                  Share PHMS Academy
                </span>
              </div>
              <p className="text-[10px] text-[#7C7A72] leading-relaxed">
                Invite friends or colleagues to master Swiss service protocol and build AI personalized learning paths.
              </p>
              <button
                id="btn-sidebar-share"
                onClick={() => setShowShareModal(true)}
                className="w-full flex items-center justify-center gap-1.5 bg-[#5A5A40] hover:bg-[#4A4A33] text-white text-[10.5px] font-bold py-2 px-3 rounded-xl transition-all shadow-2xs cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Academy Link</span>
              </button>
            </div>

          </nav>
        </aside>

        {/* Central Component Panel */}
        <main className="flex-1 min-w-0">
          
          {/* Active Quiz Overlays */}
          {activeQuizCourse && (
            <div className="mb-8">
              <QuizView 
                title={`${activeQuizCourse.title} Final Examination`}
                quizzes={activeQuizCourse.quizzes}
                level={activeQuizCourse.level}
                onComplete={handleCompleteStandardQuiz}
                onClose={() => setActiveQuizCourse(null)}
              />
            </div>
          )}

          {activeQuizPath && (
            <div className="mb-8">
              <QuizView 
                title="Personalized Academy Capstone Exam"
                quizzes={activeQuizPath.modules.flatMap(m => {
                  const moduleQuizzes = m.quizzes || (m.quiz ? [{
                    id: m.id,
                    question: m.quiz.question,
                    options: m.quiz.options,
                    correctAnswer: m.quiz.correctAnswer,
                    explanation: m.quiz.explanation
                  }] : []);
                  return moduleQuizzes;
                })}
                level="Advanced"
                onComplete={handleCompletePathQuiz}
                onClose={() => setActiveQuizPath(null)}
              />
            </div>
          )}

          {/* Standard Course Library tab */}
          {activeTab === 'courses' && !activeQuizCourse && !activeQuizPath && (
            <div className="space-y-6">
              
              {/* Introduction Banner */}
              {!isExamMode && (
                <div className="bg-white border border-[#E6E1D6] p-6 md:p-8 rounded-2xl shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h2 className="font-serif font-bold text-xl md:text-2xl text-[#5A5A40] tracking-tight mb-2">
                      Online Curriculum
                    </h2>
                    <p className="text-xs md:text-sm text-[#7C7A72] leading-relaxed max-w-xl">
                      Pursue standard certifications mapped to luxury 5-star hotel openings, eco-tourism resorts, and beverage fine dining operations globally.
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[#8B5E3C] bg-[#FDFBF7] border border-[#D4A373]/30 px-2.5 py-1 rounded-lg w-fit" id="prerequisite-banner-notice">
                      <span className="font-mono bg-[#D4A373]/20 px-1.5 py-0.5 rounded text-[9px] font-bold">PREREQUISITES ACTIVE</span>
                      <span className="font-medium">Achieving a passing score of 80%+ on beginner/intermediate courses unlocks advanced standards.</span>
                    </div>
                  </div>
                  {/* Stats Widgets */}
                  <div className="flex gap-4 shrink-0">
                    <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-3 rounded-xl text-center min-w-[80px]">
                      <span className="font-mono text-lg font-bold text-[#5A5A40]">{enrolledCount}</span>
                      <span className="text-[9px] text-[#7C7A72] block uppercase font-mono tracking-wider font-semibold">Enrolled</span>
                    </div>
                    <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-3 rounded-xl text-center min-w-[80px]">
                      <span className="font-mono text-lg font-bold text-[#5A5A40]">{certificateCount}</span>
                      <span className="text-[9px] text-[#7C7A72] block uppercase font-mono tracking-wider font-semibold">Certified</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Activity Dashboard */}
              {!isExamMode && <ActivityDashboard user={user!} courses={courses} />}

              {/* Saved Courses Section */}
              {!isExamMode && (
                <div className="bg-white border border-[#E6E1D6] p-6 rounded-2xl shadow-xs" id="saved-courses-shelf">
                  <div className="flex items-center justify-between border-b border-[#E6E1D6]/60 pb-3 mb-5">
                    <h3 className="font-serif font-bold text-lg text-[#5A5A40] flex items-center gap-2 mb-0">
                      <Bookmark className="w-5 h-5 text-[#D4A373] fill-[#D4A373]/10" />
                      <span>Saved for Later</span>
                    </h3>
                    <span className="bg-[#D4A373]/10 text-[#D4A373] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                      {user?.savedCourses?.length || 0} Bookmarked
                    </span>
                  </div>

                  {!user?.savedCourses || user.savedCourses.length === 0 ? (
                    <div className="text-center py-8 px-4 bg-[#FDFBF7] border border-dashed border-[#E6E1D6] rounded-xl text-[#7C7A72]">
                      <Bookmark className="w-8 h-8 text-[#E6E1D6] mx-auto mb-2 animate-pulse" />
                      <p className="text-xs font-semibold text-[#5A5A40] mb-1">Your saved list is currently empty</p>
                      <p className="text-[11px] max-w-md mx-auto leading-relaxed">
                        Click the bookmark icon on any course card in the catalog below to add it to this section for quick access.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {courses
                        .filter((c) => user.savedCourses?.includes(c.id))
                        .map((course) => {
                          const progress = user?.progress[course.id];
                          return (
                            <CourseCard
                              key={`saved-${course.id}`}
                              course={course}
                              progress={progress}
                              user={user!}
                              courses={courses}
                              onEnroll={handleEnroll}
                              onReadChapter={handleReadChapter}
                              onStartQuiz={(c) => setActiveQuizCourse(c)}
                              onOpenPremiumModal={() => setShowPaymentModal(true)}
                              onShowToast={showToast}
                              onUpdateCourseReviews={handleUpdateCourseReviews}
                              onToggleSave={handleToggleSaveCourse}
                              isExamMode={isExamMode}
                              isAdminMode={isAdminMode}
                              onUploadNote={handleUploadNote}
                              onDeleteNote={handleDeleteNote}
                              onUploadVideo={handleUploadVideo}
                              onDeleteVideo={handleDeleteVideo}
                            />
                          );
                        })}
                    </div>
                  )}
                </div>
              )}

              {/* Grid of Courses */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 border-b border-[#E6E1D6]/60 pb-3" id="course-list-header">
                  <h3 className="font-serif font-bold text-lg text-[#5A5A40] flex items-center gap-2 mb-0">
                    <BookOpen className="w-5 h-5 text-[#D4A373]" />
                    <span>Explore Curriculum Library</span>
                  </h3>

                  {/* Sorting & Exam Mode Controls */}
                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    {/* Admin Mode Toggle */}
                    <div className="flex items-center gap-2 bg-[#FDFBF7] border border-[#D4A373]/30 px-3.5 py-1.5 rounded-xl shadow-3xs" id="admin-mode-toggle-container">
                      <span className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider font-mono flex items-center gap-1.5">
                        <ShieldCheck className={`w-3.5 h-3.5 ${isAdminMode ? 'text-[#D4A373] animate-pulse' : 'text-[#7C7A72]'}`} />
                        Admin Mode
                      </span>
                      <button
                        type="button"
                        id="btn-admin-mode-toggle"
                        onClick={() => {
                          setIsAdminMode(!isAdminMode);
                          showToast(
                            !isAdminMode 
                              ? "Admin Mode Enabled. Note and video upload portals are now unlocked under each course! 🔓" 
                              : "Admin Mode Disabled. Regular student view active.", 
                            "info"
                          );
                        }}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          isAdminMode ? 'bg-[#D4A373]' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            isAdminMode ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Exam Mode Toggle */}
                    <div className="flex items-center gap-2 bg-[#F5F5F0] border border-[#E6E1D6] px-3.5 py-1.5 rounded-xl shadow-3xs" id="exam-mode-toggle-container">
                      <span className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider font-mono flex items-center gap-1.5">
                        {isExamMode ? <EyeOff className="w-3.5 h-3.5 text-[#D4A373] animate-pulse" /> : <Eye className="w-3.5 h-3.5 text-[#7C7A72]" />}
                        Exam Mode
                      </span>
                      <button
                        type="button"
                        id="btn-exam-mode-toggle"
                        onClick={() => {
                          setIsExamMode(!isExamMode);
                          showToast(
                            !isExamMode 
                              ? "Exam Mode Enabled. Focused testing environment active! 🎯" 
                              : "Exam Mode Disabled. Full curriculum restored.", 
                            "info"
                          );
                        }}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          isExamMode ? 'bg-[#5A5A40]' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            isExamMode ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Sorting Dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#7C7A72] uppercase tracking-wider font-mono">
                        Sort By
                      </span>
                      <div className="relative inline-block text-left" id="sort-dropdown-container">
                        <select
                          id="course-sort-select"
                          value={courseSortOrder}
                          onChange={(e) => setCourseSortOrder(e.target.value as any)}
                          className="appearance-none bg-white hover:bg-[#F5F5F0] text-[#5A5A40] text-xs font-semibold py-1.5 pl-3 pr-8 border border-[#E6E1D6] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#5A5A40] cursor-pointer transition-all shadow-3xs"
                        >
                          <option value="default">Default Catalog</option>
                          <option value="newest">Newest Releases</option>
                          <option value="popularity">Popularity (Rating)</option>
                          <option value="difficulty">Difficulty Level</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-[#5A5A40]">
                          <ArrowUpDown className="w-3.5 h-3.5 stroke-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Category Filtering Chips */}
                <div className="flex flex-wrap items-center gap-2 mb-6" id="course-category-chips">
                  {['All', 'Culinary', 'Management', 'Concierge', 'Hotel', 'Tourism', 'Hospitality'].map((cat) => {
                    const isActive = selectedCategoryChip === cat;
                    return (
                      <button
                        key={cat}
                        id={`category-chip-${cat.toLowerCase()}`}
                        type="button"
                        onClick={() => setSelectedCategoryChip(cat)}
                        className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-2xs'
                            : 'bg-white text-[#5A5A40] border-[#E6E1D6] hover:bg-[#F5F5F0] hover:border-[#5A5A40]/30'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {displayCourses.length === 0 ? (
                  <div className="text-center py-12 px-4 bg-white border border-[#E6E1D6] rounded-2xl text-[#7C7A72]">
                    {isExamMode ? (
                      <>
                        <p className="text-sm font-bold text-[#5A5A40] mb-1">No Active Courses Available for Exam Mode</p>
                        <p className="text-xs leading-relaxed max-w-sm mx-auto">
                          Exam Mode only displays courses you have actively enrolled in. Please turn off Exam Mode using the toggle above to browse and enroll in any certification standard.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-semibold text-[#5A5A40] mb-1">No courses found matching "{selectedCategoryChip}"</p>
                        <p className="text-xs leading-relaxed max-w-sm mx-auto">
                          Try selecting another category or check back later as we continuously expand our 5-star elite curriculum standards.
                        </p>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayCourses.map((course) => {
                      const progress = user?.progress[course.id];
                      return (
                        <CourseCard 
                          key={course.id}
                          course={course}
                          progress={progress}
                          user={user!}
                          courses={courses}
                          onEnroll={handleEnroll}
                          onReadChapter={handleReadChapter}
                          onStartQuiz={(c) => setActiveQuizCourse(c)}
                          onOpenPremiumModal={() => setShowPaymentModal(true)}
                          onShowToast={showToast}
                          onUpdateCourseReviews={handleUpdateCourseReviews}
                          onToggleSave={handleToggleSaveCourse}
                          isExamMode={isExamMode}
                          isAdminMode={isAdminMode}
                          onUploadNote={handleUploadNote}
                          onDeleteNote={handleDeleteNote}
                          onUploadVideo={handleUploadVideo}
                          onDeleteVideo={handleDeleteVideo}
                        />
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Personalized Path tab */}
          {activeTab === 'personalized' && !activeQuizCourse && !activeQuizPath && (
            <PersonalizedPathView 
              user={user!}
              onGeneratePath={handleGenerateAIPath}
              onReadModule={handleReadAIModule}
              onStartPathQuiz={(p) => setActiveQuizPath(p)}
            />
          )}

          {/* Messages Coaching chat tab */}
          {activeTab === 'messages' && (
            <InstructorChat 
              instructors={instructors}
              messages={messages}
              onSendMessage={handleSendMessage}
            />
          )}

          {/* Virtual Study Room Tab */}
          {activeTab === 'studyroom' && (
            <StudyRoom 
              courses={courses}
              user={user!}
            />
          )}

          {/* Diplomas Verification dashboard tab */}
          {activeTab === 'certificates' && (
            <CertificateView 
              courses={courses}
              user={user!}
              onGenerate={handleGenerateCertificate}
              onEmail={handleEmailCertificate}
            />
          )}

          {/* Achievements Tab */}
          {activeTab === 'achievements' && user && (
            <Achievements 
              courses={courses}
              user={user}
            />
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && user && (
            <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-sm p-6 md:p-8 max-w-xl mx-auto" id="settings-tab">
              {user.isGuest && (
                <div className="mb-6 p-4 bg-[#D4A373]/10 border border-[#D4A373]/25 rounded-xl space-y-2">
                  <span className="font-mono text-[9px] font-bold text-[#D4A373] uppercase tracking-wider block">⚠️ Guest Scholar Session</span>
                  <p className="text-xs text-[#8B5E3C] leading-relaxed">
                    You are currently using <strong>Guest Mode</strong>. Profile changes will not persist across browser restarts, and you cannot enroll in courses or receive certificates. 
                  </p>
                  <div className="flex gap-2.5 pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setUser(null);
                        setAuthMode('login');
                      }}
                      className="bg-[#5A5A40] text-white font-bold font-mono text-[10px] px-3 py-1.5 rounded hover:bg-[#4A4A33] transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Log In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUser(null);
                        setAuthMode('signup');
                      }}
                      className="bg-white text-[#5A5A40] border border-[#E6E1D6] font-bold font-mono text-[10px] px-3 py-1.5 rounded hover:bg-[#F5F5F0] transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Sign Up
                    </button>
                  </div>
                </div>
              )}
              <h3 className="font-serif font-bold text-[#5A5A40] text-xl mb-1">
                Student Profile Settings
              </h3>
              <p className="text-xs text-[#7C7A72] mb-6">Modify details to verify correctly on generated certificates.</p>

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                {/* Profile Picture Selection */}
                <div className="border border-[#E6E1D6] bg-[#FDFBF7] p-4 rounded-2xl space-y-4">
                  <span className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-[#D4A373]" />
                    Profile Picture
                  </span>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Current Avatar Circle */}
                    <div className="relative group shrink-0">
                      {editAvatar ? (
                        <img
                          src={editAvatar}
                          alt="Avatar Preview"
                          className="w-20 h-20 rounded-full border-2 border-[#5A5A40] object-cover shadow-2xs"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-full bg-[#F5F5F0] border-2 border-[#E6E1D6] flex items-center justify-center text-xl font-bold text-[#5A5A40]">
                          {editName ? editName.charAt(0) : 'U'}
                        </div>
                      )}
                      {editAvatar && (
                        <button
                          type="button"
                          onClick={() => setEditAvatar('')}
                          className="absolute -top-1 -right-1 bg-rose-500 hover:bg-rose-600 text-white rounded-full p-1 text-[9px] font-bold shadow-xs cursor-pointer flex items-center justify-center w-5 h-5"
                          title="Remove picture"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="flex-1 w-full space-y-3">
                      {/* Selection from predefined */}
                      <div>
                        <span className="block text-[10px] text-[#7C7A72] uppercase font-mono tracking-wider mb-2">
                          Choose standard avatar
                        </span>
                        <div className="grid grid-cols-6 gap-2">
                          {PREDEFINED_AVATARS.map((avatarUrl, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setEditAvatar(avatarUrl)}
                              className={`relative aspect-square rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                                editAvatar === avatarUrl 
                                  ? 'border-[#5A5A40] scale-105 shadow-xs' 
                                  : 'border-[#E6E1D6] hover:border-[#7C7A72]'
                              }`}
                            >
                              <img src={avatarUrl} alt={`Avatar ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              {editAvatar === avatarUrl && (
                                <div className="absolute inset-0 bg-[#5A5A40]/15 flex items-center justify-center">
                                  <div className="w-2 h-2 rounded-full bg-[#5A5A40]" />
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Custom Upload Area */}
                      <div>
                        <span className="block text-[10px] text-[#7C7A72] uppercase font-mono tracking-wider mb-1.5">
                          Or upload custom picture
                        </span>
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              const file = e.dataTransfer.files[0];
                              if (file.type.startsWith('image/')) {
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                  if (ev.target?.result) {
                                    setEditAvatar(ev.target.result as string);
                                  }
                                };
                                reader.readAsDataURL(file);
                              } else {
                                alert("Please upload an image file.");
                              }
                            }
                          }}
                          className={`border-2 border-dashed rounded-xl p-3 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                            isDragging
                              ? 'border-[#5A5A40] bg-[#F5F5F0]'
                              : 'border-[#E6E1D6] hover:border-[#7C7A72] hover:bg-white'
                          }`}
                          onClick={() => document.getElementById('custom-avatar-file')?.click()}
                        >
                          <Upload className="w-4 h-4 text-[#7C7A72] mb-0.5" />
                          <span className="text-xs text-[#5A5A40] font-medium">
                            {isDragging ? "Drop your image here" : "Click or drag & drop custom photo"}
                          </span>
                          <span className="text-[10px] text-[#7C7A72]">
                            PNG, JPG, or WEBP up to 2MB
                          </span>
                          <input
                            id="custom-avatar-file"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                const file = e.target.files[0];
                                if (file.type.startsWith('image/')) {
                                  const reader = new FileReader();
                                  reader.onload = (ev) => {
                                    if (ev.target?.result) {
                                      setEditAvatar(ev.target.result as string);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                } else {
                                  alert("Please upload an image file.");
                                }
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                    Full Legal Name
                  </label>
                  <input
                    id="set-user-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                    className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                    Official Email Address
                  </label>
                  <input
                    id="set-user-email"
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                    className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#D4A373]" />
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="set-user-password"
                        type={showPassword ? "text" : "password"}
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        required
                        className="w-full border border-[#E6E1D6] rounded-xl pl-4 pr-10 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                        placeholder="Enter password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7C7A72] hover:text-[#5A5A40] focus:outline-none cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#D4A373]" />
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="set-user-confirm-password"
                        type={showPassword ? "text" : "password"}
                        value={editConfirmPassword}
                        onChange={(e) => setEditConfirmPassword(e.target.value)}
                        required
                        className="w-full border border-[#E6E1D6] rounded-xl pl-4 pr-10 py-2.5 text-sm bg-[#FDFBF7] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                        placeholder="Confirm password"
                      />
                    </div>
                  </div>
                </div>

                {editPassword !== editConfirmPassword && editConfirmPassword !== "" && (
                  <p className="text-xs text-rose-600 font-medium">
                    Passwords do not match. Please verify your credentials.
                  </p>
                )}

                {/* Notification Preferences Section */}
                <div className="border border-[#E6E1D6] bg-[#FDFBF7] p-4 rounded-2xl space-y-4 mt-6">
                  <span className="block text-xs font-semibold text-[#5A5A40] uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <Settings className="w-3.5 h-3.5 text-[#D4A373]" />
                    Notification Preferences
                  </span>
                  
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="checkbox-pref-feedback"
                        type="checkbox"
                        checked={prefFeedback}
                        onChange={(e) => setPrefFeedback(e.target.checked)}
                        className="mt-1 accent-[#5A5A40] h-4 w-4 rounded border-gray-300 text-[#5A5A40] focus:ring-[#5A5A40]"
                      />
                      <div>
                        <span className="block text-xs font-semibold text-[#2D2D2A]">Instructor Feedback Alerts</span>
                        <span className="block text-[10px] text-[#7C7A72]">Get instant email alerts when coaches submit feedback or message you.</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="checkbox-pref-announcements"
                        type="checkbox"
                        checked={prefAnnouncements}
                        onChange={(e) => setPrefAnnouncements(e.target.checked)}
                        className="mt-1 accent-[#5A5A40] h-4 w-4 rounded border-gray-300 text-[#5A5A40] focus:ring-[#5A5A40]"
                      />
                      <div>
                        <span className="block text-xs font-semibold text-[#2D2D2A]">New Course & Academy Announcements</span>
                        <span className="block text-[10px] text-[#7C7A72]">Receive alerts about new premium learning tracks, modules, or features.</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="checkbox-pref-certificate"
                        type="checkbox"
                        checked={prefCertificate}
                        onChange={(e) => setPrefCertificate(e.target.checked)}
                        className="mt-1 accent-[#5A5A40] h-4 w-4 rounded border-gray-300 text-[#5A5A40] focus:ring-[#5A5A40]"
                      />
                      <div>
                        <span className="block text-xs font-semibold text-[#2D2D2A]">Certificate Issuance Notifications</span>
                        <span className="block text-[10px] text-[#7C7A72]">Receive congratulatory email templates when an official certificate is unlocked.</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Email Notification Schedule Section */}
                <EmailNotificationSchedule
                  enabled={reminderEnabled}
                  setEnabled={setReminderEnabled}
                  days={reminderDays}
                  setDays={setReminderDays}
                  time={reminderTime}
                  setTime={setReminderTime}
                  studentName={user?.name || ''}
                />

                <div className="pt-4 flex justify-between items-center border-t border-[#E6E1D6] mt-6">
                  <div className="text-[10px] text-[#7C7A72] font-mono">
                    ID Verified: {user.studentId}
                  </div>
                  <button
                    id="btn-save-settings"
                    type="submit"
                    disabled={savingProfile}
                    className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-semibold text-xs md:text-sm px-6 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
                  >
                    {savingProfile ? 'Saving updates...' : 'Save Profile Changes'}
                  </button>
                </div>
              </form>

              {/* Study Record Export Section */}
              <div className="bg-[#FCF9F2] border border-[#D4A373]/30 p-5 rounded-2xl mt-8 space-y-3" id="settings-export-section">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#D4A373]/10 text-[#D4A373] rounded-lg">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#5A5A40] text-xs uppercase font-mono tracking-wider">
                      Academic Study Record
                    </h4>
                    <p className="text-[10px] text-[#7C7A72]">
                      Export your comprehensive learning history or generate intelligent development assets.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#5A5A40] leading-relaxed">
                  Download a personalized dossier summarizing your lectures read, final examinations passed, and learning streak statistics, or engage our AI Tutor to design an action-oriented study roadmap.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    id="btn-download-progress-summary"
                    onClick={handleDownloadProgress}
                    disabled={exportingDossier}
                    className="flex items-center justify-center gap-2 bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-sm cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {exportingDossier ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generating Dossier...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download Progress (.txt)</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    id="btn-ai-career-roadmap"
                    onClick={handleGenerateCareerRoadmap}
                    className="flex items-center justify-center gap-2 bg-[#D4A373] hover:bg-[#C39262] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-sm cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Career Roadmap</span>
                  </button>
                </div>
              </div>

              {/* Support / Help Section */}
              <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-4 rounded-xl mt-8">
                <h4 className="font-semibold text-[#5A5A40] text-xs uppercase mb-1.5 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-[#D4A373]" />
                  Technical Assistance
                </h4>
                <p className="text-xs text-[#7C7A72] leading-relaxed">
                  PHMS-Class AI works with standard in-memory caches. If you experience performance degradation, feel free to reload the browser. For direct questions on curriculum credentials, message Director Sophia.
                </p>

                <div className="mt-4 pt-4 border-t border-[#E6E1D6] grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a href="mailto:premiumhospitality.ms@gmail.com" className="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-[#E6E1D6]/60 hover:bg-[#FDFBF7] hover:border-[#D4A373]/50 transition-all group">
                    <Mail className="w-4 h-4 text-[#5A5A40] group-hover:text-[#D4A373]" />
                    <div className="min-w-0">
                      <span className="block text-[8px] font-mono font-bold text-[#7C7A72] uppercase">Email Support</span>
                      <span className="block text-[10px] text-[#5A5A40] font-semibold truncate">premiumhospitality.ms@gmail.com</span>
                    </div>
                  </a>
                  <a href="tel:+256775788367" className="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-[#E6E1D6]/60 hover:bg-[#FDFBF7] hover:border-[#D4A373]/50 transition-all group">
                    <Phone className="w-4 h-4 text-[#5A5A40] group-hover:text-[#D4A373]" />
                    <div className="min-w-0">
                      <span className="block text-[8px] font-mono font-bold text-[#7C7A72] uppercase">Telephone Call</span>
                      <span className="block text-[10px] text-[#5A5A40] font-semibold truncate">+256775788367</span>
                    </div>
                  </a>
                  <a href="https://wa.me/256775788367" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-[#E6E1D6]/60 hover:bg-[#FDFBF7] hover:border-emerald-500/50 transition-all group">
                    <MessageCircle className="w-4 h-4 text-[#5A5A40] group-hover:text-emerald-600" />
                    <div className="min-w-0">
                      <span className="block text-[8px] font-mono font-bold text-[#7C7A72] uppercase">WhatsApp Chat</span>
                      <span className="block text-[10px] text-[#5A5A40] font-semibold truncate">+256775788367</span>
                    </div>
                  </a>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E1D6]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[10px] text-[#7C7A72]">Have suggestions or found an issue? Let us know.</span>
                  <button
                    type="button"
                    id="btn-open-feedback-modal"
                    onClick={() => setShowFeedbackModal(true)}
                    className="bg-[#D4A373] hover:bg-[#C39262] text-white font-bold text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer self-end sm:self-auto"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Submit Feedback
                  </button>
                </div>
              </div>

            </div>
          )}

        </main>

      </div>

      {/* Global Secure Checkout Modal */}
      {showPaymentModal && (
        <PaymentModal 
          onClose={() => setShowPaymentModal(false)}
          onSuccess={() => {
            // locally update to premium instantly
            if (user) {
              setUser({
                ...user,
                subscriptionType: 'premium'
              });
            }
          }}
        />
      )}

      {/* Global Feedback Modal */}
      {showFeedbackModal && (
        <FeedbackModal 
          onClose={() => setShowFeedbackModal(false)}
          userEmail={user?.email || 'premiumhospitality.ms@gmail.com'}
        />
      )}

      {/* Global Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-[#2D2D2A]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50" id="global-share-modal">
          <div className="bg-white border border-[#E6E1D6] rounded-2xl max-w-md w-full shadow-xl overflow-hidden relative p-6 space-y-6">
            
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#D4A373] uppercase tracking-wider block">
                  Swiss Scholar Network
                </span>
                <h3 className="font-serif font-bold text-[#5A5A40] text-xl">
                  Share Academy Portal
                </h3>
                <p className="text-xs text-[#7C7A72] leading-relaxed">
                  Provide colleagues, prospective scholars, or employees direct entry to the PHMS Academy study room, curriculum tracks, and AI personal tutors.
                </p>
              </div>
              <button 
                onClick={() => setShowShareModal(false)}
                className="p-1 text-sm font-bold rounded-lg text-[#7C7A72] hover:bg-[#F5F5F0] hover:text-[#5A5A40] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Link Copy Row */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider">
                Direct Academy Link
              </label>
              <div className="flex gap-2 bg-[#FDFBF7] border border-[#E6E1D6] p-1.5 rounded-xl">
                <input
                  type="text"
                  readOnly
                  value="https://ais-pre-66sdpcplhjvwjhchbvwxof-951012424672.europe-west2.run.app"
                  className="bg-transparent text-xs font-mono text-[#5A5A40] px-2.5 outline-none flex-1 min-w-0"
                />
                <button
                  onClick={handleShareApp}
                  className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Instant Social Channels */}
            <div className="space-y-3 pt-2">
              <span className="block text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider">
                Instant Dispatch Methods
              </span>
              
              <div className="grid grid-cols-2 gap-3">
                {/* WhatsApp */}
                <a 
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent("Join me at PHMS Academy to master luxury service standard management! Start learning here: https://ais-pre-66sdpcplhjvwjhchbvwxof-951012424672.europe-west2.run.app")}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-[#E6E1D6] bg-white hover:bg-emerald-50/40 hover:border-emerald-200 transition-all text-xs font-semibold text-[#5A5A40]"
                >
                  <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                    <MessageCircle className="w-4 h-4 fill-emerald-500/10" />
                  </div>
                  <div className="text-left">
                    <span className="block font-bold">WhatsApp</span>
                    <span className="block text-[9px] text-[#7C7A72] font-normal">Direct message</span>
                  </div>
                </a>

                {/* Email */}
                <a 
                  href={`mailto:?subject=${encodeURIComponent("Recommended: PHMS Academy for Premium Hospitality Studies")}&body=${encodeURIComponent("Hello!\n\nI highly recommend checking out PHMS Academy, a luxury & sustainable service standards platform.\n\nYou can access courses, generate AI learning roadmaps, and chat with executive hotel mentors here:\nhttps://ais-pre-66sdpcplhjvwjhchbvwxof-951012424672.europe-west2.run.app")}`}
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-[#E6E1D6] bg-white hover:bg-blue-50/40 hover:border-blue-200 transition-all text-xs font-semibold text-[#5A5A40]"
                >
                  <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <span className="block font-bold">Email Scholar</span>
                    <span className="block text-[9px] text-[#7C7A72] font-normal">Send invitation</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Decorative Academy Motto */}
            <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-3 rounded-xl text-center">
              <span className="text-[9px] font-mono italic text-[#7C7A72]">
                "The art of hospitality lies in the mastery of standard details."
              </span>
            </div>

          </div>
        </div>
      )}

      {/* Global Auth Required Modal for Guest Access */}
      {showAuthRequiredModal && (
        <div className="fixed inset-0 bg-[#2D2D2A]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="auth-required-modal">
          <div className="bg-white border border-[#E6E1D6] rounded-2xl max-w-md w-full shadow-2xl overflow-hidden relative p-6 space-y-6">
            
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#D4A373] uppercase tracking-wider block">
                  Authentication Required
                </span>
                <h3 className="font-serif font-bold text-[#5A5A40] text-xl">
                  Log In or Sign Up to Access Course
                </h3>
                <p className="text-xs text-[#7C7A72] leading-relaxed">
                  You are currently browsing the Swiss PHMS standard curriculum as a guest. Please register or verify your credentials to enroll in any course and unlock active chapters, training SOPs, videos, and professional certificates.
                </p>
              </div>
              <button 
                onClick={() => setShowAuthRequiredModal(false)}
                className="p-1 text-sm font-bold rounded-lg text-[#7C7A72] hover:bg-[#F5F5F0] hover:text-[#5A5A40] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Displaying features they will unlock */}
            <div className="bg-[#FDFBF7] border border-[#E6E1D6] p-4 rounded-xl space-y-2.5">
              <span className="text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider block">
                What you will unlock:
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#7C7A72]">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#D4A373]">✔</span> Active Course Chapters
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#D4A373]">✔</span> Smart AI-powered Quizzes
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#D4A373]">✔</span> Direct Mentors Support
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#D4A373]">✔</span> Verifiable PDF Diplomas
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowAuthRequiredModal(false);
                  setUser(null); // resets to Auth Screen
                  setAuthMode('login');
                }}
                className="w-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white text-xs font-bold py-3 px-4 rounded-xl transition-all text-center cursor-pointer shadow-sm"
              >
                Log In to Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAuthRequiredModal(false);
                  setUser(null); // resets to Auth Screen
                  setAuthMode('signup');
                }}
                className="w-full bg-white hover:bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6] text-xs font-bold py-3 px-4 rounded-xl transition-all text-center cursor-pointer"
              >
                Create Scholar Account
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAuthRequiredModal(false)}
              className="w-full text-center text-xs text-[#7C7A72] hover:text-[#5A5A40] font-semibold underline decoration-dotted transition-colors cursor-pointer"
            >
              Continue Browsing as Guest
            </button>

          </div>
        </div>
      )}

      {/* Humble Footer */}
      <footer className="border-t border-gray-100 bg-white py-8 mt-12 text-center text-xs text-gray-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          {/* Global Contact Info Bar */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-[#7C7A72] text-[11px] pb-4 border-b border-gray-100 max-w-2xl mx-auto">
            <a href="mailto:premiumhospitality.ms@gmail.com" className="flex items-center gap-1.5 hover:text-[#5A5A40] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>premiumhospitality.ms@gmail.com</span>
            </a>
            <span className="hidden md:inline text-gray-300">•</span>
            <a href="tel:+256775788367" className="flex items-center gap-1.5 hover:text-[#5A5A40] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>+256775788367</span>
            </a>
            <span className="hidden md:inline text-gray-300">•</span>
            <a href="https://wa.me/256775788367" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#5A5A40] text-emerald-600/95 hover:text-emerald-700 transition-colors">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
              <span>WhatsApp Us</span>
            </a>
          </div>
          
          <div>
            <p className="text-gray-500 font-sans font-medium">© 2026 PHMS-Class AI Academy • All Rights Reserved.</p>
            <p className="mt-1 text-[10px] text-gray-400">Sustainable & Luxury Hospitality Global Standards Certification Platform</p>
          </div>
        </div>
      </footer>

      {/* Floating AI Tutor Component */}
      <AITutor />

      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}
