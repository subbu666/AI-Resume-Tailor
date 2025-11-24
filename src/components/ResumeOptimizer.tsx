import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Upload,
  Sparkles,
  Copy,
  Download,
  CheckCircle,
  AlertCircle,
  Loader,
  Moon,
  Sun,
  Briefcase,
  Code,
  Palette,
  BarChart,
  Megaphone,
  Users,
} from "lucide-react";

/**
 * ResumeOptimizer.tsx
 * Single-file premium UI component that integrates with Gemini API.
 *
 * Requirements:
 *  - Vite + React + Tailwind CSS
 *  - env: VITE_GEMINI_API_KEY
 *  - `npm install framer-motion lucide-react`
 *
 * Note: For production security, do not expose API keys client-side.
 *       Use a server-side proxy to hold the key. This file uses the
 *       key from VITE_GEMINI_API_KEY for quick front-end testing.
 */

/* ---------------------- Small helper components ---------------------- */

/** Simple decorative gradient blob */
function GradientBlob() {
  return (
    <svg
      className="absolute inset-0 w-full h-full -z-10 pointer-events-none"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="50%" stopColor="#ec4899" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <g>
        <ellipse cx="20%" cy="25%" rx="500" ry="300" fill="url(#g1)" />
        <ellipse cx="80%" cy="70%" rx="420" ry="280" fill="url(#g1)" />
      </g>
    </svg>
  );
}

/** Lightweight confetti explosion (visual only) */
function ConfettiExplosion() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-start justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-24"
      >
        <div className="w-64 h-64 overflow-visible">
          <svg width="256" height="256" viewBox="0 0 256 256">
            <g transform="translate(128,128)">
              <circle r="4" fill="#F472B6" cx="-40" cy="-60" />
              <circle r="4" fill="#60A5FA" cx="25" cy="-55" />
              <circle r="4" fill="#34D399" cx="70" cy="-20" />
              <circle r="4" fill="#A78BFA" cx="-10" cy="10" />
              <circle r="4" fill="#FDBA74" cx="-60" cy="30" />
            </g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------------- Main component ---------------------- */

interface ResumeOptimizerProps {
  onBack: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

const jobRoles = [
  { value: "software_engineer", label: "Software Engineer", icon: Code },
  { value: "data_analyst", label: "Data Analyst", icon: BarChart },
  { value: "product_manager", label: "Product Manager", icon: Briefcase },
  { value: "designer", label: "Designer", icon: Palette },
  { value: "marketing", label: "Marketing Specialist", icon: Megaphone },
  { value: "hr", label: "HR Manager", icon: Users },
];

export default function ResumeOptimizer({
  onBack,
  darkMode,
  setDarkMode,
}: ResumeOptimizerProps) {
  const [resumeText, setResumeText] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [enhancedResume, setEnhancedResume] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [copied, setCopied] = useState(false);

  // Basic local cooldown to reduce 429 risk (frontend-only)
  const [lastCallAt, setLastCallAt] = useState<number | null>(null);
  const MIN_CALL_GAP_MS = 2500; // 2.5 seconds minimum gap

  const handleEnhance = async () => {
    setError("");
    setEnhancedResume("");

    if (!resumeText.trim()) {
      setError("Please enter your resume text.");
      return;
    }
    if (!selectedRole) {
      setError("Please select a job role.");
      return;
    }

    // local rate limiting guard (frontend)
    const now = Date.now();
    if (lastCallAt && now - lastCallAt < MIN_CALL_GAP_MS) {
      setError("You're requesting too fast. Please wait a moment and try again.");
      return;
    }
    setLastCallAt(now);

    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error(
          "Gemini API key missing. Add VITE_GEMINI_API_KEY to your .env file."
        );
      }

      // Construct Gemini prompt
      const roleReadable = selectedRole.replace(/_/g, " ");
      const promptText = `You are an expert resume writer and ATS optimization specialist.
Rewrite the following resume content to be highly professional, ATS-optimized, and tailored for ${roleReadable} positions.
Guidelines:
- Use strong action verbs (Led, Architected, Spearheaded, etc.)
- Emphasize measurable impact and quantifiable achievements when possible
- Add industry-specific keywords relevant to ${roleReadable}
- Keep bullet point structure and preserve original meaning
- Return the improved resume text only (no commentary)

Resume Content:
${resumeText}`;

      // Gemini endpoint - uses API key query param for quick frontend testing.
      // NOTE: For production, use a secure server-side proxy to keep the key secret.
      const endpoint =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

const body = {
  contents:[
    {
      role:"user",
      parts:[ { text: promptText } ]
    }
  ],
  generationConfig:{
    temperature:0.7,
    maxOutputTokens:2048
  }
};
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (res.status === 429) {
        throw new Error("Rate limit reached (429). Please slow down or use a backend proxy.");
      }
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Gemini API error ${res.status}: ${txt || res.statusText}`);
      }

      const data = await res.json();

      // Pick the returned text safely
      // structure: data.candidates?.[0]?.content?.parts?.[0]?.text
      const enhanced =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        data?.candidates?.[0]?.output?.[0]?.content ||
        data?.output?.[0]?.content?.[0]?.text ||
        "";

      if (!enhanced) {
        throw new Error("No response from Gemini. Try again or check your API key.");
      }

      setEnhancedResume(enhanced);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } catch (err: any) {
      setError(err?.message || "Failed to enhance resume. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!enhancedResume) return;
    navigator.clipboard.writeText(enhancedResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!enhancedResume) return;
    const blob = new Blob([enhancedResume], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "enhanced-resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`min-h-screen relative overflow-hidden ${
        darkMode
          ? "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
          : "bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
      }`}
    >
      {/* Decorative background */}
      <GradientBlob />

      {/* Confetti */}
      {showConfetti && <ConfettiExplosion />}

      <div className="relative z-10">
        <div className="container mx-auto px-6 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <motion.button
              onClick={onBack}
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl ${
                darkMode
                  ? "bg-white/10 border-white/20 text-white hover:bg-white/20"
                  : "bg-white/60 border-white/60 text-slate-900 hover:bg-white"
              } backdrop-blur-xl border transition-all duration-300`}
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </motion.button>

            <motion.button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-4 rounded-2xl ${
                darkMode ? "bg-white/10 border-white/20" : "bg-black/5 border-black/10"
              } backdrop-blur-xl border hover:scale-110 transition-all duration-300`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {darkMode ? (
                <Sun className="w-6 h-6 text-yellow-300" />
              ) : (
                <Moon className="w-6 h-6 text-slate-700" />
              )}
            </motion.button>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
            <h1
              className={`text-5xl md:text-6xl font-bold text-center mb-4 ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Transform Your Resume
            </h1>
            <p className={`text-xl text-center mb-12 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              Let AI craft the perfect resume for your dream job
            </p>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Input */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className={`${
                  darkMode ? "bg-white/5 border-white/10" : "bg-white/60 border-white/60"
                } backdrop-blur-xl rounded-3xl p-8 border`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-white" />
                  </div>
                  <h2 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>Your Resume</h2>
                </div>

                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your resume content here or describe your experience..."
                  className={`w-full h-64 p-6 rounded-2xl resize-none ${
                    darkMode
                      ? "bg-slate-900/50 border-white/10 text-white placeholder-slate-400"
                      : "bg-white/80 border-slate-200 text-slate-900 placeholder-slate-400"
                  } border focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300`}
                />

                <div className="mt-6">
                  <label
                    className={`block text-sm font-semibold mb-3 ${darkMode ? "text-slate-200" : "text-slate-700"}`}
                  >
                    Select Job Role
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {jobRoles.map((role) => {
                      const Icon = role.icon;
                      return (
                        <motion.button
                          key={role.value}
                          onClick={() => setSelectedRole(role.value)}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            selectedRole === role.value
                              ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-pink-500/20"
                              : darkMode
                              ? "border-white/10 bg-slate-900/50 hover:border-white/30"
                              : "border-slate-200 bg-white/80 hover:border-purple-300"
                          }`}
                        >
                          <Icon
                            className={`w-6 h-6 mx-auto mb-2 ${
                              selectedRole === role.value ? "text-purple-500" : darkMode ? "text-slate-300" : "text-slate-600"
                            }`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              selectedRole === role.value ? "text-purple-500" : darkMode ? "text-slate-200" : "text-slate-700"
                            }`}
                          >
                            {role.label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <motion.button
                  onClick={handleEnhance}
                  disabled={isLoading || !resumeText.trim() || !selectedRole}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-6 py-5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-white font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    {isLoading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        Enhancing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Enhance My Resume
                      </>
                    )}
                  </span>
                </motion.button>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 p-4 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center gap-3"
                    >
                      <AlertCircle className="w-5 h-5 text-red-400" />
                      <span className="text-red-400 text-sm">{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Right: Output */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className={`${
                  darkMode ? "bg-white/5 border-white/10" : "bg-white/60 border-white/60"
                } backdrop-blur-xl rounded-3xl p-8 border`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <h2 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                      Enhanced Result
                    </h2>
                  </div>

                  {enhancedResume && (
                    <div className="flex gap-2">
                      <motion.button
                        onClick={handleCopy}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 rounded-xl ${darkMode ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"} transition-all duration-300`}
                        aria-label="Copy enhanced resume"
                      >
                        {copied ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Copy className={`w-5 h-5 ${darkMode ? "text-white" : "text-slate-700"}`} />}
                      </motion.button>
                      <motion.button
                        onClick={handleDownload}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 rounded-xl ${darkMode ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"} transition-all duration-300`}
                        aria-label="Download enhanced resume"
                      >
                        <Download className={`w-5 h-5 ${darkMode ? "text-white" : "text-slate-700"}`} />
                      </motion.button>
                    </div>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {!enhancedResume && !isLoading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                          <Sparkles className={`w-12 h-12 ${darkMode ? "text-purple-400" : "text-purple-600"}`} />
                        </div>
                        <p className={`text-lg ${darkMode ? "text-slate-300" : "text-slate-600"}`}>Your enhanced resume will appear here</p>
                      </div>
                    </motion.div>
                  )}

                  {isLoading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          <Sparkles className="w-12 h-12 text-white" />
                        </motion.div>
                        <p className={`text-lg font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>AI is crafting your perfect resume...</p>
                      </div>
                    </motion.div>
                  )}

                  {enhancedResume && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`p-6 rounded-2xl ${darkMode ? "bg-slate-900/50 border-green-400/30" : "bg-green-50 border-green-200"} border h-[450px] overflow-y-auto`}>
                      <p className={`whitespace-pre-wrap leading-relaxed ${darkMode ? "text-slate-200" : "text-slate-800"}`}>{enhancedResume}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
