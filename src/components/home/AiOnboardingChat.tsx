"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { X, Sparkles, Send } from "lucide-react";

type Step = "hidden" | "greeting" | "ask-name" | "ask-company" | "generating" | "done";

interface ChatMsg {
  from: "ai" | "user";
  text: string;
  typing?: boolean;
}

// ── Loading lines ──────────────────────────────────────
const LOADING_LINES = [
  "analyzing company profile",
  "scanning industry benchmarks",
  "activating Dice AI agents",
  "mapping spend architecture",
  "cross-referencing 500K+ enterprise profiles",
  "generating optimized recommendations",
];

export function AiOnboardingChat() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("hidden");
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [minimized, setMinimized] = useState(false);
  const [loadingLine, setLoadingLine] = useState(0);
  const [loadingDone, setLoadingDone] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addAiMessage = useCallback((text: string, onDone?: () => void) => {
    setMsgs((prev) => [...prev, { from: "ai", text, typing: true }]);
    setTimeout(() => {
      setMsgs((prev) =>
        prev.map((m, i) => (i === prev.length - 1 ? { ...m, typing: false } : m))
      );
      onDone?.();
    }, Math.min(text.length * 18, 1200));
  }, []);

  // auto‑scroll to bottom
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  // Show chat after 3s
  useEffect(() => {
    const timer = setTimeout(() => {
      setStep("greeting");
      addAiMessage("Hi there! 👋 I'm Dice AI. I can instantly show you how Dice will transform your company's spend management.", () => {
        setTimeout(() => {
          addAiMessage("What's your name?", () => setStep("ask-name"));
        }, 600);
      });
    }, 3000);
    return () => clearTimeout(timer);
  }, [addAiMessage]);

  // Focus input when step changes
  useEffect(() => {
    if (["ask-name", "ask-company"].includes(step)) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [step]);

  const addUserMessage = (text: string) => {
    setMsgs((prev) => [...prev, { from: "user", text }]);
  };

  const handleSubmit = () => {
    if (!input.trim()) return;

    if (step === "ask-name") {
      const n = input.trim();
      setName(n);
      addUserMessage(n);
      setInput("");
      setTimeout(() => {
        addAiMessage(`Nice to meet you, ${n}! 🎉 What company are you with?`, () => setStep("ask-company"));
      }, 400);
    } else if (step === "ask-company") {
      const c = input.trim();
      setCompany(c);
      addUserMessage(c);
      setInput("");
      setTimeout(() => {
        addAiMessage(`Perfect! Let me analyze how Dice can transform ${c}'s operations... 🚀`, () => {
          setStep("generating");
          triggerGeneration(c);
        });
      }, 400);
    }
  };

  const triggerGeneration = async (companyValue?: string) => {
    // Animate loading lines
    for (let i = 0; i < LOADING_LINES.length; i++) {
      await new Promise((r) => setTimeout(r, 1200));
      setLoadingLine(i + 1);
    }

    try {
      const companyToSend = companyValue || company;
      console.log("Sending request with:", { name, company: companyToSend });
      const res = await fetch("/api/generate-onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company: companyToSend }),
      });
      
      console.log("Response status:", res.status);
      const data = await res.json();
      console.log("Response data:", data);

      if (data.id) {
        setLoadingDone(true);
        await new Promise((r) => setTimeout(r, 1000));
        router.push(`/demo/${data.id}`);
      } else {
        setStep("greeting");
        addAiMessage("Sorry, something went wrong. Please try again!");
      }
    } catch (error) {
      console.error("Generation error:", error);
      setStep("greeting");
      addAiMessage("Sorry, something went wrong. Please try again!");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  // ── Hidden state ───────────────────────────────────────
  if (step === "hidden") return null;

  // ── Full‑screen generating state ────────────────────────
  if (step === "generating") {
    return (
      <div className="fixed inset-0 z-[9999] bg-[#06060A] flex flex-col items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(255,92,0,0.12) 0%, transparent 70%)" }} />
          {/* Scanning lines */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FF5C00]/40 to-transparent" style={{ animation: "scanLine 3s ease-in-out infinite", top: "30%" }} />
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#7B2FFF]/30 to-transparent" style={{ animation: "scanLine 4s ease-in-out infinite", top: "60%", animationDelay: "1.5s" }} />
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10 max-w-lg w-full px-6 text-center">
          {/* Animated glow ring */}
          <div className="relative w-24 h-24 mx-auto mb-10">
            <div className="absolute inset-0 rounded-full border-2 border-[#FF5C00]/30" style={{ animation: "spin 3s linear infinite" }} />
            <div className="absolute inset-2 rounded-full border border-[#7B2FFF]/40" style={{ animation: "spin 2s linear infinite reverse" }} />
            <div className="absolute inset-4 rounded-full bg-[#FF5C00]/10 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-[#FF5C00]" style={{ animation: "pulse 1.5s ease-in-out infinite" }} />
            </div>
          </div>

          {/* Company name */}
          <h2 className="font-display font-bold text-2xl text-white mb-2">
            Analyzing{" "}
            <span style={{ background: "linear-gradient(135deg, #FF5C00, #7B2FFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {company}
            </span>
          </h2>
          <p className="text-white/50 text-sm mb-10">Dice AI is building your personalized report</p>

          {/* Terminal lines */}
          <div className="text-left space-y-3 font-mono text-sm">
            {LOADING_LINES.map((line, i) => (
              <div
                key={i}
                className="flex items-center gap-2 transition-all duration-500"
                style={{
                  opacity: i < loadingLine ? 1 : 0.15,
                  transform: i < loadingLine ? "translateX(0)" : "translateX(-8px)",
                }}
              >
                <span className={i < loadingLine ? "text-[#00C896]" : "text-white/20"}>
                  {i < loadingLine ? "✓" : ">"}
                </span>
                <span className={i < loadingLine ? "text-white/80" : "text-white/20"}>
                  {line}...
                </span>
                {i === loadingLine - 1 && !loadingDone && (
                  <span className="ml-1 w-1.5 h-4 bg-[#FF5C00] animate-pulse" />
                )}
              </div>
            ))}
          </div>

          {/* Done state */}
          {loadingDone && (
            <div className="mt-8 animate-in fade-in">
              <div className="text-[#00C896] font-semibold text-sm flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-[#00C896] rounded-full animate-pulse" />
                Report ready — redirecting...
              </div>
            </div>
          )}

          {/* Progress bar */}
          <div className="mt-8 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: loadingDone ? "100%" : `${(loadingLine / LOADING_LINES.length) * 90}%`,
                background: "linear-gradient(90deg, #FF5C00, #7B2FFF, #00C896)",
              }}
            />
          </div>
        </div>

        <style>{`
          @keyframes scanLine {
            0%, 100% { opacity: 0; transform: translateY(-20px); }
            50% { opacity: 1; transform: translateY(20px); }
          }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  // ── Minimized state ─────────────────────────────
  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-[#FF5C00] text-white shadow-2xl shadow-orange-500/40 flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Sparkles className="w-6 h-6" />
      </button>
    );
  }

  // ── Chat interface ──────────────────────────────
  return (
    <div className="fixed bottom-6 right-6 z-[90] w-[380px] max-h-[520px] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0d0d14]/95 backdrop-blur-2xl animate-in slide-in-from-bottom-5 fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/8" style={{ background: "linear-gradient(135deg, rgba(255,92,0,0.15), rgba(123,47,255,0.10))" }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#FF5C00] flex items-center justify-center shadow-lg shadow-orange-500/30">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Dice AI</div>
            <div className="text-white/40 text-[10px] flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[#00C896] rounded-full animate-pulse" /> Online
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setMinimized(true)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white/80">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeWidth={2} d="M20 12H4" /></svg>
          </button>
          <button onClick={() => setStep("hidden")} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white/80">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[200px] max-h-[360px]">
        {msgs.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
              msg.from === "ai"
                ? "bg-white/8 text-white/90 rounded-bl-sm"
                : "bg-[#FF5C00] text-white rounded-br-sm"
            }`}>
              {msg.typing ? (
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </span>
              ) : msg.text}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>


      {/* Input */}
      {(step === "ask-name" || step === "ask-company") && (
        <div className="px-3 pb-3">
          <div className="flex items-center gap-2 bg-white/8 rounded-xl px-3 py-2 border border-white/10 focus-within:border-[#FF5C00]/50 transition-colors">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                step === "ask-name" ? "Your name..." :
                "Company name..."
              }
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none"
            />
            <button
              onClick={handleSubmit}
              className="w-8 h-8 rounded-lg bg-[#FF5C00] flex items-center justify-center text-white hover:bg-[#FF7A30] transition-colors shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
