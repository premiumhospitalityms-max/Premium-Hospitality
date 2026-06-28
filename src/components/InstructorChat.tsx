import React, { useState, useRef, useEffect } from 'react';
import { Instructor, Message } from '../types';
import { Send, MessageSquare, Check, CheckCheck, Sparkles, Mic, Square, Loader2 } from 'lucide-react';

interface InstructorChatProps {
  instructors: Instructor[];
  messages: Message[];
  onSendMessage: (instructorId: string, text: string) => Promise<void>;
}

export default function InstructorChat({ instructors, messages, onSendMessage }: InstructorChatProps) {
  const [activeInstId, setActiveInstId] = useState(instructors[0]?.id || '');
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Audio Recording & Voice Recognition State
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcribing, setTranscribing] = useState(false);
  const [transcribingError, setTranscribingError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Audio visualizer refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  const startVisualizer = (stream: MediaStream) => {
    try {
      const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const audioCtx = new AudioContextClass();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64; // Smaller fftSize for simpler visual representation
      source.connect(analyser);
      analyserRef.current = analyser;

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const draw = () => {
        if (!canvasRef.current || !analyserRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        analyserRef.current.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, width, height);
        
        const barWidth = (width / bufferLength) * 1.5;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * height * 0.9;
          
          const gradient = ctx.createLinearGradient(0, height, 0, 0);
          gradient.addColorStop(0, '#5A5A40');
          gradient.addColorStop(1, '#D4A373');

          ctx.fillStyle = gradient;
          // Draw symmetric bars
          ctx.fillRect(x, (height - barHeight) / 2, barWidth - 1, barHeight);

          x += barWidth;
        }

        animationFrameIdRef.current = requestAnimationFrame(draw);
      };

      animationFrameIdRef.current = requestAnimationFrame(draw);
    } catch (e) {
      console.error("Failed to start audio visualizer:", e);
    }
  };

  const stopVisualizer = () => {
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    if (audioCtxRef.current) {
      if (audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  };

  // Handle cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      stopVisualizer();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Update recording timer
  useEffect(() => {
    if (recording) {
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setRecordingTime(0);
      stopVisualizer();
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [recording]);

  const startRecording = async () => {
    setTranscribingError(null);
    audioChunksRef.current = [];
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      let mimeType = "audio/webm";
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = "audio/mp4";
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = "audio/ogg";
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = ""; // use browser default
      }

      const options = mimeType ? { mimeType } : undefined;
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mediaRecorder.mimeType || "audio/webm" });
        await handleAudioUpload(audioBlob);
        
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };

      mediaRecorder.start();
      setRecording(true);
      startVisualizer(stream);
    } catch (err: any) {
      console.error("Microphone access denied or error:", err);
      setTranscribingError("Microphone access denied or unavailable.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const cancelRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.onstop = null;
      mediaRecorderRef.current.stop();
      setRecording(false);
      stopVisualizer();
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }
  };

  const handleAudioUpload = async (blob: Blob) => {
    setTranscribing(true);
    setTranscribingError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        const rawBase64 = base64data.split(",")[1];

        try {
          const response = await fetch("/api/transcribe", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              audio: rawBase64,
              mimeType: blob.type
            })
          });

          if (!response.ok) {
            throw new Error(`Server returned status ${response.status}`);
          }

          const result = await response.json();
          if (result.warning) {
            setTranscribingError(result.warning);
            useSpeechRecognitionFallback();
          } else if (result.text) {
            handleInputChange(result.text);
          } else {
            setTranscribingError("No clear speech detected. Please speak closer to your mic.");
          }
        } catch (err: any) {
          console.error("Failed to post transcription:", err);
          setTranscribingError("Server transcription failed. Attempting client-side fallback...");
          useSpeechRecognitionFallback();
        } finally {
          setTranscribing(false);
        }
      };
    } catch (err: any) {
      console.error("Error reading audio data:", err);
      setTranscribingError("Could not process recorded audio.");
      setTranscribing(false);
    }
  };

  const useSpeechRecognitionFallback = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscribingError("Voice recognition is not supported in this browser. Please type your query.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setTranscribing(true);
    setTranscribingError("Speak now (Real-time browser Speech-to-Text active)...");

    recognition.onstart = () => {
      console.log("Speech recognition started");
    };

    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript;
      if (speechToText) {
        handleInputChange(speechToText);
        setTranscribingError(null);
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === 'no-speech') {
        setTranscribingError("No speech detected.");
      } else {
        setTranscribingError(`Speech recognition failed: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setTranscribing(false);
    };

    recognition.start();
  };

  // Initialize drafts from localStorage, keyed by instructorId
  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    try {
      const item = window.localStorage.getItem('phms_chat_drafts');
      return item ? JSON.parse(item) : {};
    } catch (error) {
      console.error(error);
      return {};
    }
  });

  const activeInstructor = instructors.find(i => i.id === activeInstId) || instructors[0];
  const activeMessages = messages.filter(m => m.instructorId === activeInstId);

  // Restore draft when active instructor changes
  useEffect(() => {
    setInputText(drafts[activeInstId] || '');
  }, [activeInstId]);

  // Update a specific draft in state and localStorage
  const handleInputChange = (text: string) => {
    setInputText(text);
    const updatedDrafts = { ...drafts, [activeInstId]: text };
    setDrafts(updatedDrafts);
    try {
      window.localStorage.setItem('phms_chat_drafts', JSON.stringify(updatedDrafts));
    } catch (error) {
      console.error(error);
    }
  };

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeInstId, sending]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || sending) return;

    const textToSend = inputText;
    
    // Clear the active draft
    setInputText('');
    const updatedDrafts = { ...drafts, [activeInstId]: '' };
    setDrafts(updatedDrafts);
    try {
      window.localStorage.setItem('phms_chat_drafts', JSON.stringify(updatedDrafts));
    } catch (error) {
      console.error(error);
    }

    setSending(true);

    try {
      await onSendMessage(activeInstId, textToSend);
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const getSuggestedQuestion = () => {
    if (activeInstId === 'sophia-chen') {
      return [
        "What are Ritz-Carlton gold standards?",
        "How do I handle a double-booked VIP guest?",
        "What is hotel 'Arrival Chemistry'?"
      ];
    } else if (activeInstId === 'jean-luc') {
      return [
        "What are rules for vintage wine decanting?",
        "Can you explain classical silver table service?",
        "What is the allergen kitchen protocol?"
      ];
    } else {
      return [
        "What is the Global Sustainable Tourism Council?",
        "How do ecofriendly resorts manage graywater?",
        "What caps should we set for reef tour sizes?"
      ];
    }
  };

  return (
    <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row h-[550px]" id="instructor-chat">
      {/* Instructors List Sidebar */}
      <div className="w-full md:w-80 border-r border-[#E6E1D6] flex flex-col bg-[#F5F5F0]">
        <div className="p-4 border-b border-[#E6E1D6] bg-white">
          <h3 className="font-serif font-bold text-[#5A5A40] text-sm flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-[#D4A373]" />
            Hospitality Counselors
          </h3>
          <p className="text-xs text-[#7C7A72] mt-1">Direct messaging with AI-powered academy staff</p>
        </div>
        <div className="p-2 overflow-y-auto flex md:flex-col gap-1 flex-row scrollbar-none">
          {instructors.map((inst) => {
            const isActive = inst.id === activeInstId;
            const lastMsg = messages.filter(m => m.instructorId === inst.id).pop();

            return (
              <button
                key={inst.id}
                id={`btn-instructor-${inst.id}`}
                onClick={() => {
                  setActiveInstId(inst.id);
                }}
                className={`flex-1 md:flex-none text-left p-3 rounded-xl transition-all flex items-center gap-3 cursor-pointer ${
                  isActive 
                    ? 'bg-white border border-[#E6E1D6] shadow-sm' 
                    : 'border border-transparent hover:bg-white/40'
                }`}
              >
                <div className="relative shrink-0">
                  <img 
                    src={inst.avatar} 
                    alt={inst.name} 
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full ${
                    inst.online ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-400'
                  }`} />
                </div>
                <div className="hidden md:block overflow-hidden flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-[#2D2D2A] truncate">{inst.name}</span>
                  </div>
                  <p className="text-[10px] text-[#7C7A72] truncate">{inst.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${inst.online ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                    <span className="text-[9px] font-medium text-[#7C7A72]">
                      {inst.online ? 'Online • Replies instantly' : 'Away • Replies in 2h'}
                    </span>
                  </div>
                  {lastMsg && (
                    <p className="text-[10px] text-[#7C7A72] truncate mt-1 italic font-sans border-t border-[#E6E1D6]/40 pt-1">
                      {lastMsg.sender === 'student' ? 'You: ' : ''}{lastMsg.text}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Messaging Window */}
      <div className="flex-1 flex flex-col h-full bg-white">
        {/* Active Coach Header */}
        <div className="p-4 border-b border-[#E6E1D6] flex items-center justify-between bg-[#FDFBF7]">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <img 
                src={activeInstructor.avatar} 
                alt={activeInstructor.name} 
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-[#FDFBF7] rounded-full ${
                activeInstructor.online ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-400'
              }`} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="font-serif font-bold text-sm text-[#5A5A40] leading-tight">{activeInstructor.name}</h4>
                {activeInstructor.online ? (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shrink-0">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-ping" />
                    Online • Replies instantly
                  </span>
                ) : (
                  <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[9px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shrink-0">
                    <span className="w-1 h-1 bg-amber-400 rounded-full" />
                    Away • Replies in 2h
                  </span>
                )}
              </div>
              <p className="text-xs text-[#7C7A72] truncate max-w-sm md:max-w-md">{activeInstructor.role}</p>
            </div>
          </div>
          <div className="text-[10px] text-[#D4A373] bg-[#F5F5F0] border border-[#E6E1D6] px-2.5 py-1 rounded-full font-mono flex items-center gap-1 font-bold">
            <Sparkles className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" />
            <span>AI ASSIST</span>
          </div>
        </div>

        {/* Conversation Box */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FDFBF7]">
          {activeMessages.map((msg) => {
            const isStudent = msg.sender === 'student';

            return (
              <div 
                key={msg.id}
                className={`flex ${isStudent ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div className={`max-w-[80%] rounded-2xl p-3.5 text-sm leading-relaxed shadow-sm ${
                  isStudent
                    ? 'bg-[#5A5A40] text-white rounded-br-none font-medium'
                    : 'bg-white border border-[#E6E1D6] text-[#2D2D2A] rounded-bl-none'
                }`}>
                  <p>{msg.text}</p>
                  <div className="flex justify-between items-center mt-1.5 opacity-75 text-[9px] font-mono">
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isStudent ? (
                      <Check className="w-3 h-3 text-white/70" />
                    ) : (
                      <div className="flex items-center gap-1 text-emerald-600/95 font-bold">
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="font-sans text-[8px] uppercase tracking-wider">Read</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {sending && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-white border border-[#E6E1D6] rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center gap-2">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs text-[#7C7A72] font-sans italic">Instructor is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Prompts */}
        <div className="px-4 py-2 border-t border-[#E6E1D6] flex gap-2 overflow-x-auto bg-[#F5F5F0]/30 scrollbar-none">
          {getSuggestedQuestion().map((q, idx) => (
            <button
              key={idx}
              id={`chat-suggest-${idx}`}
              onClick={() => handleInputChange(q)}
              className="text-xs bg-white hover:bg-[#F5F5F0] text-[#5A5A40] px-3 py-1.5 rounded-full whitespace-nowrap cursor-pointer transition-all border border-[#E6E1D6] font-medium shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Audio Recording Status Indicator */}
        {(recording || transcribing || transcribingError) && (
          <div className="px-4 py-2 bg-[#FAF9F5] border-t border-[#E6E1D6] flex justify-between items-center text-xs">
            <div className="flex items-center gap-3">
              {recording && (
                <>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                    </span>
                    <span className="text-rose-600 font-mono font-bold uppercase tracking-wider text-[10px]">
                      Recording: {recordingTime}s
                    </span>
                  </div>
                  {/* Real-time Web Audio API waveform visualizer */}
                  <canvas 
                    ref={canvasRef} 
                    className="h-6 w-32 bg-transparent border-l border-r border-[#E6E1D6]/80 px-2 shrink-0" 
                    width={128} 
                    height={24} 
                  />
                </>
              )}
              {transcribing && (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4A373]" />
                  <span className="text-[#D4A373] font-mono font-bold uppercase tracking-wider text-[10px] animate-pulse">
                    AI Transcribing Spoken Voice...
                  </span>
                </>
              )}
              {transcribingError && (
                <span className="text-rose-600 font-mono text-[10px] truncate max-w-xs">
                  ⚠️ {transcribingError}
                </span>
              )}
            </div>
            {recording && (
              <button
                type="button"
                onClick={cancelRecording}
                className="text-xs text-[#7C7A72] hover:text-rose-600 underline font-semibold cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        )}

        {/* Form Input Box */}
        <form onSubmit={handleSend} className="p-4 border-t border-[#E6E1D6] flex gap-2 items-center">
          <div className="relative flex-1">
            <input
              id="chat-input-text"
              type="text"
              value={inputText}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={
                recording 
                  ? "Recording question... Speak clearly" 
                  : transcribing 
                  ? "Transcribing your question..." 
                  : `Ask ${activeInstructor.name} a question...`
              }
              disabled={recording || transcribing}
              className="w-full border border-[#E6E1D6] rounded-xl pl-4 pr-12 py-2.5 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] disabled:opacity-75"
            />
            {/* Embedded Mic Button */}
            <button
              id="chat-btn-mic"
              type="button"
              onClick={recording ? stopRecording : startRecording}
              disabled={transcribing}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all cursor-pointer ${
                recording 
                  ? "bg-rose-500 text-white animate-pulse" 
                  : "text-[#7C7A72] hover:bg-[#F5F5F0] hover:text-[#5A5A40]"
              }`}
              title={recording ? "Stop Recording" : "Record Spoken Question"}
            >
              {recording ? (
                <Square className="w-4 h-4 fill-white" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>
          </div>
          
          <button
            id="chat-btn-send"
            type="submit"
            disabled={!inputText.trim() || sending || recording || transcribing}
            className={`px-4 py-2.5 rounded-xl flex items-center justify-center transition-all cursor-pointer h-[42px] ${
              !inputText.trim() || sending || recording || transcribing
                ? 'bg-[#F5F5F0] text-[#7C7A72] border border-[#E6E1D6] cursor-not-allowed'
                : 'bg-[#5A5A40] hover:bg-[#4A4A33] text-white shadow-sm font-semibold'
            }`}
          >
            {transcribing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
