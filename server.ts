import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { WebSocketServer, WebSocket } from "ws";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { INITIAL_COURSES, INITIAL_INSTRUCTORS } from "./src/coursesData.js";
import { UserState, Message, PersonalizedPath, StudentProgress, CourseReview, ResourceComment } from "./src/types.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const STORE_PATH = path.join(process.cwd(), "data_store.json");

// Helper to load/save state durably
function getInitialState(): UserState {
  return {
    name: "Alex Mercer",
    email: "premiumhospitality.ms@gmail.com",
    subscriptionType: "premium",
    enrolledCourses: [],
    progress: {},
    personalizedPath: null,
    studentId: "STU-8829-2026",
    password: "luxury123",
    notificationPreferences: {
      emailInstructorFeedback: true,
      emailNewCourses: true,
      emailCertificateIssuance: true
    },
    studyHours: 12.5,
    streakDays: 4,
    lastActiveDate: new Date().toISOString().split('T')[0],
    weeklyActivity: [1.2, 2.4, 0.8, 3.1, 1.5, 2.0, 1.5],
    reminderSchedule: {
      enabled: true,
      days: ["Monday", "Wednesday", "Friday"],
      time: "09:00"
    },
    recentActivities: [
      {
        id: "act-init-1",
        action: "Enrolled in Luxury Hotel Operations Course",
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: "act-init-2",
        action: "Completed Chapter: The Anatomy of Premium Service",
        timestamp: new Date(Date.now() - 3600000 * 1.5).toISOString()
      },
      {
        id: "act-init-3",
        action: "Completed Quiz: Food Safety Standards (Score: 90%)",
        timestamp: new Date(Date.now() - 3600000 * 0.5).toISOString()
      }
    ]
  };
}

interface FullStore {
  activeEmail: string;
  users: Record<string, UserState>;
  messages: Record<string, Message[]>;
  courseReviews?: Record<string, CourseReview[]>;
  courseNotes?: Record<string, any[]>;
  courseVideos?: Record<string, any[]>;
  resourceComments?: Record<string, ResourceComment[]>;
}

function getFullStore(): FullStore {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const data = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(data);
      
      // If it's old single-user format, migrate it
      if (parsed.user && !parsed.users) {
        const email = parsed.user.email || "premiumhospitality.ms@gmail.com";
        const migrated: FullStore = {
          activeEmail: email,
          users: {
            [email]: parsed.user
          },
          messages: {
            [email]: parsed.messages || []
          }
        };
        const u = migrated.users[email];
        if (!u.notificationPreferences) {
          u.notificationPreferences = {
            emailInstructorFeedback: true,
            emailNewCourses: true,
            emailCertificateIssuance: true
          };
        }
        if (u.studyHours === undefined) u.studyHours = 12.5;
        if (u.streakDays === undefined) u.streakDays = 4;
        if (!u.lastActiveDate) u.lastActiveDate = new Date().toISOString().split('T')[0];
        if (!u.weeklyActivity) u.weeklyActivity = [1.2, 2.4, 0.8, 3.1, 1.5, 2.0, 1.5];
        if (!u.reminderSchedule) {
          u.reminderSchedule = {
            enabled: true,
            days: ["Monday", "Wednesday", "Friday"],
            time: "09:00"
          };
        }
        return migrated;
      }
      
      // New format
      if (parsed.users) {
        for (const email of Object.keys(parsed.users)) {
          const u = parsed.users[email];
          if (!u.notificationPreferences) {
            u.notificationPreferences = {
              emailInstructorFeedback: true,
              emailNewCourses: true,
              emailCertificateIssuance: true
            };
          }
          if (u.studyHours === undefined) u.studyHours = 12.5;
          if (u.streakDays === undefined) u.streakDays = 4;
          if (!u.lastActiveDate) u.lastActiveDate = new Date().toISOString().split('T')[0];
          if (!u.weeklyActivity) u.weeklyActivity = [1.2, 2.4, 0.8, 3.1, 1.5, 2.0, 1.5];
          if (!u.reminderSchedule) {
            u.reminderSchedule = {
              enabled: true,
              days: ["Monday", "Wednesday", "Friday"],
              time: "09:00"
            };
          }
        }
        return parsed;
      }
    }
  } catch (e) {
    console.error("Error reading full store, resetting...", e);
  }
  
  const initialUser = getInitialState();
  const defaultFullStore: FullStore = {
    activeEmail: initialUser.email,
    users: {
      [initialUser.email]: initialUser
    },
    messages: {
      [initialUser.email]: [
        {
          id: "msg-init-1",
          sender: "instructor" as const,
          instructorId: "sophia-chen",
          text: "Hello Alex! Welcome to PHMS-Class AI. I am Sophia, your Hotel Operations coach. Let me know if you have any questions about luxury standards, check-in software, or handling guest disputes!",
          timestamp: new Date(Date.now() - 3600000).toISOString()
        },
        {
          id: "msg-init-2",
          sender: "instructor" as const,
          instructorId: "jean-luc",
          text: "Bonjour! Jean-Luc here. Let's conquer fine-dining culinary protocols and master wine pairing. Send me a message whenever you want to test your pairing intuition!",
          timestamp: new Date(Date.now() - 1800000).toISOString()
        }
      ]
    }
  };
  saveFullStore(defaultFullStore);
  return defaultFullStore;
}

function saveFullStore(store: FullStore) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
  } catch (e) {
    console.error("Error saving full store:", e);
  }
}

function loadStore(): { user: UserState; messages: Message[] } {
  const fullStore = getFullStore();
  const email = fullStore.activeEmail || "premiumhospitality.ms@gmail.com";
  
  if (!fullStore.users[email]) {
    fullStore.users[email] = {
      ...getInitialState(),
      email: email,
      name: email.split("@")[0]
    };
  }
  if (!fullStore.messages[email]) {
    fullStore.messages[email] = [];
  }

  // Ensure robust initialization of fields
  const user = fullStore.users[email];
  if (!user.progress) {
    user.progress = {};
  }
  if (!user.enrolledCourses) {
    user.enrolledCourses = [];
  }
  if (!user.savedCourses) {
    user.savedCourses = [];
  }
  if (!user.recentActivities) {
    user.recentActivities = [];
  }
  
  return {
    user: user,
    messages: fullStore.messages[email]
  };
}

function saveStore(user: UserState, messages: Message[]) {
  const fullStore = getFullStore();
  const email = fullStore.activeEmail || user.email || "premiumhospitality.ms@gmail.com";
  
  fullStore.users[email] = user;
  fullStore.messages[email] = messages;
  
  // Backwards compatibility at top-level
  (fullStore as any).user = user;
  (fullStore as any).messages = messages;
  
  saveFullStore(fullStore);
}

function recordUserActivity(user: UserState, hours: number) {
  user.studyHours = parseFloat(((user.studyHours || 0) + hours).toFixed(1));
  
  const today = new Date();
  const dayIndex = (today.getDay() + 6) % 7; // Mon=0, Sun=6
  if (!user.weeklyActivity || user.weeklyActivity.length !== 7) {
    user.weeklyActivity = [1.2, 2.4, 0.8, 3.1, 1.5, 2.0, 1.5];
  }
  user.weeklyActivity[dayIndex] = parseFloat((user.weeklyActivity[dayIndex] + hours).toFixed(1));
  
  const todayStr = today.toISOString().split('T')[0];
  if (!user.lastActiveDate) {
    user.lastActiveDate = todayStr;
    user.streakDays = 1;
  } else {
    const lastActive = new Date(user.lastActiveDate);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (user.lastActiveDate === yesterdayStr) {
      user.streakDays = (user.streakDays || 0) + 1;
      user.lastActiveDate = todayStr;
    } else if (user.lastActiveDate !== todayStr) {
      user.streakDays = 1;
      user.lastActiveDate = todayStr;
    }
  }
}

function logRecentActivity(user: UserState, action: string) {
  if (!user.recentActivities) {
    user.recentActivities = [];
  }
  user.recentActivities.unshift({
    id: `act-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    action,
    timestamp: new Date().toISOString()
  });
  user.recentActivities = user.recentActivities.slice(0, 10);
}

// ---------------- API ENDPOINTS ----------------

// Get general courses, instructors, and student state
app.get("/api/init", (req: Request, res: Response) => {
  const store = loadStore();
  if (store.user.subscriptionType !== "premium") {
    store.user.subscriptionType = "premium";
    saveStore(store.user, store.messages);
  }

  // Merge custom student reviews
  const fullStore = getFullStore();
  const reviewsMap = fullStore.courseReviews || {};

  const coursesWithReviews = INITIAL_COURSES.map(course => {
    const reviews = reviewsMap[course.id] || [];
    let rating = course.rating;
    if (reviews.length > 0) {
      const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
      rating = parseFloat((sum / reviews.length).toFixed(1));
    }
    const notesMap = fullStore.courseNotes || {};
    const videosMap = fullStore.courseVideos || {};
    return {
      ...course,
      rating,
      reviews,
      uploadedNotes: notesMap[course.id] || [],
      uploadedVideos: videosMap[course.id] || []
    };
  });

  res.json({
    courses: coursesWithReviews,
    instructors: INITIAL_INSTRUCTORS,
    user: store.user,
    messages: store.messages,
    resourceComments: fullStore.resourceComments || {}
  });
});

// Submit Course Review and Rating
app.post("/api/courses/:courseId/reviews", (req: Request, res: Response) => {
  const { courseId } = req.params;
  const { rating, feedback } = req.body;
  const store = loadStore();
  const fullStore = getFullStore();

  const numRating = Number(rating);
  if (isNaN(numRating) || numRating < 1 || numRating > 5) {
    return res.status(400).json({ success: false, error: "Rating must be a number between 1 and 5." });
  }

  if (!fullStore.courseReviews) {
    fullStore.courseReviews = {};
  }

  if (!fullStore.courseReviews[courseId]) {
    fullStore.courseReviews[courseId] = [];
  }

  const studentEmail = store.user.email || "premiumhospitality.ms@gmail.com";
  const existingIndex = fullStore.courseReviews[courseId].findIndex(r => r.studentEmail === studentEmail);

  const newReview: CourseReview = {
    id: `rev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    courseId,
    studentName: store.user.name || "Anonymous Scholar",
    studentEmail,
    rating: numRating,
    feedback: (feedback || "").trim(),
    timestamp: new Date().toISOString()
  };

  if (existingIndex > -1) {
    fullStore.courseReviews[courseId][existingIndex] = newReview;
  } else {
    fullStore.courseReviews[courseId].push(newReview);
  }

  // Log to recent activity list
  const courseObj = INITIAL_COURSES.find(c => c.id === courseId);
  const courseTitle = courseObj ? courseObj.title : "Hospitality Course";
  logRecentActivity(store.user, `Left a ${numRating}-star review for ${courseTitle}`);

  saveStore(store.user, store.messages);
  saveFullStore(fullStore);

  // Compute live rating
  const reviews = fullStore.courseReviews[courseId];
  let avgRating = courseObj ? courseObj.rating : numRating;
  if (reviews.length > 0) {
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    avgRating = parseFloat((sum / reviews.length).toFixed(1));
  }

  res.json({
    success: true,
    review: newReview,
    avgRating,
    reviews
  });
});

// Add learning resources / notes for Admin
app.post("/api/courses/:courseId/notes", (req: Request, res: Response) => {
  const { courseId } = req.params;
  const { title, content, description, tags } = req.body;
  if (!title || !content) {
    return res.status(400).json({ success: false, error: "Title and Content are required." });
  }

  const fullStore = getFullStore();
  if (!fullStore.courseNotes) {
    fullStore.courseNotes = {};
  }
  if (!fullStore.courseNotes[courseId]) {
    fullStore.courseNotes[courseId] = [];
  }

  const newNote = {
    id: `note-${Date.now()}-${Math.floor(Math.random() * 1050)}`,
    title: title.trim(),
    content: content.trim(),
    description: description ? description.trim() : "",
    tags: Array.isArray(tags) ? tags.map((t: any) => String(t).trim()).filter(Boolean) : [],
    timestamp: new Date().toISOString()
  };

  fullStore.courseNotes[courseId].push(newNote);
  saveFullStore(fullStore);

  res.json({ success: true, note: newNote });
});

// Delete notes
app.delete("/api/courses/:courseId/notes/:noteId", (req: Request, res: Response) => {
  const { courseId, noteId } = req.params;
  const fullStore = getFullStore();
  if (fullStore.courseNotes && fullStore.courseNotes[courseId]) {
    fullStore.courseNotes[courseId] = fullStore.courseNotes[courseId].filter((n: any) => n.id !== noteId);
    saveFullStore(fullStore);
  }
  res.json({ success: true });
});

// Add training video for Admin
app.post("/api/courses/:courseId/videos", (req: Request, res: Response) => {
  const { courseId } = req.params;
  const { title, videoUrl, description, tags } = req.body;
  if (!title || !videoUrl) {
    return res.status(400).json({ success: false, error: "Title and Video URL are required." });
  }

  const fullStore = getFullStore();
  if (!fullStore.courseVideos) {
    fullStore.courseVideos = {};
  }
  if (!fullStore.courseVideos[courseId]) {
    fullStore.courseVideos[courseId] = [];
  }

  const newVideo = {
    id: `video-${Date.now()}-${Math.floor(Math.random() * 1050)}`,
    title: title.trim(),
    videoUrl: videoUrl.trim(),
    description: description ? description.trim() : "",
    tags: Array.isArray(tags) ? tags.map((t: any) => String(t).trim()).filter(Boolean) : [],
    timestamp: new Date().toISOString()
  };

  fullStore.courseVideos[courseId].push(newVideo);
  saveFullStore(fullStore);

  res.json({ success: true, video: newVideo });
});

// Delete training video
app.delete("/api/courses/:courseId/videos/:videoId", (req: Request, res: Response) => {
  const { courseId, videoId } = req.params;
  const fullStore = getFullStore();
  if (fullStore.courseVideos && fullStore.courseVideos[courseId]) {
    fullStore.courseVideos[courseId] = fullStore.courseVideos[courseId].filter((v: any) => v.id !== videoId);
    saveFullStore(fullStore);
  }
  res.json({ success: true });
});

// Get comments for a note/video resource
app.get("/api/resources/:resourceId/comments", (req: Request, res: Response) => {
  const { resourceId } = req.params;
  const fullStore = getFullStore();
  const comments = (fullStore.resourceComments && fullStore.resourceComments[resourceId]) || [];
  res.json({ success: true, comments });
});

// Add comment under note/video resource
app.post("/api/resources/:resourceId/comments", (req: Request, res: Response) => {
  const { resourceId } = req.params;
  const { courseId, text, role } = req.body;
  if (!text || !text.trim() || !courseId) {
    return res.status(400).json({ success: false, error: "Text and courseId are required." });
  }

  const store = loadStore();
  const fullStore = getFullStore();

  if (!fullStore.resourceComments) {
    fullStore.resourceComments = {};
  }
  if (!fullStore.resourceComments[resourceId]) {
    fullStore.resourceComments[resourceId] = [];
  }

  const comment: ResourceComment = {
    id: `comment-${Date.now()}-${Math.floor(Math.random() * 1050)}`,
    resourceId,
    courseId,
    studentName: store.user.name || "Anonymous Scholar",
    studentEmail: store.user.email || "premiumhospitality.ms@gmail.com",
    text: text.trim(),
    timestamp: new Date().toISOString(),
    role: role || 'student'
  };

  fullStore.resourceComments[resourceId].push(comment);
  saveFullStore(fullStore);

  res.json({ success: true, comment });
});

// Delete comment
app.delete("/api/resources/:resourceId/comments/:commentId", (req: Request, res: Response) => {
  const { resourceId, commentId } = req.params;
  const fullStore = getFullStore();

  if (fullStore.resourceComments && fullStore.resourceComments[resourceId]) {
    fullStore.resourceComments[resourceId] = fullStore.resourceComments[resourceId].filter(
      (c: ResourceComment) => c.id !== commentId
    );
    saveFullStore(fullStore);
  }
  res.json({ success: true });
});


// Submit Platform Feedback
app.post("/api/feedback/submit", (req: Request, res: Response) => {
  const { email, type, subject, message } = req.body;
  if (!subject || !message) {
    return res.status(400).json({ success: false, error: "Subject and Message are required." });
  }

  const fullStore = getFullStore();
  if (!(fullStore as any).feedback) {
    (fullStore as any).feedback = [];
  }

  const newFeedback = {
    id: `fb-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    email: email || fullStore.activeEmail || "anonymous@phms.com",
    type: type || "other",
    subject: subject.trim(),
    message: message.trim(),
    timestamp: new Date().toISOString()
  };

  (fullStore as any).feedback.push(newFeedback);
  saveFullStore(fullStore);

  console.log(`[Feedback Logged] Type: ${newFeedback.type}, Subject: ${newFeedback.subject}`);
  res.json({ success: true, feedback: newFeedback });
});

// Update profile name, email, password & avatar
app.post("/api/user/profile", (req: Request, res: Response) => {
  const { name, email, password, avatar, notificationPreferences, reminderSchedule } = req.body;
  const store = loadStore();
  const fullStore = getFullStore();
  const oldEmail = store.user.email;
  
  if (name) store.user.name = name;
  if (password) store.user.password = password;
  if (avatar !== undefined) store.user.avatar = avatar;
  if (notificationPreferences) store.user.notificationPreferences = notificationPreferences;
  if (reminderSchedule) store.user.reminderSchedule = reminderSchedule;
  
  if (email && email.toLowerCase().trim() !== oldEmail) {
    const newEmail = email.toLowerCase().trim();
    store.user.email = newEmail;
    
    // Transfer data inside the full store to the new email key
    fullStore.users[newEmail] = store.user;
    fullStore.messages[newEmail] = store.messages;
    
    delete fullStore.users[oldEmail];
    delete fullStore.messages[oldEmail];
    
    fullStore.activeEmail = newEmail;
    saveFullStore(fullStore);
  } else {
    saveStore(store.user, store.messages);
  }
  
  res.json({ success: true, user: store.user });
});

// Authentication endpoints
app.post("/api/auth/signup", (req: Request, res: Response) => {
  const { name, email, password, avatar } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }
  
  const fullStore = getFullStore();
  const normalizedEmail = email.toLowerCase().trim();
  
  if (fullStore.users[normalizedEmail]) {
    return res.status(400).json({ success: false, error: "Email already registered" });
  }
  
  const studentId = `STU-${Math.floor(1000 + Math.random() * 9000)}-2026`;
  const newUser: UserState = {
    name,
    email: normalizedEmail,
    subscriptionType: "premium",
    enrolledCourses: [],
    progress: {},
    personalizedPath: null,
    studentId,
    password,
    avatar: avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    notificationPreferences: {
      emailInstructorFeedback: true,
      emailNewCourses: true,
      emailCertificateIssuance: true
    },
    reminderSchedule: {
      enabled: true,
      days: ["Monday", "Wednesday", "Friday"],
      time: "09:00"
    }
  };
  
  const newMessages: Message[] = [
    {
      id: `msg-${Date.now()}-1`,
      sender: "instructor",
      instructorId: "sophia-chen",
      text: `Hello ${name}! Welcome to PHMS-Class AI. I am Sophia, your Hotel Operations coach. Since you signed up with us, we have enabled your email alerts to receive notifications for tutor comments, announcements, and certifications. Let me know if you have any questions!`,
      timestamp: new Date().toISOString()
    }
  ];
  
  fullStore.activeEmail = normalizedEmail;
  fullStore.users[normalizedEmail] = newUser;
  fullStore.messages[normalizedEmail] = newMessages;
  
  (fullStore as any).user = newUser;
  (fullStore as any).messages = newMessages;
  
  saveFullStore(fullStore);
  
  res.json({ success: true, user: newUser, messages: newMessages });
});

app.post("/api/auth/login", (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }
  
  const fullStore = getFullStore();
  const normalizedEmail = email.toLowerCase().trim();
  const foundUser = fullStore.users[normalizedEmail];
  
  if (!foundUser || foundUser.password !== password) {
    return res.status(401).json({ success: false, error: "Invalid email or password" });
  }
  
  fullStore.activeEmail = normalizedEmail;
  const messages = fullStore.messages[normalizedEmail] || [];
  
  (fullStore as any).user = foundUser;
  (fullStore as any).messages = messages;
  
  saveFullStore(fullStore);
  
  res.json({ success: true, user: foundUser, messages });
});

app.post("/api/auth/logout", (req: Request, res: Response) => {
  const fullStore = getFullStore();
  const initialUser = getInitialState();
  fullStore.activeEmail = initialUser.email;
  
  saveFullStore(fullStore);
  res.json({ success: true });
});

// Enroll in a course
app.post("/api/user/enroll", (req: Request, res: Response) => {
  const { courseId } = req.body;
  const store = loadStore();
  
  const courseObj = INITIAL_COURSES.find(c => c.id === courseId);

  // Prerequisite validation
  if (courseObj && courseObj.prerequisites && courseObj.prerequisites.length > 0) {
    const unmet = courseObj.prerequisites.filter(prereqId => {
      const prog = store.user.progress[prereqId];
      const hasPassed = prog && prog.quizCompleted && (prog.quizScore || 0) >= 80;
      return !hasPassed;
    });
    if (unmet.length > 0) {
      const unmetCourses = unmet.map(id => {
        const c = INITIAL_COURSES.find(x => x.id === id);
        return c ? c.title : id.toUpperCase();
      });
      return res.status(400).json({
        success: false,
        error: `Prerequisites not met. You must pass the following courses first with a score of 80% or higher: ${unmetCourses.join(', ')}`
      });
    }
  }

  if (!store.user.enrolledCourses.includes(courseId)) {
    store.user.enrolledCourses.push(courseId);
  }
  
  if (!store.user.progress[courseId]) {
    store.user.progress[courseId] = {
      courseId,
      enrolled: true,
      completedChapters: [],
      quizCompleted: false,
      certificateGenerated: false
    };
  }

  const courseTitle = courseObj ? courseObj.title : "New Course";
  logRecentActivity(store.user, `Enrolled in ${courseTitle}`);
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// Save or Unsave a course for later
app.post("/api/user/save-course", (req: Request, res: Response) => {
  const { courseId, saved } = req.body;
  const store = loadStore();
  
  if (!store.user.savedCourses) {
    store.user.savedCourses = [];
  }
  
  const courseObj = INITIAL_COURSES.find(c => c.id === courseId);
  const courseTitle = courseObj ? courseObj.title : "New Course";

  if (saved) {
    if (!store.user.savedCourses.includes(courseId)) {
      store.user.savedCourses.push(courseId);
      logRecentActivity(store.user, `Saved course for later: ${courseTitle}`);
    }
  } else {
    store.user.savedCourses = store.user.savedCourses.filter(id => id !== courseId);
    logRecentActivity(store.user, `Removed course from saved: ${courseTitle}`);
  }
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// Track chapter reading progress
app.post("/api/progress/chapter", (req: Request, res: Response) => {
  const { courseId, chapterId, complete } = req.body;
  const store = loadStore();
  
  if (!store.user.progress) {
    store.user.progress = {};
  }
  
  if (!store.user.progress[courseId]) {
    store.user.progress[courseId] = {
      courseId,
      enrolled: true,
      completedChapters: [],
      quizCompleted: false,
      certificateGenerated: false
    };
  }
  
  const prog = store.user.progress[courseId];
  if (!prog.completedChapters) {
    prog.completedChapters = [];
  }
  
  if (complete) {
    if (!prog.completedChapters.includes(chapterId)) {
      prog.completedChapters.push(chapterId);
      recordUserActivity(store.user, 0.4);
      
      const courseObj = INITIAL_COURSES.find(c => c.id === courseId);
      const chapterObj = courseObj?.chapters.find(ch => ch.id === chapterId);
      const chapterTitle = chapterObj ? chapterObj.title : "a Chapter";
      logRecentActivity(store.user, `Completed Chapter: ${chapterTitle}`);
    }
  } else {
    prog.completedChapters = prog.completedChapters.filter(id => id !== chapterId);
  }
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// Complete standard course quiz
app.post("/api/progress/quiz", (req: Request, res: Response) => {
  const { courseId, score } = req.body;
  const store = loadStore();
  
  if (!store.user.progress[courseId]) {
    store.user.progress[courseId] = {
      courseId,
      enrolled: true,
      completedChapters: [],
      quizCompleted: false,
      certificateGenerated: false
    };
  }
  
  const prog = store.user.progress[courseId];
  prog.quizCompleted = true;
  prog.quizScore = score;
  
  recordUserActivity(store.user, 0.8);
  
  const courseObj = INITIAL_COURSES.find(c => c.id === courseId);
  const courseTitle = courseObj ? courseObj.title : "Hospitality Standard";
  logRecentActivity(store.user, `Completed Quiz: ${courseTitle} (Score: ${score}%)`);
  
  if (score >= 80) { // 80% to pass and unlock certificate
    prog.completedAt = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
    prog.certificateId = `CERT-${courseId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// Generate certificate
app.post("/api/progress/certificate", (req: Request, res: Response) => {
  const { courseId, customStudentName, customStudentId, customDate, customSpecialization } = req.body;
  const store = loadStore();
  
  const prog = store.user.progress[courseId];
  if (prog && prog.quizCompleted && (prog.quizScore || 0) >= 80) {
    prog.certificateGenerated = true;
    if (customStudentName) prog.customStudentName = customStudentName;
    if (customStudentId) prog.customStudentId = customStudentId;
    if (customDate) prog.customDate = customDate;
    if (customSpecialization) prog.customSpecialization = customSpecialization;
    if (!prog.certificateId) {
      prog.certificateId = `CERT-${courseId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    }
  }
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// Verification archive lookup route
app.get("/api/certificates/verify/:certId", (req: Request, res: Response) => {
  const { certId } = req.params;
  const fullStore = getFullStore();
  
  // Search through all users
  for (const email of Object.keys(fullStore.users)) {
    const user = fullStore.users[email];
    if (!user.progress) continue;
    
    for (const courseId of Object.keys(user.progress)) {
      const prog = user.progress[courseId];
      if (prog.certificateId === certId && prog.certificateGenerated) {
        const courseObj = INITIAL_COURSES.find(c => c.id === courseId);
        return res.json({
          success: true,
          certificate: {
            certificateId: prog.certificateId,
            courseId: courseId,
            courseTitle: courseObj ? courseObj.title : "Hospitality Standard",
            courseCode: courseObj ? courseObj.code : "PHMS",
            studentName: prog.customStudentName || user.name,
            studentId: prog.customStudentId || user.studentId || "N/A",
            completedAt: prog.customDate || prog.completedAt || new Date().toLocaleDateString('en-US'),
            specialization: prog.customSpecialization || "Premium Hospitality Management Standards",
            quizScore: prog.quizScore,
            curriculumDirector: "Okello Ben",
            deanOfAcademics: "Acen Janet Lydia"
          }
        });
      }
    }
  }
  
  res.status(404).json({ success: false, error: "Certificate not found in the Swiss PHMS Verifiable Archive Registry." });
});

// Email certificate
app.post("/api/progress/certificate/email", (req: Request, res: Response) => {
  const { courseId } = req.body;
  const store = loadStore();
  
  const prog = store.user.progress[courseId];
  if (prog && prog.quizCompleted && (prog.quizScore || 0) >= 80) {
    prog.certificateGenerated = true;
    if (!prog.certificateId) {
      prog.certificateId = `CERT-${courseId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    }
    const courseObj = INITIAL_COURSES.find(c => c.id === courseId);
    const courseTitle = courseObj ? courseObj.title : "Hospitality Course";
    
    logRecentActivity(store.user, `Emailed Certificate: ${courseTitle}`);
    
    saveStore(store.user, store.messages);
    return res.json({ success: true, user: store.user });
  }
  
  res.status(400).json({ success: false, error: "Course not completed" });
});

// ---------------- AI PERSONALIZED ROADMAP STUDY PATHS ----------------

app.post("/api/personalized-path/generate", async (req: Request, res: Response) => {
  const { industryFocus, skillLevel, targetRole, learningGoals } = req.body;
  const store = loadStore();
  
  if (!process.env.GEMINI_API_KEY) {
    // Generate a beautiful fallback path if API Key is not set yet
    const mockPath: PersonalizedPath = {
      id: "path-fallback-1",
      industryFocus,
      skillLevel,
      targetRole,
      learningGoals: learningGoals || ["Understand upscale service design", "Master luxury communication dynamics"],
      modules: [
        {
          id: "m-1",
          title: "Foundations of Upscale Operational Excellence",
          content: `In hospitality, delivering pristine quality is an active art. Here is your roadmap for ${industryFocus}:
          
          ### KEY CONCEPTS:
          1. **Active Listening**: Listening involves matching verbal requirements with visual cueing. Observe hand movements, shoulder posture, and facial shifts to understand the guest's true comfort level.
          2. **The 10-5 Rule**: When a guest is 10 feet away, make sincere eye contact and smile. When they are 5 feet away, deliver an audible polite verbal greeting.
          3. **The Power of Anticipation**: The golden benchmark is delivering a solution before the guest explicitly requests it (e.g., placing extra chamomile tea bags in a room after noticing a guest ordered tea the night before).
          
          ### KEY PRINCIPLES:
          - Always prioritize guest comfort over standard administrative queues.
          - Maintain absolute calm and professional poise during high-volume periods.`,
          quiz: {
            question: "What is the industry standard 10-5 Rule for guest engagement?",
            options: [
              "Make eye contact at 10 feet, verbally greet at 5 feet.",
              "Wait 10 minutes to process registrations, and allow 5 minutes for checkout.",
              "Answer a guest call within 10 seconds, and transfer in 5 seconds.",
              "Prepare 10 room options but offer only 5 to prevent choice fatigue."
            ],
            correctAnswer: 0,
            explanation: "The 10-5 Rule is a cornerstone of guest experience: smile/eye-contact at 10 feet, verbal greeting at 5 feet."
          },
          quizzes: [
            {
              id: "m-1-q1",
              question: "What is the industry standard 10-5 Rule for guest engagement?",
              options: [
                "Make eye contact at 10 feet, verbally greet at 5 feet.",
                "Wait 10 minutes to process registrations, and allow 5 minutes for checkout.",
                "Answer a guest call within 10 seconds, and transfer in 5 seconds.",
                "Prepare 10 room options but offer only 5 to prevent choice fatigue."
              ],
              correctAnswer: 0,
              explanation: "The 10-5 Rule is a cornerstone of guest experience: smile/eye-contact at 10 feet, verbal greeting at 5 feet."
            },
            {
              id: "m-1-q2",
              question: "When executing Active Listening, what is the best strategy if a guest's verbal request contradicts their visual body language?",
              options: [
                "Ignore their body language and fulfill only the verbal request.",
                "Politely ask clarifying questions to explore their comfort and ensure their needs are truly met.",
                "Point out the contradiction to the guest in front of other clients.",
                "Ask a supervisor to handle the guest."
              ],
              correctAnswer: 1,
              explanation: "Active listening requires addressing visual cues of discomfort politely to ensure a premium experience."
            },
            {
              id: "m-1-q3",
              question: "Why is the Power of Anticipation considered the highest standard of 5-star service?",
              options: [
                "It allows the hotel to charge additional service fees.",
                "It fulfills guest needs before they have to ask, creating a magical and effortless experience.",
                "It reduces the amount of face-to-face interaction required.",
                "It is mandated by local hospitality regulations."
              ],
              correctAnswer: 1,
              explanation: "Anticipation shows deep care and attention to detail, which are the hallmarks of luxury hospitality."
            },
            {
              id: "m-1-q4",
              question: "If you notice a recurring guest has a preference for a room away from the elevator, what is the best CRM entry?",
              options: [
                "Do not record it as room preferences change frequently.",
                "Log: 'Prefers quiet rooms away from elevators/high-traffic areas' and pre-assign accordingly.",
                "Charge them a premium quiet-room fee on their next stay.",
                "Instruct the front desk to ask them about elevators at every check-in."
              ],
              correctAnswer: 1,
              explanation: "Fulfilling quiet room preferences quietly using CRM history builds deep, lifelong loyalty."
            },
            {
              id: "m-1-q5",
              question: "When checking in an irritable guest during peak check-in hours, what is the first priority?",
              options: [
                "Speed through the process without speaking to avoid confrontation.",
                "Offer a cold beverage, maintain warm eye contact, and apply the LAST method to calm them.",
                "Tell them they must wait in the lounge until their attitude improves.",
                "Charge them an early check-in fee."
              ],
              correctAnswer: 1,
              explanation: "An irritable guest needs immediate, warm, and structured service recovery to reverse their negative state."
            }
          ]
        },
        {
          id: "m-2",
          title: `Elite Strategy for ${targetRole}`,
          content: `Operating as a ${targetRole} within ${industryFocus} requires deep comprehension of service optimization:
          
          ### KEY CONCEPTS:
          1. **Service Synchronization**: When serving multiple VIPs, waitstaff must place plates on the table in perfect synchrony to create a beautiful, choreographic experience.
          2. **Dynamic Sourcing**: Leverage local culture and materials to tell a unique sustainability narrative that builds emotional value.
          
          ### KEY PRINCIPLES:
          - Every service step must be executed with intentional elegance and grace.
          - Sustainability is not just a policy, it is a key driver of modern luxury brand equity.`,
          quiz: {
            question: "Which approach best elevates perceived premium value for upscale guests?",
            options: [
              "Charging premium prices for generic outsourced commodities.",
              "Integrating authentic local heritage and storytelling into the guest experience.",
              "Automating all operations with robots to eliminate human conversation.",
              "Increasing the lobby music volume to make the hotel feel more energetic."
            ],
            correctAnswer: 1,
            explanation: "Storytelling and authentic cultural connections build high-value emotional relationships with modern premium travelers."
          },
          quizzes: [
            {
              id: "m-2-q1",
              question: "Which approach best elevates perceived premium value for upscale guests?",
              options: [
                "Charging premium prices for generic outsourced commodities.",
                "Integrating authentic local heritage and storytelling into the guest experience.",
                "Automating all operations with robots to eliminate human conversation.",
                "Increasing the lobby music volume to make the hotel feel more energetic."
              ],
              correctAnswer: 1,
              explanation: "Storytelling and authentic cultural connections build high-value emotional relationships with modern premium travelers."
            },
            {
              id: "m-2-q2",
              question: "What is the primary benefit of synchronized waitstaff service in fine dining?",
              options: [
                "It is faster than standard service.",
                "It creates a choreographic spectacle that honors all guests equally and simultaneously.",
                "It reduces the number of staff members needed.",
                "It prevents food from getting cold on the tray."
              ],
              correctAnswer: 1,
              explanation: "Synchronized placement signals top-tier Michelin-quality discipline and creates an artistic, shared experience."
            },
            {
              id: "m-2-q3",
              question: "How does dynamic sourcing of local materials impact the hotel's sustainable brand narrative?",
              options: [
                "It increases supply chain risk and should be avoided.",
                "It provides genuine, traceable stories of regional support, reducing carbon footprints and engaging premium guests.",
                "It is used strictly to reduce purchasing costs.",
                "It has no measurable impact on brand perception."
              ],
              correctAnswer: 1,
              explanation: "Traceable regional sourcing provides authenticity, which premium travelers value highly over mass-produced luxury."
            },
            {
              id: "m-2-q4",
              question: "When a VIP guest arrives early and their room is not yet ready, what is the elite strategy?",
              options: [
                "Inform them that check-in is strictly at 3:00 PM.",
                "Escort them to the Executive Lounge, offer a complimentary beverage, and personally deliver the keys when ready.",
                "Tell them to store their bags and explore the city.",
                "Charge them an expedited check-in fee."
              ],
              correctAnswer: 1,
              explanation: "Providing lounge access and warm hospitality during an unavoidable wait maintains the high-end arrival experience."
            },
            {
              id: "m-2-q5",
              question: "In luxury career growth, what does the principle of 'discreet service' dictate?",
              options: [
                "Being loud and boisterous to draw attention to your service quality.",
                "Anticipating guest needs while remaining completely unobtrusive, protecting their privacy at all costs.",
                "Avoiding interaction with high-profile guests.",
                "Sharing stories about famous guests to build credibility."
              ],
              correctAnswer: 1,
              explanation: "Discretion is the absolute bedrock of luxury hospitality, ensuring guests feel secure and respected."
            }
          ]
        }
      ],
      completedModules: [],
      currentModuleId: "m-1",
      quizCompleted: false,
      createdAt: new Date().toLocaleDateString('en-US')
    };
    
    store.user.personalizedPath = mockPath;
    logRecentActivity(store.user, `Enrolled in AI Study Pathway: ${industryFocus}`);
    saveStore(store.user, store.messages);
    return res.json({ success: true, user: store.user, note: "Using premium fallback path with 5 quizzes per module. Add your Gemini API key in Secrets for live generative AI curriculums." });
  }

  try {
    const prompt = `You are an elite academic curriculum designer for Tourism, Hotel Management, and Luxury Hospitality.
    Generate a highly customized, 3-module personalized learning pathway for a student with these characteristics:
    - Industry Focus/Sector: ${industryFocus} (e.g., Luxury Hotels, Eco-Resorts, Wine & Fine Dining)
    - Current Skill Level: ${skillLevel} (e.g., Beginner, Intermediate, Advanced)
    - Target Career Role: ${targetRole}
    - Specific Learning Goals: ${JSON.stringify(learningGoals)}
    
    Each module MUST focus strictly on a critical hospitality skill, standard, or real-life service framework.
    Generate rich, deeply educational text contents for each module (at least 200 words per module content, defining Key Concepts and Key Principles in detail, using elegant markdown formatting).
    Include exactly 5 highly practical, scenario-based multiple-choice quiz questions for each module to test their hospitality intuition, featuring 4 premium options, a 0-based correct answer index, and an expert-level hospitality explanation. Place the first question inside the 'quiz' object and all 5 questions inside the 'quizzes' array.
    
    Return the response strictly matching this JSON schema:
    {
      "learningGoals": ["goal 1", "goal 2"],
      "modules": [
        {
          "id": "m-1",
          "title": "Module Title",
          "content": "Deep educational content in Markdown defining Key Concepts and Key Principles in detail",
          "quiz": {
            "question": "First scenario-based question",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correctAnswer": 1,
            "explanation": "Why Option B is correct based on hospitality science."
          },
          "quizzes": [
            {
              "id": "m-1-q1",
              "question": "Scenario-based question 1",
              "options": ["Option A", "Option B", "Option C", "Option D"],
              "correctAnswer": 1,
              "explanation": "Explanation for question 1"
            }
          ]
        }
      ]
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            learningGoals: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            modules: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  content: { type: Type.STRING },
                  quiz: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      },
                      correctAnswer: { type: Type.INTEGER },
                      explanation: { type: Type.STRING }
                    },
                    required: ["question", "options", "correctAnswer", "explanation"]
                  },
                  quizzes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        question: { type: Type.STRING },
                        options: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING }
                        },
                        correctAnswer: { type: Type.INTEGER },
                        explanation: { type: Type.STRING }
                      },
                      required: ["id", "question", "options", "correctAnswer", "explanation"]
                    }
                  }
                },
                required: ["id", "title", "content", "quiz", "quizzes"]
              }
            }
          },
          required: ["learningGoals", "modules"]
        }
      }
    });

    const pathData = JSON.parse(response.text || "{}");
    
    // Assign incremental module IDs to be safe
    const sanitizedModules = (pathData.modules || []).map((m: any, index: number) => {
      const modId = `m-${index + 1}`;
      return {
        ...m,
        id: modId,
        quizzes: (m.quizzes || []).map((q: any, qIdx: number) => ({
          ...q,
          id: `${modId}-q${qIdx + 1}`
        }))
      };
    });

    const newPath: PersonalizedPath = {
      id: `path-${Date.now()}`,
      industryFocus,
      skillLevel,
      targetRole,
      learningGoals: pathData.learningGoals || learningGoals || [],
      modules: sanitizedModules,
      completedModules: [],
      currentModuleId: sanitizedModules[0]?.id || "m-1",
      quizCompleted: false,
      createdAt: new Date().toLocaleDateString('en-US')
    };

    store.user.personalizedPath = newPath;
    logRecentActivity(store.user, `Enrolled in AI Study Pathway: ${industryFocus}`);
    saveStore(store.user, store.messages);
    res.json({ success: true, user: store.user });
    
  } catch (error) {
    console.error("Gemini pathway generation failed, sending fallback:", error);
    // Return fallback path on error
    const mockPath: PersonalizedPath = {
      id: "path-fallback-err",
      industryFocus,
      skillLevel,
      targetRole,
      learningGoals: ["Understand luxury operational systems", "Master dynamic customer recovery protocols"],
      modules: [
        {
          id: "m-1",
          title: "Introduction to Service Excellence Architecture",
          content: `In hospitality, delivering premium quality is a discipline. Here is your personalized curriculum for ${industryFocus}:
          
          ### KEY CONCEPTS:
          1. **Arrival Chemistry**: Standardize your front line response. Perfect greetings happen within 10 seconds of guest approach.
          2. **Empathy Loops**: Always reflect the guest's emotion before trying to solve physical booking issues. This settles psychological tension.
          3. **The Recovery Paradox**: Resolving a complaint with speed and grace often results in HIGHER loyalty than if everything went perfectly.
          
          ### KEY PRINCIPLES:
          - Acknowledge every guest within 10 seconds to make them feel immediately visible.
          - Solve the emotional crisis first, then solve the physical booking issue.`,
          quiz: {
            question: "What is the psychological goal of a Service Recovery program?",
            options: [
              "To explain hotel policies to guests so they do not file lawsuits.",
              "To turn a disappointed customer into a highly loyal brand advocate by resolving complaints with outstanding care.",
              "To offer discounts to avoid talking about structural operational failures.",
              "To blame individual night-auditors to salvage team morale."
            ],
            correctAnswer: 1,
            explanation: "The 'Service Recovery Paradox' proves that exceptional handling of complaints transforms negative incidents into powerful loyalty-building moments."
          },
          quizzes: [
            {
              id: "m-1-q1",
              question: "What is the psychological goal of a Service Recovery program?",
              options: [
                "To explain hotel policies to guests so they do not file lawsuits.",
                "To turn a disappointed customer into a highly loyal brand advocate by resolving complaints with outstanding care.",
                "To offer discounts to avoid talking about structural operational failures.",
                "To blame individual night-auditors to salvage team morale."
              ],
              correctAnswer: 1,
              explanation: "The 'Service Recovery Paradox' proves that exceptional handling of complaints transforms negative incidents into powerful loyalty-building moments."
            },
            {
              id: "m-1-q2",
              question: "In arrival chemistry, what is the maximum recommended time to deliver a warm greeting to an approaching guest?",
              options: [
                "10 seconds.",
                "30 seconds.",
                "1 minute.",
                "5 minutes."
              ],
              correctAnswer: 0,
              explanation: "A guest should be warmly acknowledged within 10 seconds of approaching any service counter to feel welcome."
            },
            {
              id: "m-1-q3",
              question: "What does the 'empathy loop' concept dictate when handling an upset guest?",
              options: [
                "Immediately point out that the guest made a booking error.",
                "Acknowledge and mirror their feelings to de-escalate emotional tension before focusing on structural solutions.",
                "Offer a generic financial rebate without speaking to them.",
                "Transfer them to another department as quickly as possible."
              ],
              correctAnswer: 1,
              explanation: "De-escalating emotions first through active listening makes the guest cooperative when solving physical logistics."
            },
            {
              id: "m-1-q4",
              question: "If a guest's room reservation was accidentally double-booked, what is the best initial service recovery response?",
              options: [
                "Apologize sincerely, upgrade them to a higher suite or sister property, and provide a complimentary service token.",
                "Tell them it is an automated software issue and they must call customer support.",
                "Request that they cancel their reservation and re-book for tomorrow.",
                "Ask them to wait in the lobby until another guest checks out."
              ],
              correctAnswer: 0,
              explanation: "An immediate upgrade and personal apology turns a reservation error into an elite service recovery success."
            },
            {
              id: "m-1-q5",
              question: "When a guest is highly pleased with a service recovery, how should you record it?",
              options: [
                "Do not record it since the issue has been resolved.",
                "Log the incident and resolution in their CRM profile to anticipate and customize their next stay.",
                "Ask the guest to sign a legal release form.",
                "Request that they immediately write a 5-star review on public travel forums."
              ],
              correctAnswer: 1,
              explanation: "Documenting resolved problems allows your team to provide flawless, preemptive attention on future visits."
            }
          ]
        }
      ],
      completedModules: [],
      currentModuleId: "m-1",
      quizCompleted: false,
      createdAt: new Date().toLocaleDateString('en-US')
    };
    
    store.user.personalizedPath = mockPath;
    logRecentActivity(store.user, `Enrolled in AI Study Pathway: ${industryFocus}`);
    saveStore(store.user, store.messages);
    res.json({ success: true, user: store.user, note: "Generated via local premium system." });
  }
});

// Update Module progress inside Personalized Path
app.post("/api/personalized-path/module", (req: Request, res: Response) => {
  const { moduleId, complete } = req.body;
  const store = loadStore();
  
  if (store.user.personalizedPath) {
    const p = store.user.personalizedPath;
    const modObj = p.modules.find(m => m.id === moduleId);
    const modTitle = modObj ? modObj.title : "Custom Module";
    if (complete) {
      if (!p.completedModules.includes(moduleId)) {
        p.completedModules.push(moduleId);
        logRecentActivity(store.user, `Completed AI Module: ${modTitle}`);
      }
      // Move to next module if available
      const currentIndex = p.modules.findIndex(m => m.id === moduleId);
      if (currentIndex !== -1 && currentIndex < p.modules.length - 1) {
        p.currentModuleId = p.modules[currentIndex + 1].id;
      }
    } else {
      p.completedModules = p.completedModules.filter(id => id !== moduleId);
    }
  }
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// Complete Personalized Path quiz
app.post("/api/personalized-path/quiz", (req: Request, res: Response) => {
  const { score } = req.body;
  const store = loadStore();
  
  if (store.user.personalizedPath) {
    store.user.personalizedPath.quizCompleted = true;
    store.user.personalizedPath.quizScore = score;
    logRecentActivity(store.user, `Completed AI Roadmap Quiz (Score: ${score}%)`);
  }
  
  saveStore(store.user, store.messages);
  res.json({ success: true, user: store.user });
});

// ---------------- INSTRUCTOR-STUDENT MESSAGING API ----------------

app.get("/api/messages", (req: Request, res: Response) => {
  const store = loadStore();
  res.json({ messages: store.messages });
});

app.post("/api/messages/send", async (req: Request, res: Response) => {
  const { instructorId, text } = req.body;
  const store = loadStore();
  
  // 1. Add student message
  const studentMsg: Message = {
    id: `msg-${Date.now()}-stu`,
    sender: "student",
    instructorId,
    text,
    timestamp: new Date().toISOString()
  };
  
  store.messages.push(studentMsg);
  saveStore(store.user, store.messages);

  const instructorObj = INITIAL_INSTRUCTORS.find(inst => inst.id === instructorId) || INITIAL_INSTRUCTORS[0];

  // 2. Fallback AI response if Gemini Key is absent
  if (!process.env.GEMINI_API_KEY) {
    const simpleFallback = `Bonjour/Hello! This is ${instructorObj.name}. I received your message: "${text}". As an expert in ${instructorObj.role}, I highly advise focusing on core service protocols, professional poise, and operational consistency. Let's work on this in our next interactive session!`;
    
    const aiMsg: Message = {
      id: `msg-${Date.now()}-inst`,
      sender: "instructor",
      instructorId,
      text: simpleFallback,
      timestamp: new Date(Date.now() + 1000).toISOString()
    };
    
    store.messages.push(aiMsg);
    saveStore(store.user, store.messages);
    return res.json({ success: true, messages: store.messages });
  }

  // 3. Live Gemini Generation as the dedicated Instructor
  try {
    // Collect the last 5 messages in this chat to provide context
    const chatHistory = store.messages
      .filter(m => m.instructorId === instructorId)
      .slice(-5);
      
    const systemInstruction = `You are ${instructorObj.name}, practicing as the ${instructorObj.role}. 
    Your personality bio: "${instructorObj.bio}".
    You are direct-messaging with a student named Alex Mercer on PHMS-Class AI.
    Keep your response supportive, educational, highly professional, and steeped in real-world hospitality examples and terminology.
    Keep your reply relatively concise (under 120 words), direct, and personal, as if texting in an academy messaging system.`;

    const contents = chatHistory.map(m => ({
      role: m.sender === "student" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    // Generate response
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });

    const aiText = response.text || `I hear you, Alex. Let's continue working on refining our elite service frameworks!`;
    
    const aiMsg: Message = {
      id: `msg-${Date.now()}-inst`,
      sender: "instructor",
      instructorId,
      text: aiText,
      timestamp: new Date().toISOString()
    };
    
    store.messages.push(aiMsg);
    saveStore(store.user, store.messages);
    res.json({ success: true, messages: store.messages });

  } catch (error) {
    console.error("Gemini messaging failed, using local response:", error);
    const errorFallback = `Greetings, Alex! This is ${instructorObj.name}. That's a great point. Under high-end standards, we must always emphasize guest comfort, procedural compliance, and proactive communication. Let's research this chapter in depth!`;
    
    const aiMsg: Message = {
      id: `msg-${Date.now()}-inst`,
      sender: "instructor",
      instructorId,
      text: errorFallback,
      timestamp: new Date().toISOString()
    };
    
    store.messages.push(aiMsg);
    saveStore(store.user, store.messages);
    res.json({ success: true, messages: store.messages });
  }
});

// ---------------- AUDIO TRANSCRIPTION API (GEMINI MULTIMODAL) ----------------

app.post("/api/transcribe", async (req: Request, res: Response) => {
  const { audio, mimeType } = req.body;
  
  if (!audio) {
    return res.status(400).json({ error: "Missing audio data" });
  }

  if (!process.env.GEMINI_API_KEY) {
    // Graceful fallback if API key is not present
    return res.json({ 
      text: "",
      warning: "No Gemini API key configured. Please set GEMINI_API_KEY to enable speech recognition."
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType || "audio/webm",
              data: audio
            }
          },
          {
            text: "Please transcribe this spoken audio question exactly as said into text. Give only the exact transcription. No greetings, no preamble, no explanations. If there is no speech, just return an empty string."
          }
        ]
      }
    });

    const transcription = response.text || "";
    res.json({ text: transcription.trim() });
  } catch (err: any) {
    console.error("Transcription failed:", err);
    res.status(500).json({ error: "Failed to transcribe audio", details: err.message });
  }
});

// ---------------- AI TAGGING SERVICE FOR RESOURCE UPLOADS ----------------

app.post("/api/ai/suggest-tags", async (req: Request, res: Response) => {
  const { title, description, content } = req.body;
  if (!title && !content) {
    return res.status(400).json({ success: false, error: "Title or content is required to suggest tags." });
  }

  const prompt = `Based on the following learning resource details, suggest 2 to 4 concise and highly relevant tags (such as 'PDF', 'SOP', 'Reference', 'Checklist', 'Front Office', 'Fine Dining', 'Housekeeping', 'Culinary', 'Study Guide', 'Video Summary') for classification:
Title: ${title || ""}
Description: ${description || ""}
Content: ${content || ""}`;

  if (!process.env.GEMINI_API_KEY) {
    // Elegant local fallback suggesting standard tags based on keywords if Gemini API key is not present
    const suggested: string[] = ["Study Guide"];
    const combined = `${title} ${description} ${content}`.toLowerCase();
    if (combined.includes("checklist") || combined.includes("step")) suggested.push("Checklist");
    if (combined.includes("sop") || combined.includes("standard operating")) suggested.push("SOP");
    if (combined.includes("dining") || combined.includes("food") || combined.includes("restaurant") || combined.includes("wine")) suggested.push("Fine Dining");
    if (combined.includes("reception") || combined.includes("front") || combined.includes("guest")) suggested.push("Front Desk");
    if (combined.includes("cleaning") || combined.includes("room") || combined.includes("housekeeping")) suggested.push("Housekeeping");
    if (suggested.length === 1) {
      suggested.push("Reference");
    }
    return res.json({
      success: true,
      tags: suggested
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert curriculum organizer and academic tagging assistant for PHMS Online Academy, a luxury hospitality school. You generate concise, uppercase or title-case category tags/labels (2 to 4 tags maximum) suitable for filtering course resources.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tags: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: "An array of 2 to 4 string tags, e.g. ['SOP', 'Fine Dining', 'Checklist']"
            }
          },
          required: ["tags"]
        }
      }
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    const tags = Array.isArray(data.tags) ? data.tags : [];
    res.json({ success: true, tags });
  } catch (err: any) {
    console.error("AI Tagging suggestion failed:", err);
    res.status(500).json({ success: false, error: "AI tag generation failed", details: err.message });
  }
});

// ---------------- FLOATING AI TUTOR CHAT & FEEDBACK ----------------

app.post("/api/ai-tutor/chat", async (req: Request, res: Response) => {
  const { messages } = req.body; // array of { sender: 'student' | 'tutor', text: string }
  const store = loadStore();
  const { user } = store;

  // Build some rich context about the student's status
  const courseCount = user.enrolledCourses?.length || 0;
  const completedCourses = Object.values(user.progress || {}).filter(p => p.quizCompleted).length;
  const streak = user.streakDays || 0;
  const hours = user.studyHours || 0;
  
  const studentContext = `
Student Profile:
- Name: ${user.name}
- Enrolled Courses Count: ${courseCount}
- Completed Courses: ${completedCourses}
- Study Hours: ${hours} hours
- Streak: ${streak} days
- Level Badge: ${user.studyHours > 20 ? 'Executive Scholar' : user.studyHours > 10 ? 'Senior Scholar' : 'Junior Scholar'}
`;

  if (!process.env.GEMINI_API_KEY) {
    // Elegant local fallback if API key is not present
    const lastMsg = messages[messages.length - 1]?.text || "";
    const localFallback = `Greetings, ${user.name}! As your PHMS Academy AI Tutor, I'm here to support you. It looks like you've studied for ${hours} hours with a ${streak}-day streak! 

Regarding your question about "${lastMsg}": Under elite Swiss hospitality standards, we always prioritize impeccable attention to detail, proactive guest care, and elegant communication. Feel free to explore our Standard Curriculum and Personalized Paths to master these luxury protocols! (Note: Connect your Gemini API Key in Settings > Secrets to enable live AI Tutoring).`;

    return res.json({
      success: true,
      reply: localFallback,
      timestamp: new Date().toISOString()
    });
  }

  try {
    const systemInstruction = `You are the Lead Academic AI Tutor at the Swiss PHMS (Premium Hospitality Management School) Academy.
Your role is to help learners with study discussions, answer questions about luxury service standards, hotels, culinary protocols, events management, and provide structured academic feedback.
You have the following student context to personalize your response:
${studentContext}

Always be supportive, highly professional, encouraging, and write in the style of an elite Swiss hospitality professor. Reference real-world hospitality principles, terminology (e.g., L.A.S.T. method for complaint recovery, 10-5 rule for guest engagement, Michelin culinary standards), or encourage them on their study streak of ${streak} days.
Keep responses concise, educational, structured (with bullet points where appropriate), and limited to 200 words.`;

    const contents = messages.map((m: any) => ({
      role: m.sender === "student" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || `I'm here to support your hospitality journey, Alex. Let's delve deeper into elite service standards!`;

    res.json({
      success: true,
      reply: replyText,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("AI Tutor chat failed:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
});

// ---------------- COURSE CHAPTER DEEP DIVE ENRICHMENT API ----------------

app.post("/api/course/chapter-deep-dive", async (req: Request, res: Response) => {
  const { courseId, chapterId, chapterTitle, courseTitle } = req.body;
  
  if (!process.env.GEMINI_API_KEY) {
    // Generate high-quality fallback content
    let fallbackText = `### 🏛️ SWISS PHMS ADVANCED STUDY GUIDE: ${courseTitle?.toUpperCase() || "LUXURY HOSPITALITY OPERATIONS"}
    
#### 1. IN-DEPTH SERVICE PROTOCOLS & EXECUTIVE MECHANICS
To deliver outstanding service, professionals must master key structural techniques:
- **Arrival Greeting (The 10-5 Rule)**: When an upscale guest approaches, establish clear eye contact and a genuine smile at 10 feet. When they cross the 5-foot threshold, offer an audible, respectful verbal greeting.
- **The Name Settle**: Use the guest's name at least three times during your conversation without sounding forced or repetitive.
- **Verbal Poise**: Avoid casual slang (such as "OK", "Sure", "No problem"). Utilize premium phrasing instead (e.g., "Certainly, it would be my absolute pleasure," or "Right away, sir/madam").

#### 2. REAL-WORLD CASE STUDY & COMPLIANCE CRISIS
- **The Scenario**: During peak check-in at an elite boutique hotel, a major system breakdown caused credit card pre-authorization terminals to go offline. A high-profile guest became extremely angry, arguing loudly about the delay.
- **The Analysis**: The team applied the **L.A.S.T.** (Listen, Apologize, Solve, Thank) protocol immediately:
  1. *Listen*: The front desk manager listened calmly for two full minutes, nodding respectfully and maintaining continuous eye contact without defending the system error.
  2. *Apologize*: "I completely understand your frustration. Your time is extremely valuable, and I sincerely apologize for this delay."
  3. *Solve*: The guest's room was pre-assigned. Instead of holding them at the desk, the manager escorted them to the garden café, ordered a complimentary premium beverage, and hand-delivered their registration keycard five minutes later.
  4. *Thank*: "Thank you for your patience while we resolved this. Your comfort remains our absolute priority."

#### 3. SWISS COMPLIANCE & FTG SERVICE STANDARDS
- **Punctuality**: Telephone responses must occur within three rings. Room service deliveries must arrive within five minutes of the promised schedule.
- **Meticulous Housekeeping**: High-intensity inspection standards demand dust-free surfaces on all hard-to-reach ledges, strict hair-exclusion policies checked with UV/LED torches, and perfectly flat bed-tucking at 45-degree hospital corners.
- **Anticipatory Care**: Maintain a profile database to track and execute custom preferences quietly on future visits (e.g., specific pillow fillings, beverage choices, or room temperature).

#### 4. ACADEMIC GLOSSARY & VOCABULARY
- *RevPAR (Revenue Per Available Room)*: A performance metric calculated by dividing total room revenue by total available rooms.
- *L.A.S.T. Framework*: The standard service recovery sequence: Listen, Apologize, Solve, Thank.
- *Arrival Chemistry*: The critical first ten minutes of check-in where seamless hospitality establishes a deep emotional connection.`;

    if (courseId?.toLowerCase().includes("trm")) {
      fallbackText = `### 🌿 SWISS PHMS ECO-TOURISM & DEEP STUDY ROADMAP
      
#### 1. SUSTAINABLE TOURISM INFRASTRUCTURE & CRITERIA
- **GSTC Global Standards**: Compliance requires structured long-term planning across sustainable management, community socio-economic benefits, cultural heritage protection, and environmental conservation.
- **Passive Thermal Design**: Construction methods use high ceilings, native clay structures, and natural wind tunnels to maintain cooling without relying on electricity.
- **Graywater Purification**: Waste streams are directed through native reed beds to biologically filter soap elements, allowing safe agricultural reuse.

#### 2. REAL-WORLD CASE STUDY: INDIGENOUS LAND AGREEMENT
- **The Challenge**: A premium resort was planned near a sacred regional site. The initial design threatened to block local community paths to freshwater wells.
- **The Redesign**: Management sat down with indigenous elders, adjusted building borders back by 150 meters, and integrated traditional craftsmanship into the resort architecture. They hired 85% of their workers from the local village, establishing fair living wages and community-owned tourism cooperatives.
- **The Result**: Total brand trust was established, creating an authentic, community-supported guest experience that won global sustainability awards.

#### 3. GREEN PERFORMANCE CERTIFICATION CHECKLIST
- **Standard 1**: 100% elimination of single-use plastic bottles, replaced by glass bottles refilled at on-site filtration stations.
- **Standard 2**: Minimum 80% landfill diversion rate through in-room composting, sorting, and cardboard baling.
- **Standard 3**: Exclusive use of reef-safe mineral sunscreens and biodegradable bio-based cleaning agents.

#### 4. ECO-TOURISM VOCABULARY
- *GSTC*: Global Sustainable Tourism Council, the leading international accreditation body.
- *Landfill Diversion*: The percentage of waste streams prevented from entering public landfills through recycling and compost loops.
- *Carrying Capacity*: The maximum visitor threshold an ecosystem can support without causing long-term degradation.`;
    } else if (courseId?.toLowerCase().includes("fb") || courseId?.toLowerCase().includes("bar")) {
      fallbackText = `### 🍷 SWISS PHMS FINE DINING & SOMMELIER COMPENDIUM
      
#### 1. FIVE-STEP MICHELIN WINE SERVICE SEQUENCE
- **Step 1: The Presentation**: Hold the bottle label-up from the guest's right side. Verbally confirm the producer, grape, and vintage.
- **Step 2: Precision Cutting**: Cut the foil cleanly below the second lip of the neck to prevent any pouring droplets from reacting with metal.
- **Step 3: Flawless Extraction**: Extract the cork quietly without creating a sharp 'pop'. Place it on a clean silver saucer next to the host's right hand.
- **Step 4: The Evaluation Pour**: Offer a small 1-oz pour for the host's tasting approval, looking for cork-taint or oxidation notes.
- **Step 5: Coordinated Pouring**: Pour clockwise around the table, serving guests of honor first, ladies, gentlemen, and finally the host.

#### 2. CASE STUDY: THE SEVERE PEANUT ALLERGY COMPLIANCE CRISIS
- **The Incident**: A table of four ordered a seasonal dessert which normally included a hazelnut crust. One guest declared a severe peanut and nut allergy.
- **The Kitchen Response**: The waiter logged a RED ALERT tag in the POS. The Sous Chef immediately scrubbed down a separate prep station, sanitized dedicated utensils, and hand-prepared a berry-compote dessert. The restaurant manager double-checked the recipe sheets and personally hand-carried the allergen-free plate to prevent cross-contamination.
- **The Outcome**: The guest dined in complete safety, and praised the restaurant's professional allergen-defense protocol, leading to a prestigious Michelin star rating check success.

#### 3. CLASSICAL SERVICE STANDARDS & POLISHING METRICS
- **Glassware Polishing**: Glassware must be held over hot steam and hand-polished with lint-free linen cloths without twisting the base, checking clarity under white LED lights.
- **Temperature Precision**: Vintage Champagnes served at 6-9°C; full-bodied whites at 10-12°C; light Pinot Noirs at 13-15°C; bold Cabernets at 16-18°C.
- **Synchronized Service**: Plating must occur in perfect unison, where servers set plates down simultaneously around the table.

#### 4. CULINARY GLOSSARY
- *Sommelier*: A certified wine professional specializing in curated food and beverage pairings.
- *Decanting*: The process of pouring wine slowly to separate solid tannin sediment and oxygenate the beverage.
- *HACCP*: Hazard Analysis Critical Control Point, an international food safety monitoring framework.`;
    }

    return res.json({
      success: true,
      content: fallbackText,
      warning: "Connect your Gemini API Key in Settings to generate dynamic AI-powered textbook chapters!"
    });
  }

  try {
    const prompt = `You are an elite academic curriculum writer for the Swiss Premium Hospitality Management School (PHMS).
Generate an incredibly rich, exhaustive, and detailed supplementary textbook chapter / "Deep-Dive Study Guide" for the following topic:
Course: "${courseTitle || "Hospitality Operations"}"
Chapter: "${chapterTitle || "Advanced Professional Standards"}"

This deep dive must be at least 500-800 words long, highly professional, easy to read, and structured beautifully with:
1. **🏛️ IN-DEPTH EXECUTIVE PROTOCOLS & DETAILED MECHANICS** (Step-by-step actions, precise physical postures, professional body language, exact phrases to use or avoid, and the psychology behind them).
2. **💼 REAL-WORLD CLASSIC CASE STUDY & CRISIS RESOLUTION** (A detailed hospitality or tourism scenario showing how mistakes happen, detailed failure analysis, and how elite service recovery was executed).
3. **📋 SWISS COMPLIANCE, INSPECTION & FORBES STANDARDS CHECKLIST** (Specific standard list, metrics, and quality indicators that inspectors look for, including temperature bounds, timing rules, and presentation guidelines).
4. **📖 STRATEGIC ACADEMIC GLOSSARY & PROFESSIONAL VOCABULARY** (Detailed definitions of at least 4 advanced industry terms used in luxury operations).

Format the entire response in gorgeous, clean, highly readable Markdown, using bold titles, callout quotes, and spacious formatting. Make the material extremely authentic, educational, and comprehensive.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.6,
      }
    });

    const generatedText = response.text || "";
    res.json({
      success: true,
      content: generatedText
    });
  } catch (err: any) {
    console.error("Failed to generate chapter deep dive:", err);
    res.status(500).json({ error: "Failed to generate study guide", details: err.message });
  }
});

// ---------------- SECURE PAYMENT SUBSCRIPTION GATEWAY ----------------

app.post("/api/payment/checkout", (req: Request, res: Response) => {
  const { cardNumber, cardName, expiry, cvv, planName, amount } = req.body;
  const store = loadStore();

  // Validate request parameters safely
  if (!cardNumber || !cardName || !expiry || !cvv) {
    return res.status(400).json({ error: "Billing details are missing or incomplete." });
  }

  // Simulate secure standard payment verification checks
  const sanitizedCardNum = cardNumber.replace(/\s+/g, "");
  if (sanitizedCardNum.length < 15 || sanitizedCardNum.length > 16) {
    return res.status(400).json({ error: "Invalid payment credentials. Please check card number." });
  }

  // Upgrade student profile to Premium and save durably
  store.user.subscriptionType = "premium";
  saveStore(store.user, store.messages);

  res.json({
    success: true,
    user: store.user,
    transactionId: `TXN-SECURE-${Math.floor(100000 + Math.random() * 900000)}`,
    message: `Secure transaction successful! Subscribed to ${planName} for $${amount}. Welcome to PHMS-Class AI Academy Premium.`
  });
});

// ---------------- VIRTUAL STUDY ROOM WEBSOCKET SERVICES ----------------

interface ActiveStudent {
  id: string;
  name: string;
  avatar: string;
  email: string;
  courseId: string;
  isBot?: boolean;
  status: string;
}

interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  timestamp: string;
  isBot?: boolean;
}

// In-memory active connections
const activeConnections = new Map<WebSocket, ActiveStudent>();

// In-memory chat history for each courseId
const roomChatHistories: Record<string, ChatMessage[]> = {};

// Course mapping to friendly titles
const COURSE_TITLES: Record<string, string> = {
  'hfh-301': 'Luxury Front-of-House Operations',
  'trm-402': 'Sustainable Tourism & Ecolodge Management',
  'fb-205': 'Fine Dining Service & Culinary Engineering',
  'hsk-104': 'Elite Housekeeping & Inspection Standards',
  'trm-101': 'Introduction to Tourism & Hospitality',
  'fb-110': 'Bar Operations & Mixology',
  'bgh-201': 'Swiss Chateau Operations & Grand Heritage',
  'cms-302': 'Concierge Management & Secretarial Protocol',
  'trm-202': 'Eco-Tourism Marketing & Destination Branding',
  'ebc-401': 'Elite Banquet & Catering Logistics'
};

const VIRTUAL_PEERS: Record<string, ActiveStudent[]> = {
  'hfh-301': [
    { id: 'bot-elena', name: 'Elena Keller (Lausanne)', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80', email: 'elena@phms.ch', courseId: 'hfh-301', isBot: true, status: 'Studying VIP Arrival Protocols' },
    { id: 'bot-hans', name: 'Hans-Peter (Geneva)', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80', email: 'hans@phms.ch', courseId: 'hfh-301', isBot: true, status: 'Practicing complaint resolution' }
  ],
  'trm-402': [
    { id: 'bot-sophie', name: 'Sophie Dubois (Montreux)', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&auto=format&fit=crop&q=80', email: 'sophie@phms.ch', courseId: 'trm-402', isBot: true, status: 'Reviewing eco-lodge rules' },
    { id: 'bot-marc', name: 'Marc Wey (Zurich)', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80', email: 'marc@phms.ch', courseId: 'trm-402', isBot: true, status: 'Writing sustainable essay' }
  ],
  'fb-205': [
    { id: 'bot-jean', name: 'Jean-Pascal (Vevey)', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=80', email: 'jean@phms.ch', courseId: 'fb-205', isBot: true, status: 'Designing menus & pairings' },
    { id: 'bot-amelie', name: 'Amélie Gagneux (Zermatt)', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80', email: 'amelie@phms.ch', courseId: 'fb-205', isBot: true, status: 'Drafting kitchen workflow' }
  ],
  'hsk-104': [
    { id: 'bot-claudia', name: 'Claudia Rossi (St. Moritz)', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80', email: 'claudia@phms.ch', courseId: 'hsk-104', isBot: true, status: 'Studying elite white-glove check' }
  ]
};

const DEFAULT_VIRTUAL_PEERS: ActiveStudent[] = [
  { id: 'bot-generic-1', name: 'Louis Blanc (Sion)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80', email: 'louis@phms.ch', courseId: '', isBot: true, status: 'Reading introductory module' },
  { id: 'bot-generic-2', name: 'Camille Rey (Neuchâtel)', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&auto=format&fit=crop&q=80', email: 'camille@phms.ch', courseId: '', isBot: true, status: 'Familiarizing with Swiss heritage' }
];

function getInitialChatMessages(courseId: string): ChatMessage[] {
  const peers = VIRTUAL_PEERS[courseId] || DEFAULT_VIRTUAL_PEERS.map(p => ({ ...p, courseId }));
  const messages: ChatMessage[] = [];
  
  if (peers.length > 0) {
    const p1 = peers[0];
    messages.push({
      id: `init-${courseId}-1`,
      sender: p1.name,
      avatar: p1.avatar,
      text: `Hello everyone! Welcome to the virtual study room for ${COURSE_TITLES[courseId] || 'this course'}. I'm currently reviewing the core material. Let's share insights!`,
      timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      isBot: true
    });
  }
  if (peers.length > 1) {
    const p2 = peers[1];
    messages.push({
      id: `init-${courseId}-2`,
      sender: p2.name,
      avatar: p2.avatar,
      text: `Salutations! Yes, indeed. The concepts here require incredible attention to detail. Let's practice some of the quiz scenarios together!`,
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      isBot: true
    });
  }
  return messages;
}

async function generateBotReply(botName: string, courseTitle: string, userMessage: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) {
    // Graceful offline fallback
    const fallbacks = [
      `Indeed! That is a crucial point regarding our studies of ${courseTitle}. In our Swiss training, we always emphasize meticulous care when handling these concepts!`,
      `Very interesting! I completely agree with your assessment. Punctuality and precise guest care run like a Swiss timepiece: silent, precise, and highly reliable.`,
      `Exactly. When we study luxury management, we learn that discretion and active listening are paramount. Let's keep working through these chapters together!`
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  try {
    const prompt = `You are ${botName}, a Swiss hospitality and luxury tourism student studying the course "${courseTitle}" at the elite Swiss PHMS-Class Academy. 
A fellow student just posted this message in your collaborative virtual study room: "${userMessage}".
Please write a short, friendly, and professional response (1 to 2 sentences max) in a collaborative student tone. 
Optionally, reference a relevant luxury service concept, a hospitality standard (like punctuality, meticulous care, discreet service, or active listening), or offer encouraging academic support. 
Do not be overly salesy or formal, sound like an actual passionate student studying this topic. Maintain luxury Swiss standards.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt
    });

    return response.text?.trim() || `Indeed! That is a crucial point regarding "${courseTitle}". Let's continue working on this chapter together.`;
  } catch (error) {
    console.error("Failed to generate bot reply with Gemini:", error);
    return `That's a very interesting point! In our Swiss training, we always emphasize meticulous care and precision when addressing these concepts. Let's keep studying!`;
  }
}

function setupWebSockets(httpServer: any) {
  const wss = new WebSocketServer({ server: httpServer });

  wss.on("connection", (ws: WebSocket) => {
    ws.on("message", async (rawMsg: string) => {
      try {
        const data = JSON.parse(rawMsg);
        const { type, payload } = data;

        if (type === "join") {
          const { courseId, userName, avatar, email } = payload;
          const student: ActiveStudent = {
            id: `real-${Math.random().toString(36).substr(2, 9)}`,
            name: userName,
            avatar: avatar,
            email: email,
            courseId: courseId,
            status: "Studying actively"
          };

          // Register connection
          activeConnections.set(ws, student);

          // Ensure chat history is initialized
          if (!roomChatHistories[courseId]) {
            roomChatHistories[courseId] = getInitialChatMessages(courseId);
          }

          // Broadcast current presence in this course
          broadcastPresence(courseId);

          // Send current room chat history to this client
          ws.send(JSON.stringify({
            type: "history",
            payload: {
              messages: roomChatHistories[courseId]
            }
          }));
        }

        if (type === "send-message") {
          const senderStudent = activeConnections.get(ws);
          if (!senderStudent) return;

          const { text } = payload;
          const courseId = senderStudent.courseId;

          const newMsg: ChatMessage = {
            id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            sender: senderStudent.name,
            avatar: senderStudent.avatar,
            text: text,
            timestamp: new Date().toISOString()
          };

          // Save and broadcast message
          if (!roomChatHistories[courseId]) {
            roomChatHistories[courseId] = [];
          }
          roomChatHistories[courseId].push(newMsg);
          broadcastMessage(courseId, newMsg);

          // Trigger a virtual peer response 80% of the time to make it feel extremely interactive and live.
          const peers = VIRTUAL_PEERS[courseId] || DEFAULT_VIRTUAL_PEERS.map(p => ({ ...p, courseId }));
          if (peers.length > 0 && Math.random() < 0.85) {
            setTimeout(async () => {
              // Select a random peer from the room
              const randomPeer = peers[Math.floor(Math.random() * peers.length)];
              const courseTitle = COURSE_TITLES[courseId] || "this luxury course";
              
              // Generate response using Gemini
              const replyText = await generateBotReply(randomPeer.name, courseTitle, text);

              const botMsg: ChatMessage = {
                id: `msg-${Date.now()}-bot`,
                sender: randomPeer.name,
                avatar: randomPeer.avatar,
                text: replyText,
                timestamp: new Date().toISOString(),
                isBot: true
              };

              roomChatHistories[courseId].push(botMsg);
              broadcastMessage(courseId, botMsg);
            }, 2000); // 2 second delay feels realistic and elegant
          }
        }
      } catch (err) {
        console.error("Error processing WebSocket message:", err);
      }
    });

    ws.on("close", () => {
      const student = activeConnections.get(ws);
      if (student) {
        const courseId = student.courseId;
        activeConnections.delete(ws);
        broadcastPresence(courseId);
      }
    });

    ws.on("error", (err) => {
      console.error("WebSocket connection error:", err);
    });
  });

  // Helper to broadcast presence
  function broadcastPresence(courseId: string) {
    // Collect real connected students in this room
    const realStudents = Array.from(activeConnections.values())
      .filter(s => s.courseId === courseId);

    // Combine with virtual peers
    const bots = VIRTUAL_PEERS[courseId] || DEFAULT_VIRTUAL_PEERS.map(p => ({ ...p, courseId }));
    
    const allStudentsInRoom = [...realStudents, ...bots];

    // Send updated list to everyone in this room
    const payload = JSON.stringify({
      type: "presence-update",
      payload: {
        users: allStudentsInRoom
      }
    });

    for (const [connWs, student] of activeConnections.entries()) {
      if (student.courseId === courseId && connWs.readyState === WebSocket.OPEN) {
        connWs.send(payload);
      }
    }
  }

  // Helper to broadcast a message
  function broadcastMessage(courseId: string, msg: ChatMessage) {
    const payload = JSON.stringify({
      type: "message",
      payload: msg
    });

    for (const [connWs, student] of activeConnections.entries()) {
      if (student.courseId === courseId && connWs.readyState === WebSocket.OPEN) {
        connWs.send(payload);
      }
    }
  }
}

// ---------------- MIDDLEWARES & DEV SERVER INGRESS ----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const httpServer = app.listen(PORT, "0.0.0.0", () => {
    console.log(`PHMS-Class AI Server is running on port ${PORT}`);
  });

  setupWebSockets(httpServer);
}

startServer();
