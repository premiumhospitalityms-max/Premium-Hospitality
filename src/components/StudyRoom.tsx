import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  Users, 
  MessageSquare, 
  Sparkles, 
  BookOpen, 
  Award, 
  ChevronRight, 
  X, 
  Hash, 
  Info, 
  CheckSquare, 
  Lightbulb,
  CornerDownRight,
  Flame
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Course, UserState } from "../types";

interface StudyRoomProps {
  courses: Course[];
  user: UserState;
}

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

// Swiss Fellow Specialties for the Profile Cards
const PEER_DETAILS: Record<string, { location: string; specialty: string; quote: string; progress: string }> = {
  'Elena Keller (Lausanne)': {
    location: "Lausanne, Switzerland",
    specialty: "VIP Arrival Chemistry & Front Office Logistics",
    quote: "Precision in welcoming guests isn't a gesture; it's a science.",
    progress: "82% Course Completed — Studying Chapter 3"
  },
  'Hans-Peter (Geneva)': {
    location: "Geneva, Switzerland",
    specialty: "F&B Yield Management & Silver Service Design",
    quote: "A Michelin table operates on the same rigor as an elite luxury watch.",
    progress: "95% Course Completed — Completing Final Exam"
  },
  'Sophie Dubois (Montreux)': {
    location: "Montreux, Switzerland",
    specialty: "Sustainable Tourism Policy & Eco-Lodge Architecture",
    quote: "True ecology is in the harmony of luxury and zero-impact preservation.",
    progress: "70% Course Completed — Studying Chapter 4"
  },
  'Marc Wey (Zurich)': {
    location: "Zurich, Switzerland",
    specialty: "Destination Branding & Financial Feasibility Matrices",
    quote: "Every luxury resort must sell a legacy, not just a room reservation.",
    progress: "60% Course Completed — Reviewing Case Study 2"
  },
  'Jean-Pascal (Vevey)': {
    location: "Vevey, Switzerland",
    specialty: "Sommelier Master protocols & Cellar Logistics",
    quote: "Pairing isn't a meal accompaniment; it's a sensory narrative.",
    progress: "88% Course Completed — Studying Chapter 5"
  },
  'Amélie Gagneux (Zermatt)': {
    location: "Zermatt, Switzerland",
    specialty: "High-Altitude Resort Experience & Winter Operations",
    quote: "Cold mountain conditions demand the warmest hospitality hearts.",
    progress: "78% Course Completed — Designing Winter Menus"
  },
  'Claudia Rossi (St. Moritz)': {
    location: "St. Moritz, Switzerland",
    specialty: "White-glove Suite Inspection & Elite Housekeeping",
    quote: "Perfect hygiene is the bedrock of luxury. If a thread is misplaced, the magic is gone.",
    progress: "90% Course Completed — Studying Chapter 8"
  },
  'Louis Blanc (Sion)': {
    location: "Sion, Switzerland",
    specialty: "Hospitality Management Foundations",
    quote: "A great leader understands the humble beginning of every service station.",
    progress: "50% Course Completed — Reviewing Syllabus"
  },
  'Camille Rey (Neuchâtel)': {
    location: "Neuchâtel, Switzerland",
    specialty: "Swiss Hospitality Heritage & Diplomatic Protocol",
    quote: "Swiss hospitality was born in palace archives. We maintain that fire.",
    progress: "42% Course Completed — Studying Swiss Heritage"
  }
};

const ROOM_CHECKLISTS: Record<string, string[]> = {
  'hfh-301': [
    "Verify the VIP greeting formulas (Name recognition x3)",
    "Master the LAST framework for dispute resolution",
    "Identify difference between Out of Order and Out of Service rooms",
    "Perform a mock FOH check-in registration"
  ],
  'trm-402': [
    "Verify GSTC green standards for remote lodges",
    "Calculate guest waste management index",
    "Design eco-lodge cultural conservation plan",
    "Discuss community integration matrix"
  ],
  'fb-205': [
    "Memorize fine dining silver service guidelines",
    "Review wine pairing and chemistry basics",
    "Draft a 5-course high-gastronomy menu outline",
    "Audit F&B inventory and portion controls"
  ],
  'hsk-104': [
    "Identify the 15-point elite suite inspection checklist",
    "Master white-glove dust and textile verification",
    "Understand chemical safety rules for delicate materials",
    "Conduct mock luxury housekeeping turnaround"
  ]
};

const DEFAULT_CHECKLIST = [
  "Read current chapter reading material",
  "Take notes on key Swiss service standards",
  "Discuss chapter quiz scenarios with peers",
  "Prepare for standard curriculum final exam"
];

export default function StudyRoom({ courses, user }: StudyRoomProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => {
    // Join user's first enrolled course or default to first standard course
    return user.enrolledCourses[0] || courses[0]?.id || "hfh-301";
  });

  const [activeStudents, setActiveStudents] = useState<ActiveStudent[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "connected" | "disconnected">("disconnected");
  
  // Modal State
  const [selectedPeer, setSelectedPeer] = useState<ActiveStudent | null>(null);
  
  // Local checklists state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const socketRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Handle WebSocket Connection
  useEffect(() => {
    setConnectionStatus("connecting");
    
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}`;
    
    const ws = new WebSocket(wsUrl);
    socketRef.current = ws;

    ws.onopen = () => {
      setConnectionStatus("connected");
      // Join the selected course study room
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          courseId: selectedCourseId,
          userName: user.name,
          avatar: user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          email: user.email
        }
      }));
    };

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        const { type, payload } = message;

        if (type === "history") {
          setChatMessages(payload.messages);
        } else if (type === "message") {
          setChatMessages(prev => {
            // Prevent duplicate message IDs if any
            if (prev.some(m => m.id === payload.id)) return prev;
            return [...prev, payload];
          });
        } else if (type === "presence-update") {
          setActiveStudents(payload.users);
        }
      } catch (err) {
        console.error("Failed to parse incoming WebSocket message", err);
      }
    };

    ws.onclose = () => {
      setConnectionStatus("disconnected");
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
      setConnectionStatus("disconnected");
    };

    return () => {
      ws.close();
    };
  }, [selectedCourseId, user.name, user.avatar, user.email]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || connectionStatus !== "connected") return;

    if (socketRef.current) {
      socketRef.current.send(JSON.stringify({
        type: "send-message",
        payload: {
          text: inputText
        }
      }));
      setInputText("");
    }
  };

  const handleQuickPrompt = (text: string) => {
    setInputText(text);
  };

  const toggleChecklist = (item: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const activeCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const checklist = ROOM_CHECKLISTS[selectedCourseId] || DEFAULT_CHECKLIST;

  const getPeerExtra = (name: string) => {
    return PEER_DETAILS[name] || {
      location: "Switzerland",
      specialty: "Luxury Hospitality Management",
      quote: "Discipline is the foundation of flawless service.",
      progress: "In Progress"
    };
  };

  return (
    <div className="space-y-6" id="study-room-container">
      {/* Introduction Header */}
      <div className="bg-[#5A5A40] text-white p-6 md:p-8 rounded-2xl relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
          <Users className="w-40 h-40" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-[10px] font-bold font-mono tracking-widest text-[#E6E1D6] uppercase block mb-1">
            Collaborative Swiss Academy
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-black tracking-tight mb-2">
            Virtual Study Lounge
          </h2>
          <p className="text-xs md:text-sm text-[#F5F5F0] leading-relaxed">
            Connect in real-time with fellow scholars in your tracks. Discuss syllabus chapters, peer-evaluate quiz frameworks, and cooperate to execute elite hospitality standards.
          </p>
        </div>

        {/* WebSocket Status Indicator */}
        <div className="absolute top-4 right-4 bg-white/10 px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-2 text-[10px] font-mono font-semibold text-white">
          <div className={`w-2 h-2 rounded-full ${
            connectionStatus === "connected" ? "bg-emerald-400 animate-pulse" : 
            connectionStatus === "connecting" ? "bg-amber-400" : "bg-rose-400"
          }`} />
          <span className="uppercase tracking-wider">
            {connectionStatus === "connected" && "Real-time Sync Active"}
            {connectionStatus === "connecting" && "Synchronizing..."}
            {connectionStatus === "disconnected" && "Offline. Retry"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Course Room Selector Sidebar (3 cols) */}
        <div className="lg:col-span-3 flex flex-col space-y-4">
          <div className="bg-white border border-[#E6E1D6] rounded-2xl p-4 shadow-3xs flex-1 flex flex-col">
            <h4 className="text-[11px] font-bold font-mono text-[#7C7A72] tracking-wider uppercase mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#5A5A40]" /> Available Lecture Halls
            </h4>
            
            <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[350px] lg:max-h-[500px] pr-1">
              {courses.map((course) => {
                const isSelected = course.id === selectedCourseId;
                const isEnrolled = user.enrolledCourses.includes(course.id);
                return (
                  <button
                    key={course.id}
                    onClick={() => {
                      setSelectedCourseId(course.id);
                      setCheckedItems({});
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer block relative ${
                      isSelected
                        ? "bg-[#FDFBF7] border-[#D4A373] shadow-3xs ring-1 ring-[#D4A373]/20"
                        : "bg-white border-[#E6E1D6] hover:bg-[#F5F5F0]/40 hover:border-[#E6E1D6]"
                    }`}
                    type="button"
                  >
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-[9px] font-mono font-bold bg-[#E6E1D6]/40 px-1.5 py-0.5 rounded text-[#5A5A40]">
                        {course.code}
                      </span>
                      {isEnrolled && (
                        <span className="text-[8px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-100">
                          Enrolled
                        </span>
                      )}
                    </div>
                    <h5 className="text-[11px] font-bold text-[#5A5A40] mt-1.5 leading-snug line-clamp-1">
                      {course.title}
                    </h5>
                    <p className="text-[9px] text-[#7C7A72] leading-normal line-clamp-1 mt-0.5">
                      {course.category} Track · {course.level}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Central Chat Board (6 cols) */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-3xs flex flex-col h-[500px] md:h-[580px] overflow-hidden" id="collaborative-chat-board">
            
            {/* Room Header */}
            <div className="border-b border-[#E6E1D6] bg-[#FDFBF7] p-3.5 px-4 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-bold font-mono tracking-widest text-[#D4A373] uppercase block">
                  Active Forum Room
                </span>
                <h3 className="text-xs font-bold text-[#5A5A40] leading-snug">
                  {activeCourse?.title || "Luxury Class Discussion"}
                </h3>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#7C7A72] font-mono font-bold">
                <Users className="w-3.5 h-3.5 text-[#5A5A40]" />
                <span>{activeStudents.length} Active</span>
              </div>
            </div>

            {/* Chat message space */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF9F5]/40">
              {chatMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
                  <MessageSquare className="w-8 h-8 text-[#E6E1D6] shrink-0" />
                  <p className="text-xs text-[#7C7A72] font-medium font-serif italic">
                    Silence in the lecture hall...
                  </p>
                  <p className="text-[10px] text-[#9A9890] max-w-xs leading-normal">
                    Initiate the discussion! Ask a question or share a study milestone to prompt reactions from your Swiss peers.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {chatMessages.map((msg) => {
                    const isSelf = msg.sender === user.name;
                    return (
                      <div 
                        key={msg.id} 
                        className={`flex gap-3 items-start ${isSelf ? "flex-row-reverse" : ""}`}
                      >
                        <img 
                          src={msg.avatar} 
                          alt={msg.sender} 
                          className="w-8 h-8 rounded-full border border-[#E6E1D6] shrink-0 object-cover cursor-pointer"
                          onClick={() => {
                            // Find corresponding student in room to inspect
                            const foundStudent = activeStudents.find(s => s.name === msg.sender);
                            if (foundStudent) {
                              setSelectedPeer(foundStudent);
                            } else {
                              // Fabricate user mock so it works even if disconnected
                              setSelectedPeer({
                                id: `mock-${msg.sender}`,
                                name: msg.sender,
                                avatar: msg.avatar,
                                email: "student@phms.ch",
                                courseId: selectedCourseId,
                                isBot: msg.isBot,
                                status: "Class Contributor"
                              });
                            }
                          }}
                        />
                        <div className={`max-w-[75%] space-y-1 ${isSelf ? "text-right" : ""}`}>
                          <div className={`flex items-center gap-1.5 ${isSelf ? "justify-end" : ""}`}>
                            <span 
                              className="text-[10px] font-bold text-[#5A5A40] cursor-pointer hover:underline"
                              onClick={() => {
                                const foundStudent = activeStudents.find(s => s.name === msg.sender);
                                setSelectedPeer(foundStudent || {
                                  id: `mock-${msg.sender}`,
                                  name: msg.sender,
                                  avatar: msg.avatar,
                                  email: "student@phms.ch",
                                  courseId: selectedCourseId,
                                  isBot: msg.isBot,
                                  status: "Class Contributor"
                                });
                              }}
                            >
                              {msg.sender}
                            </span>
                            {msg.isBot && (
                              <span className="text-[8px] font-mono font-extrabold bg-[#FFFDF5] text-[#D4A373] border border-[#FEF3C7] px-1.5 rounded inline-flex items-center gap-0.5">
                                <Sparkles className="w-2 h-2 text-[#D4A373]" /> Swiss Peer
                              </span>
                            )}
                            <span className="text-[8px] font-mono text-[#7C7A72]">
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          
                          <div className={`p-3 rounded-2xl text-xs leading-relaxed border shadow-3xs ${
                            isSelf 
                              ? "bg-[#5A5A40] text-white border-[#5A5A40] rounded-tr-none" 
                              : msg.isBot 
                              ? "bg-[#FDFBF7] text-[#2D2D2A] border-[#FEF3C7] rounded-tl-none ring-1 ring-amber-50"
                              : "bg-white text-[#2D2D2A] border-[#E6E1D6] rounded-tl-none"
                          }`}>
                            <p className="whitespace-pre-line">{msg.text}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Quick Collaborative prompts */}
            <div className="bg-[#FDFBF7] border-t border-[#E6E1D6] p-2 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none shrink-0">
              <span className="text-[8px] font-mono font-bold uppercase text-[#7C7A72] px-2 py-1.5 self-center">
                Suggest:
              </span>
              <button
                onClick={() => handleQuickPrompt("Let's review the main guest hospitality standards! What is the first arrival protocol?")}
                className="text-[9px] bg-white border border-[#E6E1D6] text-[#5A5A40] px-2.5 py-1 rounded-full font-medium hover:bg-[#F5F5F0] transition-colors cursor-pointer"
                type="button"
              >
                💡 Start Discussion
              </button>
              <button
                onClick={() => handleQuickPrompt("Who wants to practice the LAST method with me? I'll pretend to be an upset guest!")}
                className="text-[9px] bg-white border border-[#E6E1D6] text-[#5A5A40] px-2.5 py-1 rounded-full font-medium hover:bg-[#F5F5F0] transition-colors cursor-pointer"
                type="button"
              >
                🤝 Practice Roleplay
              </button>
              <button
                onClick={() => handleQuickPrompt("What are your best study tips for completing this course's final exam? Let's compile a study sheet.")}
                className="text-[9px] bg-white border border-[#E6E1D6] text-[#5A5A40] px-2.5 py-1 rounded-full font-medium hover:bg-[#F5F5F0] transition-colors cursor-pointer"
                type="button"
              >
                📝 Compile Study Tips
              </button>
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-[#E6E1D6] flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  connectionStatus === "connected" 
                    ? `Message study room for ${activeCourse?.code}...` 
                    : "Connecting to study lounge..."
                }
                disabled={connectionStatus !== "connected"}
                className="flex-1 bg-[#FAF9F5] border border-[#E6E1D6] rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#D4A373] text-[#2D2D2A]"
              />
              <button
                type="submit"
                disabled={connectionStatus !== "connected" || !inputText.trim()}
                className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white disabled:bg-[#E6E1D6] disabled:text-[#9A9890] px-3.5 py-2 rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-3xs"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>
        </div>

        {/* Right Sidebar: Active Classmates & Shared Checklist (3 cols) */}
        <div className="lg:col-span-3 space-y-4 flex flex-col justify-stretch">
          
          {/* Active Classmates List */}
          <div className="bg-white border border-[#E6E1D6] rounded-2xl p-4 shadow-3xs flex flex-col" id="active-classmates-panel">
            <h4 className="text-[11px] font-bold font-mono text-[#7C7A72] tracking-wider uppercase mb-3 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#5A5A40]" /> Room Presence
            </h4>
            
            <div className="space-y-2 flex-1 overflow-y-auto max-h-[180px] lg:max-h-[220px] pr-1">
              {activeStudents.map((student) => {
                const isMe = student.name === user.name;
                return (
                  <div
                    key={student.id}
                    onClick={() => setSelectedPeer(student)}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF9F5]/80 transition-all border border-transparent hover:border-[#E6E1D6]/40 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-7 h-7 rounded-full border border-[#E6E1D6] object-cover"
                        />
                        <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-[#5A5A40] block truncate">
                          {student.name} {isMe ? "(You)" : ""}
                        </span>
                        <span className="text-[8px] font-mono text-[#7C7A72] block truncate">
                          {student.isBot ? "Swiss Academic Peer" : student.status}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-[#E6E1D6] shrink-0" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shared Checklist Module */}
          <div className="bg-white border border-[#E6E1D6] rounded-2xl p-4 shadow-3xs flex flex-col flex-1" id="co-study-board">
            <h4 className="text-[11px] font-bold font-mono text-[#7C7A72] tracking-wider uppercase mb-1 flex items-center gap-1.5">
              <CheckSquare className="w-3.5 h-3.5 text-[#5A5A40]" /> Co-Study Objectives
            </h4>
            <span className="text-[8px] text-[#7C7A72] font-mono italic block mb-3">
              Complete these with your classmates
            </span>

            <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[200px] lg:max-h-[260px] pr-1">
              {checklist.map((item, idx) => {
                const isChecked = checkedItems[item] || false;
                return (
                  <button
                    key={idx}
                    onClick={() => toggleChecklist(item)}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg text-left border border-transparent transition-all hover:bg-[#FAF9F5] hover:border-[#E6E1D6]/40 cursor-pointer text-xs"
                    type="button"
                  >
                    <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                      isChecked 
                        ? "bg-[#5A5A40] border-[#5A5A40] text-white" 
                        : "border-[#E6E1D6] bg-white"
                    }`}>
                      {isChecked && <span className="text-[8px]">✓</span>}
                    </div>
                    <span className={`text-[10px] leading-snug font-medium transition-colors ${
                      isChecked ? "text-[#7C7A72] line-through" : "text-[#5A5A40]"
                    }`}>
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Success Motivation banner */}
            {Object.values(checkedItems).filter(Boolean).length === checklist.length && checklist.length > 0 && (
              <div className="mt-3 p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-[9px] leading-relaxed animate-pulse">
                <span className="font-bold uppercase font-mono block mb-0.5">Objective Complete!</span>
                "Excellence is an art won by training and habituation." Swiss-standard coordination achieved.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Classmate Profile Inspector Modal */}
      <AnimatePresence>
        {selectedPeer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-fade-in" id="classmate-modal">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#FDFBF7] border border-[#E6E1D6] rounded-2xl shadow-xl max-w-sm w-full overflow-hidden relative"
            >
              {/* Top Luxury Banner */}
              <div className="h-2 bg-gradient-to-r from-[#5A5A40] via-[#D4A373] to-[#5A5A40]" />

              <button
                onClick={() => setSelectedPeer(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white border border-[#E6E1D6] text-[#7C7A72] hover:text-[#5A5A40] cursor-pointer"
                type="button"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="p-6 text-center space-y-4">
                
                {/* Profile Image & Status */}
                <div className="relative inline-block mx-auto">
                  <img
                    src={selectedPeer.avatar}
                    alt={selectedPeer.name}
                    className="w-16 h-16 rounded-full border-2 border-white shadow-md mx-auto object-cover"
                  />
                  <span className="absolute bottom-0 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#FDFBF7]" />
                </div>

                {/* Identity info */}
                <div>
                  <h3 className="font-serif font-bold text-[#5A5A40] text-base leading-tight">
                    {selectedPeer.name}
                  </h3>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#7C7A72] font-semibold mt-1 block">
                    {getPeerExtra(selectedPeer.name).location}
                  </span>
                </div>

                <div className="bg-white border border-[#E6E1D6] p-3 rounded-xl text-left text-xs space-y-2">
                  <div className="flex items-start gap-1.5">
                    <Award className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[8px] font-bold font-mono text-[#7C7A72] uppercase">Swiss Academic Specialty</span>
                      <span className="font-semibold text-[#5A5A40] text-[10px] leading-snug">
                        {getPeerExtra(selectedPeer.name).specialty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-1.5">
                    <Flame className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[8px] font-bold font-mono text-[#7C7A72] uppercase">Current Semester Progress</span>
                      <span className="font-semibold text-[#5A5A40] text-[10px]">
                        {getPeerExtra(selectedPeer.name).progress}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-3 rounded-xl italic text-[#2D2D2A] text-[10px] leading-relaxed relative">
                  <Lightbulb className="w-3.5 h-3.5 text-[#D4A373] absolute -top-1.5 -left-1.5 bg-white rounded-full border border-[#E6E1D6] p-0.5" />
                  "{getPeerExtra(selectedPeer.name).quote}"
                </div>

                {/* Direct Action */}
                <button
                  onClick={() => {
                    // Pre-fill prompt to co-study
                    handleQuickPrompt(`Salutations ${selectedPeer.name}! I would love to collaborate on the key standards of our course. How is your study session going?`);
                    setSelectedPeer(null);
                  }}
                  className="w-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white text-[11px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-3xs"
                  type="button"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Initiate Collaborative Chat Session</span>
                </button>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
