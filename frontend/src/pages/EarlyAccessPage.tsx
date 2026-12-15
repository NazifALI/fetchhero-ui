import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { submitEarlyField } from '../services/earlyApi';

/* ═══════════════════════════════════════════════════════════════════════════
   Constants
   ═══════════════════════════════════════════════════════════════════════════ */

const PERSONA_OPTIONS = [
  '🙋 Just me',
  '👨‍👩‍👧 Family',
  '💼 Freelancer',
  '🚀 Solo-preneur',
  '🎓 Student',
  '🏪 Small biz',
  '✈️ Frequent traveler',
];

type Step = 'name' | 'persona' | 'email' | 'done';

interface ChatMsg {
  from: 'bot' | 'user';
  text: string;
}

const BOT_QUESTIONS: Record<Exclude<Step, 'done'>, string> = {
  name: "Hey there! 👋 What's your name?",
  persona: 'Nice to meet you! What brings you to FetchHero?',
  email: "Awesome! What's the best email to reach you at?",
};

function generateSessionId() {
  return `ea_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/* ═══════════════════════════════════════════════════════════════════════════
   Early Access Page
   ═══════════════════════════════════════════════════════════════════════════ */

export default function EarlyAccessPage() {
  const [sessionId] = useState(generateSessionId);
  const [step, setStep] = useState<Step>('name');
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(true);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show typing then reveal first message on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([{ from: 'bot', text: BOT_QUESTIONS.name }]);
      setIsTyping(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [step]);

  const advanceStep = (current: Step): Step => {
    if (current === 'name') return 'persona';
    if (current === 'persona') return 'email';
    return 'done';
  };

  const handleSend = async (e?: FormEvent) => {
    e?.preventDefault();
    const value = input.trim();
    if (!value || step === 'done' || isSending) return;

    setIsSending(true);
    setMessages((prev) => [...prev, { from: 'user', text: value }]);
    setInput('');

    // Store immediately
    try {
      await submitEarlyField({
        session_id: sessionId,
        ...(step === 'name' && { name: value }),
        ...(step === 'persona' && { persona: value }),
        ...(step === 'email' && { email: value }),
      });
    } catch (err) {
      console.error('Early access save failed:', err);
    }

    const nextStep = advanceStep(step);

    // Show typing indicator, then reveal message
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      if (nextStep === 'done') {
        setMessages((prev) => [
          ...prev,
          {
            from: 'bot',
            text: "You’re in 🎉! You’re now part of FetchHero’s early access group, first to use it when we go live. We’ll keep you updated as we get closer so you never lose track of a document again.",
          },
        ]);
      } else {
        const botText =
          nextStep === 'persona'
            ? `Nice to meet you, ${value}! What brings you to FetchHero?`
            : BOT_QUESTIONS[nextStep];
        setMessages((prev) => [...prev, { from: 'bot', text: botText }]);
      }
      setStep(nextStep);
      setIsSending(false);
    }, 1200);
  };

  const handleChipClick = (option: string) => {
    setInput(option);
    inputRef.current?.focus();
  };

  return (
    <div className="h-screen flex flex-col relative bg-white">
      <Helmet>
        <title>Get Early Access — FetchHero</title>
        <meta name="description" content="Sign up for early access to FetchHero — the AI-powered document assistant that lets you upload, search, and chat with your documents." />
        <link rel="canonical" href="https://fetchhero.ai/early-access" />
      </Helmet>
      {/* Blue edge vignette — blue around all edges, white center */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, #bae6fd 100%)' }} />
      {/* Header — matches landing page navbar */}
      <nav className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="FetchHero" className="w-10 h-10 object-contain" />
              <span className="text-xl font-bold" style={{ color: '#1e2840', fontFamily: "'Albert Sans', sans-serif" }}>
                FetchHero
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Fixed headline at top */}
      <div className="relative z-10 text-center pt-4 pb-2 px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
          Get <span className="bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent">Early Access</span>
        </h1>
        <p className="mt-4 text-gray-500 text-base md:text-lg max-w-lg mx-auto">
          Be among the first 100 users to try FetchHero for free! Just answer a few quick questions.
        </p>
      </div>

      {/* Chat area — pushed to bottom */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end px-4 pb-8">

        {/* Chat area */}
        <div className="w-full max-w-lg flex flex-col">
          {/* Messages */}
          <div className="flex-1 max-h-[50vh] overflow-y-auto space-y-3 mb-4 px-1">
            {messages.map((msg, i) => (
              <div key={i} className={`flex chat-msg-enter ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed liquid-glass ${
                    msg.from === 'user'
                      ? 'liquid-glass-user rounded-br-md'
                      : 'liquid-glass-bot rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start chat-msg-enter">
                <div className="liquid-glass liquid-glass-bot rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Persona chips */}
          {step === 'persona' && (
            <div className="flex flex-wrap gap-2 mb-3 px-1 justify-center">
              {PERSONA_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleChipClick(option)}
                  className="rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm text-orange-600 hover:bg-orange-100 hover:border-orange-300 transition-all cursor-pointer"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          {step !== 'done' ? (
            <form onSubmit={handleSend} className="relative">
              <div className="spinning-border-wrap rounded-2xl p-[2px] shadow-lg shadow-sky-200/20">
                <div className="flex items-center gap-2 bg-white rounded-[14px] px-4 py-3">
                  <input
                    ref={inputRef}
                    type={step === 'email' ? 'email' : 'text'}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      step === 'name'
                        ? 'Type your name…'
                        : step === 'persona'
                          ? 'Pick one above or type your own…'
                          : 'your@email.com'
                    }
                    disabled={isSending}
                    className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none disabled:opacity-50"
                    autoComplete={step === 'email' ? 'email' : 'off'}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isSending}
                    className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 flex items-center justify-center text-white shadow-md shadow-orange-300/30 hover:shadow-orange-400/40 transition-all disabled:opacity-40 disabled:shadow-none cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="text-center py-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-400/25 hover:shadow-orange-400/40 transition-all"
              >
                ← Back to FetchHero
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-xs text-gray-400">
        © {new Date().getFullYear()} FetchHero. All rights reserved.
      </footer>
    </div>
  );
}
