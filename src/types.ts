export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of the correct option (0-based)
  explanation: string;
}

export interface Chapter {
  id: string;
  title: string;
  duration: string;
  content: string; // Detail reading material
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  };
  quizzes?: QuizQuestion[];
}

export interface CourseReview {
  id: string;
  courseId: string;
  studentName: string;
  studentEmail: string;
  rating: number; // 1-5
  feedback: string;
  timestamp: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  description: string;
  category: 'Hotel' | 'Tourism' | 'Hospitality';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  rating: number;
  image: string;
  chapters: Chapter[];
  quizzes: QuizQuestion[];
  isPremium: boolean;
  learningObjectives?: string[];
  notes?: string;
  reviews?: CourseReview[];
  uploadedNotes?: { id: string; title: string; content: string; description?: string; tags?: string[]; timestamp: string }[];
  uploadedVideos?: { id: string; title: string; videoUrl: string; description?: string; tags?: string[]; timestamp: string }[];
  prerequisites?: string[];
}

export interface StudentProgress {
  courseId: string;
  enrolled: boolean;
  completedChapters: string[]; // List of completed chapter IDs
  quizCompleted: boolean;
  quizScore?: number; // percentage (e.g. 85)
  certificateGenerated: boolean;
  certificateId?: string;
  completedAt?: string;
  customStudentName?: string;
  customStudentId?: string;
  customDate?: string;
  customSpecialization?: string;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  online: boolean;
}

export interface Message {
  id: string;
  sender: 'student' | 'instructor';
  instructorId: string;
  text: string;
  timestamp: string;
}

export interface PersonalizedPath {
  id: string;
  industryFocus: string;
  skillLevel: string;
  targetRole: string;
  learningGoals: string[];
  modules: {
    id: string;
    title: string;
    content: string;
    quiz: {
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    };
    quizzes: {
      id: string;
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }[];
  }[];
  completedModules: string[];
  currentModuleId: string;
  quizCompleted: boolean;
  quizScore?: number;
  createdAt: string;
}

export interface NotificationPreferences {
  emailInstructorFeedback: boolean;
  emailNewCourses: boolean;
  emailCertificateIssuance: boolean;
}

export interface ReminderSchedule {
  enabled: boolean;
  days: string[]; // ['Monday', 'Tuesday', etc.]
  time: string;   // '09:00'
}

export interface RecentActivity {
  id: string;
  action: string;
  timestamp: string;
}

export interface UserState {
  name: string;
  email: string;
  subscriptionType: 'free' | 'premium';
  enrolledCourses: string[]; // Course IDs
  savedCourses?: string[]; // Saved Course IDs
  progress: Record<string, StudentProgress>; // courseId -> StudentProgress
  personalizedPath: PersonalizedPath | null;
  studentId: string;
  password?: string;
  avatar?: string;
  notificationPreferences?: NotificationPreferences;
  studyHours?: number;
  streakDays?: number;
  lastActiveDate?: string;
  weeklyActivity?: number[];
  reminderSchedule?: ReminderSchedule;
  recentActivities?: RecentActivity[];
  isGuest?: boolean;
}

export interface ResourceComment {
  id: string;
  resourceId: string;
  courseId: string;
  studentName: string;
  studentEmail: string;
  text: string;
  timestamp: string;
  role: 'student' | 'instructor' | 'admin';
}

