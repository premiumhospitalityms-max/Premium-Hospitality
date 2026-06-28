import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Course, UserState } from '../types';
import { Award, ShieldAlert, Printer, CheckCircle, X, Share2, Link, Copy, Check, Mail, Loader2, Download, Search, Eye, Clock, Camera, CameraOff, QrCode } from 'lucide-react';
import { Html5Qrcode } from 'html5-qrcode';

interface CertificateViewProps {
  courses: Course[];
  user: UserState;
  onGenerate: (courseId: string, customDetails?: {
    customStudentName: string;
    customStudentId: string;
    customDate: string;
    customSpecialization: string;
  }) => void;
  onEmail?: (courseId: string) => Promise<boolean>;
}

const getLogoSVGString = (className = "w-20 h-20 mx-auto mb-4") => {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" class="${className}" style="display: block; margin-left: auto; margin-right: auto; margin-bottom: 1rem;">
  <!-- Outer Gold Ring with dots -->
  <circle cx="80" cy="80" r="76" fill="none" stroke="#D4A373" stroke-width="2" />
  <circle cx="80" cy="80" r="72" fill="none" stroke="#D4A373" stroke-width="1" stroke-dasharray="2,3" />
  
  <!-- Inner Circle with Deep Royal Blue / Purple Background -->
  <circle cx="80" cy="80" r="62" fill="#201C5D" stroke="#D4A373" stroke-width="2" />
  <circle cx="80" cy="80" r="58" fill="none" stroke="#D4A373" stroke-width="0.5" />
  
  <!-- Stylized Chef/Hospitality Human Figure -->
  <!-- Head (Chef Hat base) -->
  <circle cx="80" cy="65" r="7" fill="#FFFFFF" />
  <!-- Chef Hat -->
  <path d="M 73 59 Q 70 51 77 50 Q 80 46 83 50 Q 90 51 87 59 Z" fill="#FFFFFF" />
  <rect x="75" y="57" width="10" height="3" fill="#FFFFFF" rx="1" />
  
  <!-- Outstretched Arms and Body (Chef/Host) -->
  <path d="M 80 75 C 65 67, 50 64, 42 66 C 40 66, 39 68, 41 69 C 51 76, 68 83, 74 95 L 74 112 L 86 112 L 86 95 C 92 83, 109 76, 119 69 C 121 68, 120 66, 118 66 C 110 64, 95 67, 80 75 Z" fill="#FFFFFF" />
  
  <!-- Tie (Chef's/Manager's Tie) -->
  <path d="M 80 76 L 82 79 L 81 92 L 80 94 L 79 92 L 78 79 Z" fill="#000000" />
  <circle cx="80" cy="76" r="1.5" fill="#000000" />
  
  <!-- Ribbons and Slogans -->
  <!-- Gold Ribbon Banner at bottom -->
  <path d="M 12 118 L 24 108 L 40 114 Q 80 128 120 114 L 136 108 L 148 118 L 134 128 Q 80 144 26 128 Z" fill="#FDFBF7" stroke="#D4A373" stroke-width="2" />
           
  <!-- Banner text along curving or simply curved style -->
  <path id="banner-text-path" d="M 30 118 Q 80 134 130 118" fill="none" stroke="none" />
  <text font-family="'Playfair Display', 'Georgia', serif" font-size="8.5" font-weight="bold" letter-spacing="0.5">
    <textPath href="#banner-text-path" startOffset="50%" text-anchor="middle">
      <tspan fill="#A62626">INNOVATE </tspan>
      <tspan fill="#1E1C53">TRANSFORM </tspan>
      <tspan fill="#0E7852">ELEVATE</tspan>
    </textPath>
  </text>
  
  <!-- Circular Text around the top border -->
  <path id="top-text-path" d="M 23 80 A 57 57 0 0 1 137 80" fill="none" stroke="none" />
  <text font-family="'Plus Jakarta Sans', 'Inter', sans-serif" font-size="6.3" font-weight="bold" fill="#D4A373" letter-spacing="1.1">
    <textPath href="#top-text-path" startOffset="50%" text-anchor="middle">
      PREMIUM HOSPITALITY MANAGEMENT
    </textPath>
  </text>
  
  <!-- Circular Text around the bottom border -->
  <path id="bottom-text-path" d="M 26 80 A 57 57 0 0 0 134 80" fill="none" stroke="none" />
  <text font-family="'Plus Jakarta Sans', 'Inter', sans-serif" font-size="7" font-weight="bold" fill="#D4A373" letter-spacing="1.5">
    <textPath href="#bottom-text-path" startOffset="50%" text-anchor="middle">
      SOLUTIONS
    </textPath>
  </text>
  
  <!-- Stars below ribbon -->
  <g fill="#D4A373">
    <!-- Star 1 -->
    <polygon points="80,138 81.5,141.5 85,141.5 82,143.5 83.5,147 80,145 76.5,147 78,143.5 75,141.5 78.5,141.5" />
    <!-- Star 2 (Left) -->
    <polygon points="68,136 69.2,139 72,139 69.6,140.5 70.8,143.5 68,142 65.2,143.5 66.4,140.5 64,139 66.8,139" />
    <!-- Star 3 (Right) -->
    <polygon points="92,136 93.2,139 96,139 93.6,140.5 94.8,143.5 92,142 89.2,143.5 90.4,140.5 88,139 90.8,139" />
  </g>
</svg>
  `;
};

export default function CertificateView({ courses, user, onGenerate, onEmail }: CertificateViewProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const [previewCourseId, setPreviewCourseId] = useState<string | null>(null);
  const [inspectingCert, setInspectingCert] = useState<{ course: Course; isDraft: boolean; prog: any } | null>(null);
  const [activeShareId, setActiveShareId] = useState<string | null>(null);
  const [activePrintId, setActivePrintId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [emailingId, setEmailingId] = useState<string | null>(null);
  const [emailSentCourseId, setEmailSentCourseId] = useState<string | null>(null);

  // Customization States
  const [customizingCourseId, setCustomizingCourseId] = useState<string | null>(null);
  const [customName, setCustomName] = useState<string>('');
  const [customStudentId, setCustomStudentId] = useState<string>('');
  const [customDate, setCustomDate] = useState<string>('');
  const [customSpecialization, setCustomSpecialization] = useState<string>('');
  const [expandedCertId, setExpandedCertId] = useState<string | null>(null);

  // Archive Search States
  const [searchCertId, setSearchCertId] = useState<string>('');
  const [searchedCert, setSearchedCert] = useState<any>(null);
  const [searchError, setSearchError] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // QR Camera Scanner States
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScannerOpen, setIsScannerOpen] = useState<boolean>(false);
  const [scannerCameraMode, setScannerCameraMode] = useState<"user" | "environment">("environment");
  const [scannerError, setScannerError] = useState<string | null>(null);

  const startCustomizing = (course: Course) => {
    setCustomizingCourseId(course.id);
    setCustomName(user.name || '');
    setCustomStudentId(user.studentId || '');
    setCustomDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    setCustomSpecialization('');
  };

  const submitCustomization = () => {
    if (!customizingCourseId) return;
    onGenerate(customizingCourseId, {
      customStudentName: customName,
      customStudentId: customStudentId,
      customDate: customDate,
      customSpecialization: customSpecialization
    });
    setCustomizingCourseId(null);
  };

  const handleVerifyArchive = async () => {
    if (!searchCertId.trim()) return;
    setIsSearching(true);
    setSearchError('');
    setSearchedCert(null);
    try {
      const response = await fetch(`/api/certificates/verify/${encodeURIComponent(searchCertId.trim())}`);
      const data = await response.json();
      if (data.success) {
        setSearchedCert(data.certificate);
      } else {
        setSearchError(data.error || "Certificate not found.");
      }
    } catch (err) {
      setSearchError("Failed to reach verification ledger server.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleTraceInLedger = async (certId: string) => {
    setSearchCertId(certId);
    setIsSearching(true);
    setSearchError('');
    setSearchedCert(null);
    
    // Scroll to the ledger section
    document.getElementById('trace-archive-ledger')?.scrollIntoView({ behavior: 'smooth' });

    try {
      const response = await fetch(`/api/certificates/verify/${encodeURIComponent(certId.trim())}`);
      const data = await response.json();
      if (data.success) {
        setSearchedCert(data.certificate);
      } else {
        setSearchError(data.error || "Certificate not found.");
      }
    } catch (err) {
      setSearchError("Failed to reach verification ledger server.");
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const verifyId = params.get('verify') || params.get('certificateId');
    if (verifyId) {
      const timer = setTimeout(() => {
        handleTraceInLedger(verifyId);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isScannerOpen) {
      if (scannerRef.current) {
        if (scannerRef.current.isScanning) {
          scannerRef.current.stop().then(() => {
            scannerRef.current = null;
          }).catch(err => {
            console.error("Failed to stop scanner:", err);
            scannerRef.current = null;
          });
        } else {
          scannerRef.current = null;
        }
      }
      return;
    }

    setScannerError(null);
    const timer = setTimeout(() => {
      const element = document.getElementById("qr-reader");
      if (!element) return;

      const html5QrCode = new Html5Qrcode("qr-reader");
      scannerRef.current = html5QrCode;

      html5QrCode.start(
        { facingMode: scannerCameraMode },
        {
          fps: 10,
          qrbox: (width, height) => {
            const size = Math.min(width, height) * 0.7;
            return { width: size, height: size };
          }
        },
        (decodedText) => {
          let certId = decodedText.trim();
          try {
            if (decodedText.startsWith("http://") || decodedText.startsWith("https://")) {
              const url = new URL(decodedText);
              const verifyParam = url.searchParams.get("verify") || url.searchParams.get("certificateId");
              if (verifyParam) {
                certId = verifyParam;
              }
            }
          } catch (e) {
            // treat as plain text
          }

          setSearchCertId(certId);
          setIsScannerOpen(false);
          handleTraceInLedger(certId);
        },
        () => {
          // Silent frame reading
        }
      ).catch(err => {
        console.error("Scanner start error:", err);
        setScannerError("Camera permission denied, or camera already in use.");
      });
    }, 150);

    return () => {
      clearTimeout(timer);
      if (scannerRef.current) {
        if (scannerRef.current.isScanning) {
          scannerRef.current.stop().catch(err => console.error("Unmount cleanup stop error:", err));
        }
      }
    };
  }, [isScannerOpen, scannerCameraMode]);

  const handlePrintSearchedCert = (cert: any) => {
    const printContents = `
      <div class="absolute top-6 left-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold flex flex-col items-start">
        <span>PHMS ACADEMY</span>
        <span>STUDENT ID: ${cert.studentId}</span>
      </div>
      <div class="absolute top-6 right-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold">
        VERIFIABLE • ${cert.certificateId}
      </div>
      <div class="h-6"></div>
      <span class="font-serif italic text-[#D4A373] text-base block mb-2 tracking-wide font-semibold">
        Premium Hospitality Management Studies
      </span>
      <h2 class="font-serif font-bold text-3xl text-[#5A5A40] uppercase tracking-wider mb-1">
        PHMS-Class AI Academy
      </h2>
      <p class="text-[9px] font-mono text-[#7C7A72] tracking-widest uppercase mb-6 font-bold">
        Leading Sustainable & High-End Tourism Learning Ecosystems
      </p>
      <div class="w-32 bg-[#E6E1D6] h-0.5 mx-auto mb-6" />
      <span class="text-[10px] text-[#7C7A72] block mb-1 uppercase tracking-widest font-mono font-bold">
        This is to certify that
      </span>
      <h3 class="font-serif italic font-bold text-3xl text-[#5A5A40] mb-1 tracking-tight">
        ${cert.studentName}
      </h3>
      <p class="text-xs text-[#7C7A72] max-w-lg mx-auto leading-relaxed mb-6 font-medium">
        has successfully pursued the comprehensive training program, completed all corresponding lecture modules, and achieved elite passing benchmarks on standard simulations for the curriculum:
      </p>
      <h4 class="font-serif font-bold text-xl text-[#5A5A40] mb-1 tracking-tight">
        ${cert.courseTitle}
      </h4>
      <p class="text-xs text-[#D4A373] font-bold font-mono tracking-wide mb-8">
        COURSE CODE: ${cert.courseCode} • CREDITS IN LUXURY STANDARDS ${cert.specialization ? `• SPECIALIZATION: ${cert.specialization}` : ''}
      </p>
      <div class="flex justify-between items-end max-w-md mx-auto pt-4 border-t border-[#E6E1D6] mb-4">
        <div class="text-center">
          <p class="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Okello Ben</p>
          <div class="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
          <p class="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Curriculum & Training Director</p>
        </div>
        <div class="w-16 h-16 rounded-full border-4 border-double border-[#D4A373] flex items-center justify-center relative bg-[#FDFBF7] shadow-inner">
          <span class="text-[8px] font-mono font-bold text-[#D4A373] text-center leading-none uppercase">PHMS<br />SEAL</span>
        </div>
        <div class="text-center">
          <p class="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Acen Janet Lydia</p>
          <div class="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
          <p class="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Dean of Academics</p>
        </div>
      </div>
      <div class="text-[9px] font-mono text-[#7C7A72] flex justify-center gap-6 mt-6 font-bold">
        <span>CREDENTIAL ID: <span class="font-semibold text-[#5A5A40]">${cert.certificateId}</span></span>
        <span>DATE: <span class="font-semibold text-[#5A5A40]">${cert.completedAt}</span></span>
        <span>STATUS: <span class="text-[#5A5A40] font-bold">VERIFIED</span></span>
      </div>
      <div class="flex flex-col items-center justify-center mt-6 gap-1">
        <img 
          src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`${window.location.origin}/?verify=${cert.certificateId}`)}&color=1e1c53" 
          alt="Verification QR Code" 
          class="w-14 h-14 border border-[#E6E1D6] p-1 bg-white rounded-md shadow-xs mx-auto"
          referrerpolicy="no-referrer"
        />
        <span class="text-[7.5px] font-mono text-[#7C7A72] uppercase tracking-wider font-bold block mt-1">Scan to Verify Authenticity</span>
      </div>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Verifiable Certificate - ${cert.studentName}</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
            <style>
              body { font-family: 'Plus Jakarta Sans', sans-serif; }
              .serif { font-family: 'Playfair Display', serif; }
              @media print {
                .no-print { display: none; }
              }
            </style>
          </head>
          <body class="bg-[#FDFBF7] p-8 flex items-center justify-center min-h-screen">
            <div class="border-[16px] border-[#1E1C53] p-12 max-w-4xl w-full bg-white relative text-center shadow-lg">
              ${printContents}
            </div>
            <script>
              window.onload = function() {
                window.print();
                window.close();
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleEmailClick = async (courseId: string) => {
    if (!onEmail) return;
    setEmailingId(courseId);
    const success = await onEmail(courseId);
    setEmailingId(null);
    if (success) {
      setEmailSentCourseId(courseId);
      setTimeout(() => {
        setEmailSentCourseId(null);
      }, 4000);
    }
  };

  // Filter completed and certified courses
  const certifiedList = courses.filter(c => {
    const prog = user.progress[c.id];
    return prog && prog.quizCompleted && (prog.quizScore || 0) >= 80;
  });

  const pendingList = certifiedList.filter(c => !user.progress[c.id]?.certificateGenerated);
  const archivedList = certifiedList.filter(c => !!user.progress[c.id]?.certificateGenerated);

  const handlePrint = (certId: string) => {
    setActivePrintId(certId);
    setTimeout(() => {
      window.print();
      setActivePrintId(null);
    }, 150);
  };

  const handleDownloadHTML = (courseTitle: string, prog: any, studentName: string) => {
    const studentIdStr = prog.customStudentId || user.studentId || "N/A";
    const certIdStr = prog.certificateId || "N/A";
    const specStr = prog.customSpecialization ? " • SPECIALIZATION: " + prog.customSpecialization : "";
    const dateStr = prog.customDate || prog.completedAt || new Date().toLocaleDateString('en-US');

    const htmlContent = `
<!DOCTYPE html>
<html>
  <head>
    <title>Professional Diploma - ${studentName}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #FDFBF7; padding: 2rem; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
      .serif { font-family: 'Playfair Display', serif; }
      @media print {
        body { padding: 0; background-color: #ffffff; }
        .no-print { display: none; }
      }
    </style>
  </head>
  <body>
    <div class="border-[16px] border-[#1E1C53] p-12 max-w-4xl w-full bg-white relative text-center shadow-lg rounded-xs min-w-[650px] mx-auto">
      <div class="absolute inset-4 border border-[#E6E1D6] pointer-events-none"></div>
      <div class="absolute top-6 left-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold flex flex-col items-start">
        <span>PHMS ACADEMY</span>
        <span>STUDENT ID: ${studentIdStr}</span>
      </div>
      <div class="absolute top-6 right-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold">
        VERIFIABLE • ${certIdStr}
      </div>

      <div class="h-6"></div>

      <span class="font-serif italic text-[#D4A373] text-base block mb-2 tracking-wide font-semibold">
        Premium Hospitality Management Studies
      </span>

      <h2 class="font-serif font-bold text-3xl text-[#5A5A40] uppercase tracking-wider mb-1">
        PHMS-Class AI Academy
      </h2>
      <p class="text-[9px] font-mono text-[#7C7A72] tracking-widest uppercase mb-6 font-bold">
        Leading Sustainable & High-End Tourism Learning Ecosystems
      </p>

      <div class="w-32 bg-[#E6E1D6] h-0.5 mx-auto mb-6"></div>

      <span class="text-[10px] text-[#7C7A72] block mb-1 uppercase tracking-widest font-mono font-bold">
        This is to certify that
      </span>
      <h3 class="font-serif italic font-bold text-3xl text-[#5A5A40] mb-1 tracking-tight">
        ${studentName}
      </h3>
      <p class="text-xs text-[#7C7A72] max-w-lg mx-auto leading-relaxed mb-6 font-medium">
        has successfully pursued the comprehensive training program, completed all corresponding lecture modules, and achieved elite passing benchmarks on standard simulations for the curriculum:
      </p>

      <h4 class="font-serif font-bold text-xl text-[#5A5A40] mb-1 tracking-tight">
        ${courseTitle}
      </h4>
      <p class="text-xs text-[#D4A373] font-bold font-mono tracking-wide mb-8">
        COURSE CODE: PASS • CREDITS IN LUXURY STANDARDS${specStr}
      </p>

      <div class="flex justify-between items-end max-w-md mx-auto pt-4 border-t border-[#E6E1D6] mb-4">
        <div class="text-center">
          <p class="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Okello Ben</p>
          <div class="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5"></div>
          <p class="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Curriculum & Training Director</p>
        </div>
        
        <div class="w-16 h-16 rounded-full border-4 border-double border-[#D4A373] flex items-center justify-center relative bg-[#FDFBF7] shadow-inner">
          <span class="text-[8px] font-mono font-bold text-[#D4A373] text-center leading-none uppercase">
            PHMS<br />SEAL
          </span>
        </div>

        <div class="text-center">
          <p class="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Acen Janet Lydia</p>
          <div class="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5"></div>
          <p class="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Dean of Academics</p>
        </div>
      </div>

      <div class="text-[9px] font-mono text-[#7C7A72] flex justify-center gap-6 mt-6 font-bold">
        <span>CREDENTIAL ID: <span class="font-semibold text-[#5A5A40]">${certIdStr}</span></span>
        <span>DATE: <span class="font-semibold text-[#5A5A40]">${dateStr}</span></span>
        <span>STATUS: <span class="text-[#5A5A40] font-bold">VERIFIED</span></span>
      </div>

      <div class="mt-8 no-print flex justify-center">
        <button onclick="window.print()" class="bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all cursor-pointer shadow-md">
          Print or Save to PDF
        </button>
      </div>
    </div>
  </body>
</html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `certificate_\${prog.certificateId || "diploma"}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintDraft = (course: Course, score: number) => {
    const draftId = `DRAFT-${Math.floor(Math.random() * 900000 + 100000)}`;
    const completionDate = new Date().toLocaleDateString('en-US');
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Certificate Draft Preview - ${user.name}</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
            <style>
              body { font-family: 'Plus Jakarta Sans', sans-serif; }
              .serif { font-family: 'Playfair Display', serif; }
              @media print {
                .no-print { display: none; }
              }
            </style>
          </head>
          <body class="bg-[#FDFBF7] p-8 flex items-center justify-center min-h-screen relative">
            <div class="border-[16px] border-[#1E1C53] p-12 max-w-4xl w-full bg-white relative text-center shadow-lg overflow-hidden">
              {/* Draft Watermark Overlay */}
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] select-none">
                <span class="text-[90px] font-mono font-bold uppercase tracking-widest rotate-[-30deg]">DRAFT PREVIEW</span>
              </div>

              {/* Filigree Background Details */}
              <div class="absolute inset-4 border border-[#E6E1D6] pointer-events-none" />
              <div class="absolute top-6 left-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold">
                PHMS ACADEMY
              </div>
              <div class="absolute top-6 right-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold">
                VERIFIABLE • ${draftId}
              </div>

              <div class="h-6"></div>

              <span class="font-serif italic text-[#D4A373] text-base block mb-2 tracking-wide font-semibold">
                Premium Hospitality Management Studies
              </span>

              <h2 class="font-serif font-bold text-3xl text-[#5A5A40] uppercase tracking-wider mb-1">
                PHMS-Class AI Academy
              </h2>
              <p class="text-[9px] font-mono text-[#7C7A72] tracking-widest uppercase mb-6 font-bold">
                Leading Sustainable & High-End Tourism Learning Ecosystems
              </p>

              <div class="w-32 bg-[#E6E1D6] h-0.5 mx-auto mb-6" />

              <span class="text-[10px] text-[#7C7A72] block mb-1 uppercase tracking-widest font-mono font-bold">
                This is to certify that
              </span>
              <h3 class="font-serif italic font-bold text-3xl text-[#5A5A40] mb-1 tracking-tight">
                ${user.name}
              </h3>
              <p class="text-xs text-[#7C7A72] max-w-lg mx-auto leading-relaxed mb-6 font-medium">
                has successfully pursued the comprehensive training program, completed all corresponding lecture modules, and achieved elite passing benchmarks on standard simulations for the curriculum:
              </p>

              <h4 class="font-serif font-bold text-xl text-[#5A5A40] mb-1 tracking-tight">
                ${course.title}
              </h4>
              <p class="text-xs text-[#D4A373] font-bold font-mono tracking-wide mb-8">
                COURSE CODE: ${course.code} • CREDITS IN LUXURY STANDARDS
              </p>

              {/* Signatures */}
              <div class="flex justify-between items-end max-w-md mx-auto pt-4 border-t border-[#E6E1D6] mb-4">
                <div class="text-center">
                  <p class="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Okello Ben</p>
                  <div class="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
                  <p class="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Curriculum & Training Director</p>
                </div>
                
                {/* Golden Crest Seal */}
                <div class="w-16 h-16 rounded-full border-4 border-double border-[#D4A373] flex items-center justify-center relative bg-[#FDFBF7] shadow-inner">
                  <span class="text-[8px] font-mono font-bold text-[#D4A373] text-center leading-none uppercase">
                    PHMS<br />DRAFT
                  </span>
                </div>

                <div class="text-center">
                  <p class="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Acen Janet Lydia</p>
                  <div class="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
                  <p class="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Dean of Academics</p>
                </div>
              </div>

              <div class="text-[9px] font-mono text-[#7C7A72] flex justify-center gap-6 mt-6 font-bold">
                <span>CREDENTIAL ID: <span class="font-semibold text-[#5A5A40]">${draftId} (PREVIEW)</span></span>
                <span>DATE: <span class="font-semibold text-[#5A5A40]">${completionDate}</span></span>
                <span>STATUS: <span class="text-amber-600 font-bold">UNOFFICIAL PREVIEW</span></span>
              </div>
              <div class="flex flex-col items-center justify-center mt-6 gap-1">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`${window.location.origin}/?verify=${draftId}`)}&color=1e1c53" 
                  alt="Verification QR Code" 
                  class="w-14 h-14 border border-[#E6E1D6] p-1 bg-white rounded-md shadow-xs mx-auto"
                  referrerpolicy="no-referrer"
                />
                <span class="text-[7.5px] font-mono text-[#7C7A72] uppercase tracking-wider font-bold block mt-1">Scan to Verify Authenticity</span>
              </div>
            </div>
            <script>
              window.onload = function() {
                window.print();
                window.close();
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="space-y-8" id="certificates-tab">
      <style>{`
        @media print {
          /* 1. Fully hide all standard UI shell components to prevent unwanted page flows */
          header, nav, footer, button, aside, [role="tablist"], .no-print, input, form, select, textarea, .qr-scanner-active {
            display: none !important;
          }

          /* 2. Configure page layout for single-page landscape diplomas without default browser margin headers/footers */
          @page {
            size: landscape;
            margin: 0;
          }

          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* 3. Hide all general page content structures visually by default */
          body * {
            visibility: hidden !important;
          }

          /* 4. Selectively restore the marked certificate target and its entire inner visual contents */
          .print-target, .print-target * {
            visibility: visible !important;
          }

          /* 5. Deconstruct container styling of all structural parent containers to allow clean full-bleed rendering */
          html, body, #root, #applet-viewport, main, #certificates-tab, #diploma-inspector-modal, .fixed, .inset-0 {
            visibility: visible !important;
            display: block !important;
            background: transparent !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: auto !important;
            position: static !important;
          }

          /* 6. Format the target certificate card container with precise dimensions to fill the printable area perfectly */
          .print-target {
            visibility: visible !important;
            display: block !important;
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            box-sizing: border-box !important;
            border: 24px solid #1E1C53 !important;
            padding: 4rem !important;
            margin: 0 !important;
            background-color: white !important;
            page-break-inside: avoid !important;
            z-index: 99999999 !important;
          }
        }
      `}</style>
      <div className="bg-white border border-[#E6E1D6] text-[#2D2D2A] rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <h2 className="font-serif font-bold text-2xl md:text-3xl tracking-tight text-[#5A5A40] mb-2">
            Verifiable Credentials & Certificates
          </h2>
          <p className="text-xs md:text-sm text-[#7C7A72] leading-relaxed">
            PHMS-Class AI provides secure, industry-verifiable certifications. Reach 80% on the final assessment of any hospitality course or personalized study pathway to unlock your digital diploma.
          </p>
        </div>
        <div className="absolute right-6 bottom-0 top-0 opacity-15 flex items-center hidden md:flex">
          <Award className="w-48 h-48 text-[#D4A373]" />
        </div>
      </div>

      {certifiedList.length === 0 ? (
        <div className="bg-white border border-[#E6E1D6] rounded-2xl p-8 text-center max-w-md mx-auto shadow-xs">
          <div className="inline-flex p-3 rounded-full bg-[#F5F5F0] text-[#D4A373] mb-4 border border-[#E6E1D6]">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h3 className="font-serif font-bold text-[#5A5A40] text-base mb-1">No Certified Courses Yet</h3>
          <p className="text-xs text-[#7C7A72] leading-relaxed mb-6">
            You need to enroll in a course, complete all text chapters, and pass the final interactive assessment with a score of 80% or higher.
          </p>
          <div className="bg-[#F5F5F0] border border-[#E6E1D6] p-3 rounded-xl text-left text-xs text-[#7C7A72] mb-2">
            <span className="font-bold block text-[#5A5A40] mb-0.5">Quick Tips:</span>
            ✓ Read and mark all modules as completed.<br />
            ✓ Reach out to your online AI coaches for advice.
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Section 1: Pending Certificate Issuance */}
          {pendingList.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-[#E6E1D6] pb-2">
                <Award className="w-5 h-5 text-[#D4A373]" />
                <h3 className="font-serif font-bold text-[#5A5A40] text-lg">
                  Pending Certificate Issuance ({pendingList.length})
                </h3>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {pendingList.map((course) => {
                  const prog = user.progress[course.id]!;
                  const isGenerated = false;
                  
                  return (
                    <div key={course.id} className="bg-white border border-[#E6E1D6] rounded-2xl shadow-sm overflow-hidden" id={`cert-card-${course.id}`}>
                      <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-6 justify-between items-center bg-[#FDFBF7] border-b border-[#E6E1D6]">
                        <div className="flex items-start gap-4 text-center lg:text-left flex-col lg:flex-row">
                          <div className="mx-auto lg:mx-0 p-3 bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6] rounded-full shrink-0">
                            <CheckCircle className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-[9px] font-mono bg-[#F5F5F0] border border-[#E6E1D6] text-[#5A5A40] px-2.5 py-0.5 rounded-full font-bold">
                              EXCELLENCE MET
                            </span>
                            <h3 className="font-serif font-bold text-[#5A5A40] text-lg md:text-xl mt-1">
                              {course.title}
                            </h3>
                            <p className="text-xs text-[#7C7A72] mt-1 font-medium">
                              Course Code: <span className="font-mono text-[#5A5A40]">{course.code}</span> • Final Grade: <span className="font-bold text-[#D4A373]">{prog.quizScore}%</span> • Completed on {prog.completedAt || new Date().toLocaleDateString('en-US')}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2 shrink-0 flex-wrap justify-center md:justify-end">
                          <button
                            id={`btn-preview-cert-${course.id}`}
                            onClick={() => setInspectingCert({ course, isDraft: true, prog })}
                            className="bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                          >
                            <Eye className="w-4 h-4 text-[#D4A373]" />
                            Inspect & Preview
                          </button>
                          <button
                            id={`btn-print-preview-cert-${course.id}`}
                            onClick={() => handlePrintDraft(course, prog?.quizScore || 80)}
                            className="bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                          >
                            <Printer className="w-4 h-4" />
                            Print Draft
                          </button>
                          <button
                            id={`btn-email-cert-${course.id}`}
                            disabled={emailingId === course.id}
                            onClick={() => handleEmailClick(course.id)}
                            className="bg-[#5A5A40] hover:bg-[#4A4A33] disabled:opacity-50 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                            title="Generate & Email Certificate"
                          >
                            {emailingId === course.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : emailSentCourseId === course.id ? (
                              <Check className="w-4 h-4 text-emerald-300" />
                            ) : (
                              <Mail className="w-4 h-4" />
                            )}
                            {emailSentCourseId === course.id ? 'Emailed!' : 'Email Certificate'}
                          </button>
                          <button
                            id={`btn-issue-cert-${course.id}`}
                            onClick={() => startCustomizing(course)}
                            className="bg-[#D4A373] hover:bg-[#C39262] text-white font-bold text-xs md:text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                          >
                            <Award className="w-4 h-4" />
                            Issue Certificate
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 2: Official Certificate Archive */}
          <div className="space-y-6" id="certificate-archive-section">
            <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-3">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-[#D4A373]" />
                <h3 className="font-serif font-bold text-[#5A5A40] text-xl">
                  Official Certificate Archive
                </h3>
              </div>
              <span className="text-xs font-mono font-bold bg-[#F5F5F0] border border-[#E6E1D6] text-[#5A5A40] px-3 py-1 rounded-full shadow-xs">
                {archivedList.length} ISSUED {archivedList.length === 1 ? 'CREDENTIAL' : 'CREDENTIALS'}
              </span>
            </div>

            {archivedList.length === 0 ? (
              <div className="bg-white border border-dashed border-[#E6E1D6] rounded-2xl p-8 text-center text-xs text-[#7C7A72] max-w-lg mx-auto">
                <Award className="w-8 h-8 text-[#D4A373]/50 mx-auto mb-3" />
                <p className="font-medium text-[#5A5A40] mb-1">No Issued Certificates in Archive</p>
                <p className="leading-relaxed">
                  You haven't issued any certificates yet. Complete a course, achieve 80% or more on the final quiz, and select <strong className="text-[#5A5A40]">Issue Certificate</strong> above to store your credentials securely in this archive.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {archivedList.map((course) => {
                  const prog = user.progress[course.id]!;
                  const isGenerated = true;
                  const certElementId = `cert-canvas-${course.id}`;
                  const isExpanded = expandedCertId === course.id;

                  return (
                    <div key={course.id} className="bg-white border border-[#E6E1D6] rounded-2xl shadow-sm overflow-hidden" id={`archived-cert-card-${course.id}`}>
                      <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center bg-gradient-to-r from-white to-[#FDFBF7]">
                        <div className="flex items-start gap-4">
                          <div className="p-3.5 bg-[#FDFBF7] text-[#D4A373] border border-[#E6E1D6] rounded-2xl shadow-2xs shrink-0">
                            <Award className="w-7 h-7" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[9px] font-mono bg-emerald-50 border border-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                                VERIFIED DIPLOMA
                              </span>
                              <span className="text-[10px] font-mono text-[#7C7A72]">
                                Credential ID: <strong className="font-semibold text-[#5A5A40]">{prog.certificateId}</strong>
                              </span>
                            </div>
                            <h3 className="font-serif font-bold text-[#5A5A40] text-lg md:text-xl mt-1.5">
                              {course.title}
                            </h3>
                            <p className="text-xs text-[#7C7A72] mt-1 font-medium">
                              Scholar Name: <strong className="text-[#5A5A40]">{prog.customStudentName || user.name}</strong> • 
                              Student ID: <strong className="text-[#5A5A40]">{prog.customStudentId || user.studentId || "N/A"}</strong> • 
                              Passing Grade: <strong className="text-[#D4A373]">{prog.quizScore}%</strong> • 
                              Issued on {prog.customDate || prog.completedAt || new Date().toLocaleDateString('en-US')}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2 w-full lg:w-auto shrink-0 flex-wrap justify-stretch sm:justify-start lg:justify-end">
                          <button
                            onClick={() => setInspectingCert({ course, isDraft: false, prog })}
                            className="flex-1 sm:flex-none bg-white hover:bg-[#FDFBF7] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                            title="Inspect high-fidelity visual certificate layout"
                          >
                            <Eye className="w-4 h-4 text-[#D4A373]" />
                            Inspect Layout
                          </button>

                          <button
                            onClick={() => setExpandedCertId(isExpanded ? null : course.id)}
                            className={`flex-1 sm:flex-none font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                              isExpanded 
                                ? 'bg-[#5A5A40] text-white border-[#5A5A40]' 
                                : 'bg-[#FDFBF7] hover:bg-[#F5F5F0] text-[#5A5A40] border-[#E6E1D6] shadow-2xs'
                            }`}
                          >
                            <Award className="w-4 h-4" />
                            {isExpanded ? 'Hide Diploma' : 'View Digital Diploma'}
                          </button>
                          
                          <button
                            onClick={() => handlePrint(certElementId)}
                            className="flex-1 sm:flex-none bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                            title="Open Print Dialog"
                          >
                            <Printer className="w-4 h-4" />
                            Print
                          </button>

                          <button
                            onClick={() => handleDownloadHTML(course.title, prog, prog.customStudentName || user.name)}
                            className="flex-1 sm:flex-none bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                            title="Download Offline HTML Certificate (with built-in print)"
                          >
                            <Download className="w-4 h-4" />
                            Download Offline
                          </button>

                          <button
                            onClick={() => handleTraceInLedger(prog.certificateId)}
                            className="flex-1 sm:flex-none bg-[#FDFBF7] hover:bg-[#F5F5F0] text-[#D4A373] border border-[#D4A373]/30 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                            title="Trace Certificate in Public Ledger / Archive"
                          >
                            <Search className="w-4 h-4" />
                            Trace Certificate
                          </button>

                          <button
                            onClick={() => setActiveShareId(activeShareId === course.id ? null : course.id)}
                            className={`flex-1 sm:flex-none font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                              activeShareId === course.id
                                ? 'bg-[#D4A373] text-white border-[#D4A373]'
                                : 'bg-white hover:bg-[#FDFBF7] text-[#D4A373] border-[#D4A373]/30 shadow-xs'
                            }`}
                          >
                            <Share2 className="w-4 h-4" />
                            Share
                          </button>

                          <button
                            disabled={emailingId === course.id}
                            onClick={() => handleEmailClick(course.id)}
                            className="flex-1 sm:flex-none bg-white hover:bg-[#FDFBF7] disabled:opacity-50 text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                          >
                            {emailingId === course.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : emailSentCourseId === course.id ? (
                              <Check className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Mail className="w-4 h-4" />
                            )}
                            {emailSentCourseId === course.id ? 'Emailed!' : 'Email Copy'}
                          </button>
                        </div>
                      </div>

                      {emailSentCourseId === course.id && (
                        <div className="bg-emerald-50 border-t border-b border-emerald-100 p-3.5 text-center flex items-center justify-center gap-2 animate-fade-in">
                          <CheckCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                          <span className="text-xs text-emerald-800 font-medium">
                            Official credentials successfully dispatched to <strong className="font-semibold text-emerald-950 font-mono">{user.email}</strong>!
                          </span>
                        </div>
                      )}

                      {/* Share panel block */}
                      {activeShareId === course.id && (() => {
                        const shareUrl = `${window.location.origin}/verify/credential/${prog.certificateId}`;
                        const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
                        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`I just earned my Verifiable Professional Diploma in "${course.title}" from PHMS-Class AI Academy! 🏆✨`)}&url=${encodeURIComponent(shareUrl)}`;
                        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

                        const handleCopy = () => {
                          navigator.clipboard.writeText(shareUrl);
                          setCopiedId(prog.certificateId || 'copied');
                          setTimeout(() => setCopiedId(null), 3000);
                        };

                        return (
                          <div className="p-5 bg-[#FDFBF7] border-t border-[#E6E1D6] flex flex-col md:flex-row items-center justify-between gap-6 animate-fade-in">
                            <div className="space-y-1 text-center md:text-left">
                              <span className="text-[10px] font-mono tracking-wider text-[#D4A373] uppercase font-bold block">
                                Public Credential Ledger
                              </span>
                              <h4 className="font-serif font-bold text-sm text-[#5A5A40]">
                                Share your verifiable Swiss hospitality accomplishment
                              </h4>
                              <p className="text-[11px] text-[#7C7A72] max-w-md">
                                This public credential contains cryptography signatures verifying your attendance, passing score of <strong className="text-[#5A5A40]">{prog.quizScore}%</strong>, and direct compliance check.
                              </p>
                            </div>

                            <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                              <div className="flex bg-white border border-[#E6E1D6] rounded-xl overflow-hidden shadow-2xs">
                                <div className="px-3 py-2 text-[11px] font-mono text-[#7C7A72] bg-[#FDFBF7] border-r border-[#E6E1D6] truncate max-w-[200px] flex items-center">
                                  {shareUrl}
                                </div>
                                <button
                                  type="button"
                                  onClick={handleCopy}
                                  className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white px-4 py-2 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
                                >
                                  {copiedId === prog.certificateId ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                                      Copied!
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      Copy Link
                                    </>
                                  )}
                                </button>
                              </div>

                              <div className="flex justify-center gap-2">
                                <a
                                  href={linkedinUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  referrerPolicy="no-referrer"
                                  className="p-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-xl transition-all shadow-2xs flex items-center justify-center"
                                  title="Share on LinkedIn"
                                >
                                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                                  </svg>
                                </a>
                                <a
                                  href={twitterUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  referrerPolicy="no-referrer"
                                  className="p-2.5 bg-black hover:bg-neutral-900 text-white rounded-xl transition-all shadow-2xs flex items-center justify-center"
                                  title="Share on Twitter / X"
                                >
                                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                  </svg>
                                </a>
                                <a
                                  href={facebookUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  referrerPolicy="no-referrer"
                                  className="p-2.5 bg-[#1877F2] hover:bg-[#0759cb] text-white rounded-xl transition-all shadow-2xs flex items-center justify-center"
                                  title="Share on Facebook"
                                >
                                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                  </svg>
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Toggleable printable certificate framed preview */}
                      {isExpanded && (
                        <div className="p-4 bg-[#F5F5F0] overflow-x-auto flex justify-center border-t border-[#E6E1D6]/40 transition-all duration-300">
                          <motion.div 
                            id={certElementId}
                            className={`border-[12px] border-[#1E1C53] p-8 md:p-14 w-full max-w-3xl bg-white relative text-center shadow-md select-none rounded-xs min-w-[650px] ${activePrintId === certElementId ? 'print-target' : ''}`}
                            initial={{ opacity: 0, scale: 0.97, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          >
                            {/* Premium Golden & Blue Success Badge */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1E1C53] border border-[#D4A373] text-[#D4A373] px-4 py-1 rounded-full shadow-md flex items-center gap-1.5 z-20 font-mono text-[9px] uppercase tracking-widest font-bold select-none whitespace-nowrap">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#D4A373] animate-pulse" />
                              SUCCESSFULLY COMPLETED & VERIFIED
                            </div>

                            {/* Filigree Background Details */}
                            <div className="absolute inset-4 border border-[#E6E1D6] pointer-events-none" />
                            <div className="absolute top-6 left-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold flex flex-col items-start">
                              <span>PHMS ACADEMY</span>
                              <span>STUDENT ID: {prog.customStudentId || user.studentId || "N/A"}</span>
                            </div>
                            <div className="absolute top-6 right-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold">
                              VERIFIABLE • {prog.certificateId}
                            </div>

                            <div className="h-6" />

                            <span className="font-serif italic text-[#D4A373] text-base block mb-2 tracking-wide font-semibold">
                              Premium Hospitality Management Studies
                            </span>

                            <h2 className="font-serif font-bold text-3xl text-[#5A5A40] uppercase tracking-wider mb-1">
                              PHMS-Class AI Academy
                            </h2>
                            <p className="text-[9px] font-mono text-[#7C7A72] tracking-widest uppercase mb-6 font-bold">
                              Leading Sustainable & High-End Tourism Learning Ecosystems
                            </p>

                            <div className="w-32 bg-[#E6E1D6] h-0.5 mx-auto mb-6" />

                            <span className="text-[10px] text-[#7C7A72] block mb-1 uppercase tracking-widest font-mono font-bold">
                              This is to certify that
                            </span>
                            <h3 className="font-serif italic font-bold text-3xl text-[#5A5A40] mb-1 tracking-tight">
                              {prog.customStudentName || user.name}
                            </h3>
                            <p className="text-xs text-[#7C7A72] max-w-lg mx-auto leading-relaxed mb-6 font-medium">
                              has successfully pursued the comprehensive training program, completed all corresponding lecture modules, and achieved elite passing benchmarks on standard simulations for the curriculum:
                            </p>

                            <h4 className="font-serif font-bold text-xl text-[#5A5A40] mb-1 tracking-tight">
                              {course.title}
                            </h4>
                            <p className="text-xs text-[#D4A373] font-bold font-mono tracking-wide mb-8">
                              COURSE CODE: {course.code} • CREDITS IN LUXURY STANDARDS{prog.customSpecialization ? ` • SPECIALIZATION: ${prog.customSpecialization}` : ''}
                            </p>

                            {/* Signatures */}
                            <div className="flex justify-between items-end max-w-md mx-auto pt-4 border-t border-[#E6E1D6] mb-4">
                              <div className="text-center">
                                <p className="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Okello Ben</p>
                                <div className="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
                                <p className="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Curriculum & Training Director</p>
                              </div>
                              
                              {/* Golden Crest Seal */}
                              <div className="w-16 h-16 rounded-full border-4 border-double border-[#D4A373] flex items-center justify-center relative bg-[#FDFBF7] shadow-inner">
                                <span className="text-[8px] font-mono font-bold text-[#D4A373] text-center leading-none uppercase">
                                  PHMS<br />SEAL
                                </span>
                              </div>

                              <div className="text-center">
                                <p className="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Acen Janet Lydia</p>
                                <div className="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
                                <p className="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Dean of Academics</p>
                              </div>
                            </div>

                            <div className="text-[9px] font-mono text-[#7C7A72] flex justify-center gap-6 mt-6 font-bold">
                              <span>CREDENTIAL ID: <span className="font-semibold text-[#5A5A40]">{prog.certificateId}</span></span>
                              <span>DATE: <span className="font-semibold text-[#5A5A40]">{prog.customDate || prog.completedAt}</span></span>
                              <span>STATUS: <span className="text-[#5A5A40] font-bold">VERIFIED</span></span>
                            </div>

                            {/* Dynamic verification QR Code */}
                            <div className="flex flex-col items-center justify-center mt-6 gap-1">
                              <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`${window.location.origin}/?verify=${prog.certificateId}`)}&color=1e1c53`} 
                                alt="Verification QR Code" 
                                className="w-14 h-14 border border-[#E6E1D6] p-1 bg-white rounded-md shadow-xs"
                                referrerPolicy="no-referrer"
                              />
                              <span className="text-[7.5px] font-mono text-[#7C7A72] uppercase tracking-wider font-bold">Scan to Verify Authenticity</span>
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Section 3: Recent Certificates Log & Student Record Tracking */}
      {certifiedList.length > 0 && archivedList.length > 0 && (
        <div className="space-y-4" id="recent-certificates-log-section">
          <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-3">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-[#F5F5F0] rounded-lg border border-[#E6E1D6]">
                <Clock className="w-5 h-5 text-[#D4A373]" />
              </div>
              <h3 className="font-serif font-bold text-[#5A5A40] text-lg">
                Recent Certificates Log
              </h3>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#7C7A72] font-semibold bg-[#FDFBF7] px-2.5 py-1 border border-[#E6E1D6] rounded-md">
              Student Record Tracking
            </span>
          </div>

          <p className="text-xs text-[#7C7A72] leading-relaxed max-w-2xl">
            The Ledger Audit log tracks previously generated and dispatched academic credentials. Click <span className="font-semibold text-[#5A5A40]">Inspect</span> to view high-fidelity visual layouts or manage actions.
          </p>

          <div className="bg-white border border-[#E6E1D6] rounded-2xl shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FDFBF7] border-b border-[#E6E1D6] text-[10px] font-mono uppercase tracking-wider text-[#5A5A40] font-bold">
                    <th className="py-4 px-6 font-semibold">Course & Credential Title</th>
                    <th className="py-4 px-6 font-semibold">Credential ID</th>
                    <th className="py-4 px-6 font-semibold">Issue Date</th>
                    <th className="py-4 px-6 font-semibold text-center">Score</th>
                    <th className="py-4 px-6 font-semibold">Verification Status</th>
                    <th className="py-4 px-6 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E1D6]/50 text-xs text-[#2D2D2A]">
                  {archivedList.map((course) => {
                    const prog = user.progress[course.id]!;
                    const certId = prog.certificateId || "N/A";
                    const issueDate = prog.customDate || prog.completedAt || new Date().toLocaleDateString('en-US');
                    const score = prog.quizScore || 80;
                    const specialization = prog.customSpecialization;

                    return (
                      <tr key={course.id} className="hover:bg-[#FDFBF7]/40 transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-serif font-bold text-[#5A5A40] text-sm leading-snug">
                            {course.title}
                          </div>
                          <div className="text-[10px] text-[#7C7A72] font-mono mt-0.5 uppercase tracking-wide flex items-center gap-1.5">
                            <span className="bg-[#F5F5F0] border border-[#E6E1D6] px-1.5 py-0.5 rounded text-[8.5px] font-bold text-[#5A5A40]">
                              {course.code}
                            </span>
                            {specialization && (
                              <span className="text-amber-800 font-semibold italic text-[9px]">
                                ★ {specialization}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-6 font-mono text-[10px] font-bold text-[#7C7A72]">
                          <span className="bg-[#FDFBF7] border border-[#E6E1D6]/70 px-2 py-1 rounded-md text-[#5A5A40] inline-block hover:border-[#D4A373]/40 transition-colors cursor-pointer select-all" title="Click to Select ID">
                            {certId}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-medium text-[#7C7A72]">
                          {issueDate}
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="font-mono font-bold text-[#D4A373] bg-[#FDFBF7] border border-[#E6E1D6] px-2 py-0.5 rounded-full text-[10px]">
                            {score}%
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full">
                              VERIFIED & ACTIVE
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setInspectingCert({ course, isDraft: false, prog })}
                              className="p-2 text-[#5A5A40] bg-[#F5F5F0] hover:bg-[#E6E1D6] border border-[#E6E1D6] rounded-xl transition-all cursor-pointer shadow-2xs hover:text-[#2D2D2A]"
                              title="Inspect / Preview Certificate Layout"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handlePrint(`cert-canvas-${course.id}`)}
                              className="p-2 text-[#5A5A40] bg-[#F5F5F0] hover:bg-[#E6E1D6] border border-[#E6E1D6] rounded-xl transition-all cursor-pointer shadow-2xs hover:text-[#2D2D2A]"
                              title="Print Diploma"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDownloadHTML(course.title, prog, prog.customStudentName || user.name)}
                              className="p-2 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-all cursor-pointer shadow-2xs"
                              title="Download Offline HTML"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <button
                              disabled={emailingId === course.id}
                              onClick={() => handleEmailClick(course.id)}
                              className="p-2 text-[#D4A373] bg-[#FDFBF7] hover:bg-[#F5F5F0] border border-[#D4A373]/30 rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-50"
                              title="Email Copy"
                            >
                              {emailingId === course.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : emailSentCourseId === course.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Mail className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Unified High-fidelity Visual Preview & Diploma Inspector Modal */}
      {(inspectingCert || previewCourseId) && (() => {
        const activeCourseId = inspectingCert ? inspectingCert.course.id : previewCourseId;
        const isDraft = inspectingCert ? inspectingCert.isDraft : true;
        const pCourse = courses.find(c => c.id === activeCourseId);
        if (!pCourse) return null;

        const prog = inspectingCert ? inspectingCert.prog : user.progress[activeCourseId];
        const score = prog?.quizScore || 80;
        const certId = isDraft ? "DRAFT-PREVIEW-99812" : (prog?.certificateId || "DIPL-94827-X");
        const todayStr = isDraft ? new Date().toLocaleDateString('en-US') : (prog?.customDate || prog?.completedAt || new Date().toLocaleDateString('en-US'));
        const studentName = isDraft ? user.name : (prog?.customStudentName || user.name);
        const studentId = isDraft ? (user.studentId || "GUEST-VERIFIER") : (prog?.customStudentId || user.studentId || "N/A");
        const specialization = isDraft ? "" : prog?.customSpecialization;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-fade-in" id="diploma-inspector-modal">
            <div className="bg-[#FDFBF7] rounded-2xl border border-[#E6E1D6] shadow-2xl max-w-4xl w-full overflow-hidden my-8">
              {/* Modal Header bar */}
              <div className="bg-[#5A5A40] text-white p-4 md:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#E6E1D6]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#D4A373]" />
                    <h3 className="font-serif font-bold text-lg md:text-xl leading-none">
                      Diploma Layout Inspector
                    </h3>
                  </div>
                  <p className="text-[11px] text-[#E6E1D6]/80 leading-relaxed max-w-xl">
                    {isDraft 
                      ? "Draft visual simulation of your diploma before issuance. Customize details or trigger issuance to secure a permanent ID."
                      : "Official verifiable academic credential layout. Dispatched to the public registry ledger and cryptographically active."
                    }
                  </p>
                </div>
                <div className="flex gap-2 shrink-0 w-full sm:w-auto">
                  <button
                    id="btn-inspector-close"
                    onClick={() => {
                      setInspectingCert(null);
                      setPreviewCourseId(null);
                    }}
                    className="p-2 bg-black/15 hover:bg-black/25 text-white rounded-lg transition-all cursor-pointer ml-auto"
                    aria-label="Close Preview"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Visual Certificate Canvas */}
              <div className="p-6 md:p-10 bg-[#F5F5F0] overflow-x-auto flex justify-center">
                <motion.div 
                  id="modal-inspect-cert-canvas"
                  className={`border-[12px] border-[#1E1C53] p-8 md:p-14 w-full max-w-3xl bg-white relative text-center shadow-md select-none rounded-xs min-w-[650px] overflow-hidden ${activePrintId === 'modal-inspect-cert-canvas' ? 'print-target' : ''}`}
                  initial={{ opacity: 0, scale: 0.97, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Premium Golden & Blue Success Badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1E1C53] border border-[#D4A373] text-[#D4A373] px-4 py-1 rounded-full shadow-md flex items-center gap-1.5 z-20 font-mono text-[9px] uppercase tracking-widest font-bold select-none whitespace-nowrap">
                    <span className={`h-1.5 w-1.5 rounded-full bg-[#D4A373] ${isDraft ? 'opacity-70' : 'animate-pulse'}`} />
                    {isDraft ? "UNOFFICIAL DRAFT PREVIEW" : "SUCCESSFULLY COMPLETED & VERIFIED"}
                  </div>

                  {/* Watermark Diagonal Overlay for drafts */}
                  {isDraft && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
                      <span className="text-[90px] font-mono font-bold uppercase tracking-widest rotate-[-30deg]">DRAFT PREVIEW</span>
                    </div>
                  )}

                  {/* Filigree Background Details */}
                  <div className="absolute inset-4 border border-[#E6E1D6] pointer-events-none" />
                  <div className="absolute top-6 left-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold flex flex-col items-start">
                    <span>PHMS ACADEMY</span>
                    <span>STUDENT ID: {studentId}</span>
                  </div>
                  <div className="absolute top-6 right-6 text-[9px] font-mono text-[#7C7A72]/60 pointer-events-none font-semibold">
                    {isDraft ? "UNOFFICIAL DRAFT" : `VERIFIABLE • ${certId}`}
                  </div>

                  <div className="h-6" />

                  <span className="font-serif italic text-[#D4A373] text-base block mb-2 tracking-wide font-semibold">
                    Premium Hospitality Management Studies
                  </span>

                  <h2 className="font-serif font-bold text-3xl text-[#5A5A40] uppercase tracking-wider mb-1">
                    PHMS-Class AI Academy
                  </h2>
                  <p className="text-[9px] font-mono text-[#7C7A72] tracking-widest uppercase mb-6 font-bold">
                    Leading Sustainable & High-End Tourism Learning Ecosystems
                  </p>

                  <div className="w-32 bg-[#E6E1D6] h-0.5 mx-auto mb-6" />

                  <span className="text-[10px] text-[#7C7A72] block mb-1 uppercase tracking-widest font-mono font-bold">
                    This is to certify that
                  </span>
                  <h3 className="font-serif italic font-bold text-3xl text-[#5A5A40] mb-1 tracking-tight">
                    {studentName}
                  </h3>
                  <p className="text-xs text-[#7C7A72] max-w-lg mx-auto leading-relaxed mb-6 font-medium">
                    has successfully pursued the comprehensive training program, completed all corresponding lecture modules, and achieved elite passing benchmarks on standard simulations for the curriculum:
                  </p>

                  <h4 className="font-serif font-bold text-xl text-[#5A5A40] mb-1 tracking-tight">
                    {pCourse.title}
                  </h4>
                  <p className="text-xs text-[#D4A373] font-bold font-mono tracking-wide mb-8">
                    COURSE CODE: {pCourse.code} • CREDITS IN LUXURY STANDARDS{specialization ? ` • SPECIALIZATION: ${specialization}` : ''}
                  </p>

                  {/* Signatures */}
                  <div className="flex justify-between items-end max-w-md mx-auto pt-4 border-t border-[#E6E1D6] mb-4">
                    <div className="text-center">
                      <p className="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Okello Ben</p>
                      <div className="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
                      <p className="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Curriculum & Training Director</p>
                    </div>
                    
                    {/* Golden Crest Seal */}
                    <div className="w-16 h-16 rounded-full border-4 border-double border-[#D4A373] flex items-center justify-center relative bg-[#FDFBF7] shadow-inner">
                      <span className="text-[8px] font-mono font-bold text-[#D4A373] text-center leading-none uppercase">
                        PHMS<br />{isDraft ? "DRAFT" : "SEAL"}
                      </span>
                    </div>

                    <div className="text-center">
                      <p className="font-serif italic text-sm text-[#5A5A40] leading-none font-bold">Acen Janet Lydia</p>
                      <div className="w-20 h-0.5 bg-[#E6E1D6] mx-auto my-1.5" />
                      <p className="text-[9px] text-[#7C7A72] font-mono uppercase tracking-wider font-semibold">Dean of Academics</p>
                    </div>
                  </div>

                  <div className="text-[9px] font-mono text-[#7C7A72] flex justify-center gap-6 mt-6 font-bold">
                    <span>CREDENTIAL ID: <span className="font-semibold text-[#5A5A40]">{certId}</span></span>
                    <span>DATE: <span className="font-semibold text-[#5A5A40]">{todayStr}</span></span>
                    <span>STATUS: <span className={isDraft ? "text-amber-600 font-bold" : "text-[#5A5A40] font-bold"}>{isDraft ? "UNOFFICIAL PREVIEW" : "VERIFIED & ACTIVE"}</span></span>
                  </div>

                  {/* Verification QR Code Preview */}
                  <div className="flex flex-col items-center justify-center mt-6 gap-1">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(`${window.location.origin}/?verify=${certId}`)}&color=1e1c53`} 
                      alt="Verification QR Code" 
                      className="w-14 h-14 border border-[#E6E1D6] p-1 bg-white rounded-md shadow-xs mx-auto"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[7.5px] font-mono text-[#7C7A72] uppercase tracking-wider font-bold">Scan to Verify Authenticity</span>
                  </div>
                </motion.div>
              </div>

              {/* Modal Action Footer */}
              <div className="bg-[#FDFBF7] border-t border-[#E6E1D6] p-4 md:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#7C7A72]">
                  {isDraft ? (
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                      Diploma is currently pending official generation.
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-medium text-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Registry record is active and publicly verifiable.
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {isDraft ? (
                    <>
                      <button
                        onClick={() => handlePrintDraft(pCourse, score)}
                        className="bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                        title="Print Draft Copy"
                      >
                        <Printer className="w-4 h-4" />
                        Print Draft
                      </button>
                      <button
                        onClick={() => {
                          setInspectingCert(null);
                          setPreviewCourseId(null);
                          startCustomizing(pCourse);
                        }}
                        className="bg-[#D4A373] hover:bg-[#C39262] text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                        title="Customize scholar details and issue official diploma"
                      >
                        <Award className="w-4 h-4" />
                        Issue Certificate
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handlePrint("modal-inspect-cert-canvas")}
                        className="bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                        title="Print Diploma"
                      >
                        <Printer className="w-4 h-4" />
                        Print/Save PDF
                      </button>
                      <button
                        onClick={() => handleDownloadHTML(pCourse.title, prog, studentName)}
                        className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs"
                        title="Download offline interactive certificate package"
                      >
                        <Download className="w-4 h-4" />
                        Download Offline
                      </button>
                      <button
                        disabled={emailingId === pCourse.id}
                        onClick={() => handleEmailClick(pCourse.id)}
                        className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white disabled:opacity-50 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                        title="Dispatch credential copy to your registered email address"
                      >
                        {emailingId === pCourse.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : emailSentCourseId === pCourse.id ? (
                          <Check className="w-4 h-4 text-emerald-300" />
                        ) : (
                          <Mail className="w-4 h-4" />
                        )}
                        {emailSentCourseId === pCourse.id ? 'Emailed Copy!' : 'Email Digital Copy'}
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => {
                      setInspectingCert(null);
                      setPreviewCourseId(null);
                    }}
                    className="bg-[#2D2D2A]/10 hover:bg-[#2D2D2A]/20 text-[#2D2D2A] font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
              
              {/* Inside Modal Email Toast Feedback */}
              {emailSentCourseId === pCourse.id && (
                <div className="bg-emerald-50 border-t border-emerald-100 p-3.5 text-center flex items-center justify-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <span className="text-xs text-emerald-800 font-medium">
                    Verifiable credentials dispatched successfully to <strong className="font-semibold text-emerald-950 font-mono">{user.email}</strong>!
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Customization Modal */}
      {customizingCourseId && (
        <div className="fixed inset-0 bg-[#2D2D2A]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="customize-cert-modal">
          <div className="bg-white border border-[#E6E1D6] rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#D4A373] uppercase tracking-wider block">
                  Credential Generation Portal
                </span>
                <h3 className="font-serif font-bold text-[#5A5A40] text-xl">
                  Customize Scholar Details
                </h3>
              </div>
              <button 
                onClick={() => setCustomizingCourseId(null)}
                className="p-1 rounded-lg text-[#7C7A72] hover:bg-[#F5F5F0] transition-colors"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#7C7A72] leading-relaxed">
              Verify and customize the exact information to print on your verifiable Swiss PHMS Academy digital diploma. These details will be permanently archived on our public registry.
            </p>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider mb-1">
                  Full Name on Certificate
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full text-xs md:text-sm bg-white border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider mb-1">
                  Scholar Student ID / Registration No.
                </label>
                <input
                  type="text"
                  value={customStudentId}
                  onChange={(e) => setCustomStudentId(e.target.value)}
                  placeholder="e.g. PHMS-94827"
                  className="w-full text-xs md:text-sm bg-white border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider mb-1">
                  Date of Graduation/Issuance
                </label>
                <input
                  type="text"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  placeholder="e.g. October 15, 2026"
                  className="w-full text-xs md:text-sm bg-white border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider mb-1">
                  Specialization Focus / Honors Designation (Optional)
                </label>
                <select
                  value={customSpecialization}
                  onChange={(e) => setCustomSpecialization(e.target.value)}
                  className="w-full text-xs md:text-sm bg-white border border-[#E6E1D6] rounded-xl px-4 py-2.5 text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
                >
                  <option value="">Standard Certification Focus</option>
                  <option value="with High Distinction (Summa Cum Laude)">with High Distinction (Summa Cum Laude)</option>
                  <option value="with Excellence in Operations">with Excellence in Operations</option>
                  <option value="Luxury Lodge & Spa Management focus">Luxury Lodge & Spa Management focus</option>
                  <option value="Sustainable Tourism & High-End Gastronomy focus">Sustainable Tourism & High-End Gastronomy focus</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setCustomizingCourseId(null)}
                className="w-1/2 bg-white hover:bg-[#F5F5F0] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs py-3 rounded-xl transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitCustomization}
                className="w-1/2 bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all"
              >
                Issue Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Searchable Verifiable Registry Archive */}
      <div className="bg-[#FDFBF7] border border-[#E6E1D6] rounded-2xl p-6 md:p-8 shadow-xs space-y-6 mt-8" id="trace-archive-ledger">
        <div className="space-y-1">
          <span className="text-[10px] font-mono tracking-wider text-[#D4A373] uppercase font-bold block">
            Verifiable Ledger & Registry
          </span>
          <h3 className="font-serif font-bold text-[#5A5A40] text-xl">
            Trace Completed Course Certificates in Archive
          </h3>
          <p className="text-xs text-[#7C7A72]">
            Search the official Swiss PHMS Academy verification ledger database to instantly retrieve and re-access active credentials, student records, and grades without retaking the assessment.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Enter Certificate ID (e.g. CERT-LUXURY-101-1234)"
              value={searchCertId}
              onChange={(e) => setSearchCertId(e.target.value)}
              className="w-full text-xs md:text-sm bg-white border border-[#E6E1D6] rounded-xl pl-4 pr-12 py-3 text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#D4A373] font-mono"
            />
            <button
              type="button"
              onClick={() => setIsScannerOpen(!isScannerOpen)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${
                isScannerOpen 
                  ? 'bg-[#D4A373] text-white' 
                  : 'text-[#7C7A72] hover:bg-[#F5F5F0] hover:text-[#5A5A40]'
              }`}
              title={isScannerOpen ? "Close Camera Scanner" : "Scan QR Code with Camera"}
            >
              <QrCode className="w-4 h-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setIsScannerOpen(!isScannerOpen)}
            className="sm:hidden bg-[#F5F5F0] hover:bg-[#E6E1D6] text-[#5A5A40] border border-[#E6E1D6] font-bold text-xs px-4 py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Camera className="w-4 h-4 text-[#D4A373]" />
            <span>Scan QR Code</span>
          </button>
          <button
            type="button"
            onClick={handleVerifyArchive}
            disabled={isSearching}
            className="bg-[#5A5A40] hover:bg-[#4A4A33] disabled:opacity-50 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>Trace Certificate</span>
          </button>
        </div>

        {/* Live Camera QR Scanner Viewfinder */}
        {isScannerOpen && (
          <motion.div
            className="bg-[#1E1C53] border border-[#D4A373]/40 rounded-2xl p-4 md:p-6 text-white space-y-4 shadow-md overflow-hidden relative"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
          >
            {/* HUD / Scanning Corner brackets styling */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#D4A373]" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#D4A373]" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#D4A373]" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#D4A373]" />

            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#D4A373] animate-pulse" />
                <span className="font-serif font-bold text-sm tracking-wide text-[#E6E1D6]">
                  Active QR Verification Lens
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScannerCameraMode(prev => prev === "environment" ? "user" : "environment")}
                  className="bg-white/10 hover:bg-white/20 text-xs text-[#E6E1D6] px-2.5 py-1 rounded-lg border border-white/10 transition-all font-mono"
                >
                  Switch to {scannerCameraMode === "environment" ? "Front" : "Back"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsScannerOpen(false)}
                  className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all"
                  aria-label="Close Scanner"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative mx-auto max-w-sm aspect-square bg-black rounded-xl border border-white/25 overflow-hidden flex items-center justify-center">
              {/* This is where the QR reader canvas/video will render */}
              <div id="qr-reader" className="w-full h-full [&_video]:w-full [&_video]:h-full [&_video]:object-cover [&_video]:rounded-xl" />

              {/* Holographic Laser Scanner Overlay Line */}
              <div className="absolute inset-0 pointer-events-none border border-[#D4A373]/10 flex flex-col justify-between">
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#D4A373] to-transparent animate-bounce opacity-85 shadow-[0_0_8px_rgba(212,163,115,0.8)]" style={{ animationDuration: '3s' }} />
              </div>

              {scannerError && (
                <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center p-4 text-center space-y-3 z-30">
                  <CameraOff className="w-8 h-8 text-red-400" />
                  <p className="text-xs text-red-200 font-mono">
                    {scannerError}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsScannerOpen(false);
                      setTimeout(() => setIsScannerOpen(true), 150);
                    }}
                    className="bg-[#D4A373] text-white font-bold text-[11px] px-3 py-1.5 rounded-lg hover:bg-[#C39262] transition-all"
                  >
                    Retry Camera Access
                  </button>
                </div>
              )}
            </div>

            <p className="text-[11px] text-center text-white/75 leading-relaxed font-medium">
              Align the certificate's unique QR code within the lens frame to instantly fetch and verify the digital transcript record.
            </p>
          </motion.div>
        )}

        {searchError && (
          <p className="text-xs text-red-600 font-medium font-mono bg-red-50 p-3 rounded-xl border border-red-100 animate-fade-in">
            ⚠️ {searchError}
          </p>
        )}

        {searchedCert && (
          <motion.div 
            className="bg-white border border-[#D4A373]/30 rounded-2xl p-6 space-y-6 shadow-xs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex justify-between items-start flex-wrap gap-4 border-b border-[#E6E1D6] pb-4">
              <div className="space-y-1">
                <span className="text-[9px] font-mono bg-emerald-100 border border-emerald-200 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                  VERIFIED DEPOSIT
                </span>
                <h4 className="font-serif font-bold text-base text-[#5A5A40]">
                  {searchedCert.courseTitle}
                </h4>
                <p className="text-xs text-[#7C7A72]">
                  Course Code: <span className="font-mono text-[#5A5A40]">{searchedCert.courseCode}</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-[#7C7A72] block">CREDENTIAL ID</span>
                <span className="text-xs font-mono font-bold text-[#5A5A40]">{searchedCert.certificateId}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="bg-white p-3 border border-[#E6E1D6] rounded-xl space-y-1">
                <span className="text-[9px] font-mono text-[#7C7A72] block">CERTIFIED SCHOLAR</span>
                <span className="font-bold text-[#5A5A40]">{searchedCert.studentName}</span>
              </div>
              <div className="bg-white p-3 border border-[#E6E1D6] rounded-xl space-y-1">
                <span className="text-[9px] font-mono text-[#7C7A72] block">STUDENT REGISTER ID</span>
                <span className="font-bold font-mono text-[#5A5A40]">{searchedCert.studentId}</span>
              </div>
              <div className="bg-white p-3 border border-[#E6E1D6] rounded-xl space-y-1">
                <span className="text-[9px] font-mono text-[#7C7A72] block">DATE ARCHIVED</span>
                <span className="font-bold text-[#5A5A40]">{searchedCert.completedAt}</span>
              </div>
              <div className="bg-white p-3 border border-[#E6E1D6] rounded-xl space-y-1">
                <span className="text-[9px] font-mono text-[#7C7A72] block">EXAMINATION SCORE</span>
                <span className="font-bold text-[#D4A373]">{searchedCert.quizScore}% Passing Grade</span>
              </div>
            </div>

            {searchedCert.specialization && (
              <div className="bg-[#FDFBF7] p-3.5 border border-[#E6E1D6] rounded-xl text-xs space-y-1">
                <span className="text-[9px] font-mono text-[#7C7A72] block">ACADEMIC HONORS / SPECIALIZATION</span>
                <p className="font-medium text-amber-800">
                  🏆 Pursued path: <strong>{searchedCert.specialization}</strong>
                </p>
              </div>
            )}

            <div className="bg-[#FDFBF7] p-4 border border-[#E6E1D6] rounded-xl text-xs space-y-3.5">
              <span className="text-[10px] font-bold font-mono text-[#5A5A40] uppercase tracking-wider block">
                Verification Ledger Digital Receipt Signatures:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] text-[#7C7A72]">
                <div className="flex flex-col border-l-2 border-[#D4A373] pl-2.5">
                  <span className="font-serif italic font-bold text-[#5A5A40]">Okello Ben</span>
                  <span className="text-[9px] font-mono">Curriculum & Training Director</span>
                </div>
                <div className="flex flex-col border-l-2 border-[#5A5A40] pl-2.5">
                  <span className="font-serif italic font-bold text-[#5A5A40]">Acen Janet Lydia</span>
                  <span className="text-[9px] font-mono">Dean of Academics</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => handlePrintSearchedCert(searchedCert)}
                className="bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
              >
                Print Certificate Details
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
