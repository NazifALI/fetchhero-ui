import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuthStore } from '../stores/authStore';
import MacDownloadLink from '../components/ui/MacDownloadLink';
import { macDownloadDescription } from '../config/macDownload';
import PricingSection from '../components/PricingSection';
import Reveal from '../components/ui/Reveal';
import { useReveal } from '../hooks/useReveal';
import { BILLING_CATALOG } from '../config/billing';

/* ═══════════════════════════════════════════════════════════════════════════
   Icons & Shared Components
   ═══════════════════════════════════════════════════════════════════════════ */

function LogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <img src={`${import.meta.env.BASE_URL}logo.png`} alt="FetchHero — AI document assistant" className={`${className} object-contain`} />
  );
}

function CheckIcon({ className = 'w-5 h-5 text-emerald-500' }: { className?: string }) {
  return (
    <svg className={`${className} shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Navbar
   ═══════════════════════════════════════════════════════════════════════════ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#security', label: 'Security' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
    { href: '/blog/chatgpt-for-your-documents', label: 'Blog' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-2 cursor-pointer">
            <LogoMark className="w-15 h-15" />
            <span className="text-xl font-bold" style={{ color: '#1e2840', fontFamily: "'Albert Sans', sans-serif" }}>
              FetchHero
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.href} to={link.href} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  {link.label}
                </a>
              ),
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-400/25 hover:shadow-orange-400/40 transition-all"
              >
                Go to Dashboard →
              </Link>
            ) : (
              <>
                <MacDownloadLink
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-400/25 hover:shadow-orange-400/40 transition-all"
                />
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden rounded-lg p-2 text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white py-4 space-y-1">
            {navLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link key={link.href} to={link.href} onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:text-gray-900">
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-sm text-gray-600 hover:text-gray-900">
                  {link.label}
                </a>
              ),
            )}
            <div className="px-4 pt-3 flex flex-col gap-2">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="text-center text-sm font-medium text-gray-600 py-2" hidden>
                    Sign in
                  </Link>
                  <MacDownloadLink
                    className="rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2.5 text-center text-sm font-semibold text-white"
                  />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Hero Section
   ═══════════════════════════════════════════════════════════════════════════ */

const TYPEWRITER_PHRASES = [
  "Where's my car insurance document?",
  'What was my electricity bill in January?',
  "Show me the kids' school enrollment forms",
  'How much did I pay for the dental visit?',
  'Find the lease agreement for my apartment',
  'What are the terms of my warranty?',
];

function useTypewriter(phrases: string[], typingSpeed = 60, pauseMs = 2000, deleteSpeed = 30) {
  const [display, setDisplay] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    let charIndex = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      if (!isDeleting) {
        charIndex++;
        setDisplay(phrase.slice(0, charIndex));
        if (charIndex === phrase.length) {
          timer = setTimeout(() => {
            isDeleting = true;
            tick();
          }, pauseMs);
          return;
        }
        timer = setTimeout(tick, typingSpeed);
      } else {
        charIndex--;
        setDisplay(phrase.slice(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          return;
        }
        timer = setTimeout(tick, deleteSpeed);
      }
    }

    tick();
    return () => clearTimeout(timer);
  }, [phraseIndex, phrases, typingSpeed, pauseMs, deleteSpeed]);

  return display;
}

function AnimatedSearchBar() {
  const text = useTypewriter(TYPEWRITER_PHRASES);

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute -inset-1 bg-gradient-to-r from-orange-400/30 via-amber-300/30 to-sky-400/30 rounded-2xl blur-xl" />
      <div className="relative flex items-center gap-3 rounded-2xl border border-gray-200/80 bg-white px-5 py-4 shadow-xl">
        <LogoMark className="w-10 h-10 shrink-0" />
        <div className="flex-1 min-w-0">
          <span className="text-base text-gray-800">{text}</span>
          <span className="inline-block w-[2px] h-5 bg-orange-400 align-middle ml-0.5 animate-pulse" />
        </div>
        <div className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-400/25">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-36">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50/50 to-sky-50" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse" />
      <div
        className="absolute top-40 right-10 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-pulse"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-20 left-1/3 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: '4s' }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 mb-6">
          <span className="text-base">✦</span>
          AI document assistant
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]" style={{ color: '#1e2840' }}>
          Find any document the {' '}
          <span className="bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent italic">
            moment you need it. 
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
          No more digging through folders. Just ask. FetchHero pulls the answer straight from your files.
        </p>

        <div className="mt-10">
          <AnimatedSearchBar />
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <MacDownloadLink
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-orange-400/25 hover:shadow-orange-400/40 hover:scale-[1.02] transition-all"
          >
            <ArrowIcon />
          </MacDownloadLink>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            See how it works
          </a>
        </div>

        <p className="mt-5 text-sm text-gray-500">{macDownloadDescription()}</p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Document Funnel — Scroll-Driven
   ═══════════════════════════════════════════════════════════════════════════ */

const FLOATING_DOCS = [
  { type: 'gov-id', x: 5, y: 8, rot: -12, s: 1 },
  { type: 'receipt', x: 72, y: 12, rot: 10, s: 0.85 },
  { type: 'tax-form', x: 35, y: 18, rot: -7, s: 0.9 },
  { type: 'mail', x: 88, y: 5, rot: 8, s: 0.95 },
  { type: 'invoice', x: 18, y: 35, rot: -8, s: 0.8 },
  { type: 'bank-statement', x: 82, y: 32, rot: 12, s: 0.95 },
  { type: 'medical-record', x: 50, y: 5, rot: 6, s: 0.9 },
  { type: 'spreadsheet', x: 8, y: 55, rot: -14, s: 0.85 },
  { type: 'passport', x: 62, y: 42, rot: -6, s: 0.88 },
  { type: 'insurance-card', x: 92, y: 48, rot: 9, s: 0.92 },
  { type: 'recipe', x: 28, y: 52, rot: -11, s: 1 },
  { type: 'contract', x: 75, y: 55, rot: 5, s: 0.82 },
];

const DOC_IMAGES: Record<string, string> = {
  'gov-id': `${import.meta.env.BASE_URL}docs/gov-id.png`,
  'receipt': `${import.meta.env.BASE_URL}docs/receipt.png`,
  'tax-form': `${import.meta.env.BASE_URL}docs/tax-form.png`,
  'mail': `${import.meta.env.BASE_URL}docs/mail.png`,
  'invoice': `${import.meta.env.BASE_URL}docs/invoice.png`,
  'bank-statement': `${import.meta.env.BASE_URL}docs/bank-statement.png`,
  'medical-record': `${import.meta.env.BASE_URL}docs/medical-record.png`,
  'spreadsheet': `${import.meta.env.BASE_URL}docs/spreadsheet.png`,
  'passport': `${import.meta.env.BASE_URL}docs/passport.png`,
  'insurance-card': `${import.meta.env.BASE_URL}docs/insurance-card.png`,
  'recipe': `${import.meta.env.BASE_URL}docs/recipe.png`,
  'contract': `${import.meta.env.BASE_URL}docs/contract.png`,
};

const STEPS = [
  {
    num: '01',
    title: 'Upload anything',
    description: 'Drop in PDFs, photos, emails, spreadsheets — any format. We handle rest.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Chat naturally',
    description: 'Ask questions your way. No keywords, no filters, no folders.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Get answers',
    description: 'Exact answers and documents you need, pulled straight from your own files.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Share instantly',
    description: "Send a secure link in seconds even if they don't have an account.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
      </svg>
    ),
  },
];

function DocumentFunnelSection() {
  const funnelRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const el = funnelRef.current;
          if (!el) { ticking = false; return; }

          const rect = el.getBoundingClientRect();
          const travel = el.offsetHeight;
          if (travel <= 0) { ticking = false; return; }
          // Start progress as soon as section enters viewport from bottom
          const scrolled = window.innerHeight - rect.top;
          setProgress(Math.max(0, Math.min(1, scrolled / travel)));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  // Text only fully visible after all documents have disappeared
  const textOpacity = progress < 0.85 ? 0 : Math.min(1, (progress - 0.85) / 0.15);
  const textScale = lerp(0.8, 1, Math.min(1, textOpacity));

  // Funnel convergence point: bottom center of viewport (inverted triangle)
  const funnelX = 50;
  const funnelY = 88;

  return (
    <section id="simple-as-fetch" className="relative bg-white">
      {/* Scroll-driven funnel area */}
      <div ref={funnelRef} style={{ height: '150vh' }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <Reveal className="h-full">
          {/* Convergence glow */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-orange-200/40 to-sky-200/40 blur-3xl"
            style={{
              left: `${funnelX}%`,
              top: `${funnelY}%`,
              opacity: progress > 0.5 ? Math.min(0.8, (progress - 0.5) * 2) : 0,
            }}
          />

          {/* Floating documents — two-phase linear funnel */}
          {FLOATING_DOCS.map((doc, i) => {
            const stagger = i * 0.015;
            const docProg = Math.max(0, Math.min(1, (progress - stagger) / (1 - stagger)));

            // Phase 1 (0–0.5): converge diagonally to a center gather point
            // Phase 2 (0.5–1): drop straight down from gather point to funnel
            const gatherX = 50;
            const gatherY = funnelY - 25;
            const split = 0.8;

            let x: number, y: number;
            if (docProg <= split) {
              const t = docProg / split;
              x = lerp(doc.x, gatherX, t);
              y = lerp(doc.y, gatherY, t);
            } else {
              const t = (docProg - split) / (1 - split);
              x = lerp(gatherX, funnelX, t);
              y = lerp(gatherY, funnelY, t);
            }

            const rot = lerp(doc.rot, 0, Math.min(1, docProg / split));
            const scale = lerp(doc.s, 0.1, docProg * docProg);
            const opacity = docProg > 0.75 ? Math.max(0, 1 - (docProg - 0.75) / 0.25) : 1;

            return (
              <div
                key={i}
                className="absolute pointer-events-none"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
                  opacity,
                  willChange: 'transform, opacity',
                }}
              >
                <img
                  src={DOC_IMAGES[doc.type]}
                  alt={doc.type.replace(/-/g, ' ')}
                  className="w-24 sm:w-28 rounded-lg shadow-2xl border border-gray-100/80 object-cover"
                  draggable={false}
                />
              </div>
            );
          })}

          {/* Text at the funnel point — docs disappear behind this */}
          <div
            className="absolute inset-x-0 z-10 pointer-events-none flex justify-center"
            style={{
              top: `${funnelY}%`,
              transform: `translateY(-50%) scale(${textScale})`,
              opacity: textOpacity,
            }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight text-center">
              Simple as{' '}
              <span className="italic bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent">
                fetch
              </span>
            </h2>
          </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll anchor — offset so sticky "Simple as fetch" sits at top with grid visible */}
      <div id="features" className="scroll-mt-16" />
      {/* Steps grid — directly under the funnel heading */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-20 md:pt-8 md:pb-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 100}>
              <div className="relative group">
                <div className="text-6xl font-bold text-gray-100 group-hover:text-orange-100 transition-colors">
                  {step.num}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-100 to-sky-100 flex items-center justify-center text-orange-600">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Features Section — Sticky Scroll Two-Column
   ═══════════════════════════════════════════════════════════════════════════ */

const FEATURE_STEPS = [
  {
    num: '01',
    tag: '✦ Upload',
    tagColor: 'bg-sky-100 text-sky-700',
    title: (
      <>
        Bring everything <span className="italic">together</span>
      </>
    ),
    description:
      'Drop in photos, PDFs, letters or integrate with your email inbox and WhatsApp. Everything that matters, in one place. No sorting required.'
  },
  {
    num: '02',
    tag: '✦ Understand',
    tagColor: 'bg-violet-100 text-violet-700',
    title: (
      <>
        <span className="italic">No</span> organization needed
      </>
    ),
    description:
      'FetchHero understands your documents automatically, so you never have to sort, tag, or remember where anything lives.'
  },
  {
    num: '03',
    tag: '✦ Search',
    tagColor: 'bg-orange-100 text-orange-700',
    title: (
      <>
        Ask in <span className="italic">plain English</span>
      </>
    ),
    description:
      "Just ask and get the exact answer. No searching, no guessing, no digging through folders.",
  },
  {
    num: '04',
    tag: '✦ Share',
    tagColor: 'bg-emerald-100 text-emerald-700',
    title: (
      <>
        Share with <span className="italic">anyone</span>
      </>
    ),
    description:
      "Send the right document in seconds, even if they don't have FetchHero. No attachments, no back-and-forth.",
  },
];

/* ── Phone Frame & Screen Mockups ─────────────────────────────────────── */

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[280px] aspect-[9/16] rounded-[2rem] border-2 border-gray-200 bg-white shadow-xl overflow-hidden flex flex-col">
      <div className="px-4 py-3 bg-blue-300 flex items-center gap-2">
        <LogoMark className="w-8 h-8" />
        <span className="text-sm font-semibold text-blue-900">Fetchhero</span>
      </div>
      <div className="flex-1 flex flex-col p-4 gap-3 overflow-hidden">{children}</div>
    </div>
  );
}

function DocCard({ icon, children }: { icon: 'doc' | 'img' | 'shield'; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs text-gray-800">
      {icon === 'doc' && (
        <svg className="w-4 h-4 text-orange-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 22a2 2 0 01-2-2V4a2 2 0 012-2h8l6 6v12a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 2v5a1 1 0 001 1h5M10 9H8M16 13H8M16 17H8" />
        </svg>
      )}
      {icon === 'img' && (
        <svg className="w-4 h-4 text-sky-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 00-2.828 0L6 21" />
        </svg>
      )}
      {icon === 'shield' && (
        <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 01-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 011-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 011.52 0C14.51 3.81 17 5 19 5a1 1 0 011 1z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
        </svg>
      )}
      <span>{children}</span>
    </div>
  );
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="self-end rounded-xl rounded-br-sm bg-gradient-to-r from-orange-400 to-amber-400 px-3.5 py-2 text-xs text-white max-w-[85%]">
      {children}
    </div>
  );
}

function AiBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="self-start rounded-xl rounded-bl-sm bg-gray-100 px-3.5 py-2.5 text-xs text-gray-700 max-w-[85%] leading-relaxed">
      {children}
    </div>
  );
}

function FeatureUploadMockup() {
  return (
    <PhoneFrame>
      <p className="text-xs font-semibold text-gray-900">Upload Documents</p>
      <div className="rounded-lg border-2 border-dashed border-gray-200 py-5 flex flex-col items-center gap-1.5">
        <svg className="w-7 h-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 13v8M4 14.899A7 7 0 1115.71 8h1.79a4.5 4.5 0 012.5 8.242M8 17l4-4 4 4" />
        </svg>
        <p className="text-[11px] text-gray-400">Drop files here or tap to browse</p>
      </div>
      <DocCard icon="doc">lease_agreement.pdf</DocCard>
      <DocCard icon="img">vaccination_card.jpg</DocCard>
    </PhoneFrame>
  );
}

function FeatureAnalysisMockup() {
  return (
    <PhoneFrame>
      <UserBubble>Find my lease from last April</UserBubble>
      <AiBubble>
        Found it! Here&apos;s your lease agreement signed April 2025:
      </AiBubble>
      <DocCard icon="doc">lease_agreement_2025.pdf</DocCard>
    </PhoneFrame>
  );
}

function FeatureChatMockup() {
  return (
    <PhoneFrame>
      <UserBubble>What&apos;s the monthly rent?</UserBubble>
      <AiBubble>
        Based on your lease agreement:
        <br /><br />
        <strong>Monthly rent:</strong> $2,150<br />
        <strong>Due date:</strong> 1st of each month<br />
        <strong>Lease ends:</strong> March 2026
      </AiBubble>
    </PhoneFrame>
  );
}

function FeatureShareMockup() {
  return (
    <PhoneFrame>
      <UserBubble>Share this with my tenant</UserBubble>
      <AiBubble>Here&apos;s a secure link (expires in 7 days):</AiBubble>
      <div className="flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-2.5 text-[11px] text-orange-600 break-all">
        <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
        </svg>
        fetch.hero/s/a8x2k9
      </div>
      <DocCard icon="shield">
        <span className="text-[10px] text-gray-500">Link is encrypted &amp; expires automatically</span>
      </DocCard>
    </PhoneFrame>
  );
}

/* ── Sticky Scroll Section ───────────────────────────────────────────── */

const STEP_ACCENT = ['border-sky-400', 'border-violet-400', 'border-orange-400', 'border-emerald-400'];
const STEP_GLOW = [
  'from-sky-400/20 to-sky-200/10',
  'from-violet-400/20 to-violet-200/10',
  'from-orange-400/20 to-amber-200/10',
  'from-emerald-400/20 to-emerald-200/10',
];

function FeaturesSection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;

    const observers = els.map((el, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveStep(index);
        },
        // Narrow 10% band at the vertical center of the viewport
        { rootMargin: '-45% 0px -45% 0px' },
      );
      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const mockups = [
    <FeatureUploadMockup key="upload" />,
    <FeatureAnalysisMockup key="analysis" />,
    <FeatureChatMockup key="chat" />,
    <FeatureShareMockup key="share" />,
  ];

  // Position-aware exit: above-active slides up+out, below-active waits below
  const getMockupClasses = (i: number) => {
    if (i === activeStep) return 'opacity-100 translate-y-0 scale-100 rotate-0';
    if (i < activeStep) return 'opacity-0 -translate-y-16 scale-90 -rotate-3 pointer-events-none';
    return 'opacity-0 translate-y-16 scale-90 rotate-3 pointer-events-none';
  };

  return (
    <section id="how-it-works" className="bg-gradient-to-b from-gray-50 to-white">
      <Reveal className="pt-20 md:pt-32 pb-10 text-center mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
          Everything you need to
          <br />
          <span className="italic bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent">
            never lose a document again
          </span>
        </h2>
      </Reveal>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* Left column — scrollable steps */}
          <div>
            {FEATURE_STEPS.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={`flex items-center py-12 first:pt-8 ${
                  i === FEATURE_STEPS.length - 1
                    ? 'lg:sticky lg:top-[35vh] lg:min-h-0 lg:pb-[40vh] min-h-[60vh]'
                    : 'min-h-[60vh] lg:min-h-[80vh]'
                }`}
              >
                <Reveal>
                  <div
                    className={`transition-all duration-500 ease-out border-l-[3px] pl-6 ${
                      activeStep === i
                        ? `opacity-100 translate-x-0 ${STEP_ACCENT[i]}`
                        : 'lg:opacity-20 lg:-translate-x-1 border-transparent'
                    }`}
                  >
                    <span className="text-xs font-mono font-semibold text-gray-400 tracking-widest">
                      {step.num} / 04
                    </span>
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${step.tagColor} ml-3`}
                    >
                      {step.tag}
                    </div>
                    <h3 className="mt-4 text-2xl md:text-3xl font-bold text-gray-900">{step.title}</h3>
                    <p className="mt-4 text-gray-600 leading-relaxed max-w-md">{step.description}</p>

                    {/* Mobile: show mockup inline under each step */}
                    <div className="mt-8 lg:hidden">{mockups[i]}</div>
                  </div>
                </Reveal>
              </div>
            ))}
            {/* No spacer needed — last step is sticky */}
          </div>

          {/* Right column — sticky cross-fading mockup (desktop only) */}
          <div className="hidden lg:flex items-center sticky top-0 h-screen">
            <Reveal className="relative w-full">
              {/* Glow — shifts color per step */}
              <div
                className={`absolute -inset-4 bg-gradient-to-br ${STEP_GLOW[activeStep]} rounded-3xl blur-2xl transition-all duration-700`}
              />
              <div className="relative grid">
                {mockups.map((mockup, i) => (
                  <div
                    key={i}
                    className={`col-start-1 row-start-1 transition-all duration-700 ${getMockupClasses(i)}`}
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    aria-hidden={activeStep !== i}
                  >
                    {mockup}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Integrations & Reminders — Two-column split
   ═══════════════════════════════════════════════════════════════════════════ */

function IntegrationsSection() {
  return (
    <section className="py-20 md:py-28 mb-12 md:mb-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row">
          {/* Left — Integrations */}
          <Reveal className="flex-1 pr-0 md:pr-12 lg:pr-16 pb-12 md:pb-0">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-sky-100 text-orange-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                </svg>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                ✦ Coming Soon
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-4">
              Multi-platform{' '}
              <span className="italic bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent">
                integrations
              </span>
            </h3>
            <p className="text-gray-500 leading-relaxed mb-6">
              Forward documents via WhatsApp or push an attachment from your inbox. Centralizing your files from where you see them.
            </p>

            {/* Platform logos */}
            <div className="flex items-center gap-5 mb-8">
              {/* Gmail */}
              <div className="group flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:border-orange-200 transition-all duration-300">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#6b7fa3">
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">Gmail</span>
              </div>

              {/* WhatsApp */}
              <div className="group flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:border-orange-200 transition-all duration-300">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#6b7fa3">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">WhatsApp</span>
              </div>

              {/* Outlook */}
              <div className="group flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:border-orange-200 transition-all duration-300">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#6b7fa3">
                    <path d="M7.88 12.04q0 .45-.11.87-.1.41-.33.74-.22.33-.58.52-.37.2-.87.2t-.85-.2q-.35-.21-.57-.55-.22-.33-.33-.75-.1-.42-.1-.86t.1-.87q.1-.43.34-.76.22-.34.59-.54.36-.2.87-.2t.86.2q.35.21.57.55.22.34.31.77.1.43.1.88zM24 12v9.38q0 .46-.33.8-.33.32-.8.32H7.13q-.46 0-.8-.33-.32-.33-.32-.8V18H1q-.41 0-.7-.3-.3-.29-.3-.7V7q0-.41.3-.7Q.58 6 1 6h6.5V2.55q0-.44.3-.75.3-.3.75-.3h12.9q.44 0 .75.3.3.3.3.75V10.85l1.24.72h.01q.1.07.18.18.07.12.07.25zm-6-8.25v3h3v-3zm0 4.5v3h3v-3zm0 4.5v1.83l3.05-1.83zm-5.25-9v3h3.75v-3zm0 4.5v3h3.75v-3zm0 4.5v2.03l2.41 1.5 1.34-.8v-2.73zM9 3.75V6h2l.13.01.12.04v-2.3zM5.98 15.98q.9 0 1.6-.3.7-.32 1.19-.86.48-.55.73-1.28.25-.74.25-1.61 0-.83-.25-1.55-.24-.71-.71-1.24t-1.15-.83q-.68-.3-1.55-.3-.92 0-1.64.3-.71.3-1.2.85-.5.54-.75 1.3-.25.74-.25 1.63 0 .85.26 1.56.26.72.74 1.23.48.52 1.17.81.69.3 1.56.3zM7.5 21h12.39L12 16.08V17q0 .41-.3.7-.29.3-.7.3H7.5zm15-.13v-7.24l-5.9 3.54Z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">Outlook</span>
              </div>

              {/* Chrome Extension */}
              <div className="group flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:border-orange-200 transition-all duration-300">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="#6b7fa3">
                    <path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">Chrome</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-gray-600">Auto-ingest important attachments straight from your inbox</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-gray-600">Forward invoices, bills, or photos through WhatsApp</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-gray-600">Save web pages as you browse with the Chrome extension</span>
              </div>
            </div>
          </Reveal>

          {/* Right — Reminders */}
          <Reveal className="flex-1 pl-0 md:pl-12 lg:pl-16 pt-12 md:pt-0 border-t md:border-t-0 md:border-l border-gray-200" delay={150}>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-sky-100 text-orange-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                </svg>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                ✦ Coming Soon
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-4">
              Intelligent{' '}
              <span className="italic bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent">
                reminders
              </span>
            </h3>
            <p className="text-gray-500 leading-relaxed mb-6">
              FetchHero automatically extracts important dates — prescription refills, insurance policy expiry and more.
            </p>

            {/* Notification mockup */}
            <div className="mb-8 relative rounded-xl bg-white/40 backdrop-blur-xl border border-white/20 p-3 shadow-lg hover:bg-white/70 hover:shadow-xl hover:border-orange-300/40 transition-all duration-300 cursor-default">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-end mb-0.5">
                  <span className="text-[9px] text-gray-400">2 min ago</span>
                </div>
                <p className="text-xs text-gray-700 leading-snug">
                  Your <span className="font-semibold">insurance policy</span> auto-renews in a week. Review the terms before it renews.
                </p>
                <div className="flex items-center gap-2 mt-2.5">
                  <button type="button" className="rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-3 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                    View Document
                  </button>
                  <button type="button" className="rounded-full border border-white/40 bg-white/50 backdrop-blur-sm px-3 py-0.5 text-[10px] font-medium text-gray-500">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-gray-600">Auto-detects expiry dates from uploaded documents</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-gray-600">Smart reminders weeks before expiration</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-sm text-gray-600">Never miss a renewal or deadline again</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Who It's For
   ═══════════════════════════════════════════════════════════════════════════ */

const PERSONAS = [
  { label: 'Busy Parents', gradient: 'from-orange-300 to-amber-300', bg: 'from-orange-50 to-amber-50' },
  { label: 'Executive Assistants', gradient: 'from-sky-300 to-blue-300', bg: 'from-sky-50 to-blue-50' },
  { label: 'Solo-preneurs', gradient: 'from-violet-300 to-purple-300', bg: 'from-violet-50 to-purple-50' },
  { label: 'Students', gradient: 'from-rose-300 to-pink-300', bg: 'from-rose-50 to-pink-50' },
  { label: 'Freelancers', gradient: 'from-emerald-300 to-teal-300', bg: 'from-emerald-50 to-teal-50' },
  { label: 'Families', gradient: 'from-amber-300 to-orange-300', bg: 'from-amber-50 to-orange-50' },
  { label: 'Small Teams', gradient: 'from-blue-300 to-indigo-300', bg: 'from-blue-50 to-indigo-50' },
];

function UseCasesSection() {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal className="mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
            Built for <span className="italic text-orange-400">every kind</span> of life
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            From insurance policies to client contracts to vaccination records — if it matters, FetchHero keeps it ready.
          </p>
        </Reveal>

        <div className="space-y-2 md:space-y-3">
          {PERSONAS.map((p, i) => (
            <Reveal key={p.label} delay={i * 70}>
              <p
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-orange-400 via-amber-300 to-sky-500 bg-clip-text text-transparent"
              >
                {p.label}
              </p>
            </Reveal>
          ))}

          <Reveal delay={PERSONAS.length * 70}>
            <p className="mt-6 md:mt-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-sky-500 bg-clip-text text-transparent">
                  You.
                </span>
                <span className="absolute -inset-x-4 -inset-y-2 bg-gradient-to-r from-orange-200/30 to-sky-200/30 rounded-2xl blur-xl" />
              </span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Pricing
   ═══════════════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════════════════════════ */

const FAQS = [
  {
    q: 'What can I upload?',
    a: "Upload PDFs, photos, scans, emails and more. If it's a document, FetchHero can handle it.",
  },
  {
    q: "Will FetchHero actually find what I'm looking for?",
    a: 'Yes. FetchHero understands your documents so you can ask questions and get the exact answer from thousands of your documents. No sorting or setup required.',
  },
  {
    q: 'Is my data private and secure?',
    a: 'Absolutely. All documents are encrypted and private by default. Only you control who can access them.',
  },
  {
    q: "Can I share documents with people who don't have accounts?",
    a: 'Yes. Send a secure, expiring link so anyone can view the document. No account needed.',
  },
  {
    q: 'What happens when my free trial ends?',
    a: `The one-time trial lasts ${BILLING_CATALOG.trialDays} days from account creation. MCP access then stops unless you upgrade to Pro in the Mac app. Your documents and local index remain on your Mac; the trial never converts to a paid subscription automatically.`,
  },
  {
    q: 'What makes FetchHero different from cloud storage like Google Drive?',
    a: "Google Drive stores your files. FetchHero understands them so you can ask questions and get answers instead of searching through folders.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-16">
          {/* Left — heading */}
          <Reveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight md:sticky md:top-24">
              Frequently asked questions
            </h2>
          </Reveal>

          {/* Right — accordion */}
          <div className="divide-y divide-gray-200">
            {FAQS.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <Reveal key={faq.q} delay={i * 60}>
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="flex w-full items-center justify-between py-5 text-left cursor-pointer"
                    >
                      <span className="text-base font-semibold text-gray-900 leading-snug pr-4">{faq.q}</span>
                      <span className={`flex-shrink-0 text-2xl font-light text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Security
   ═══════════════════════════════════════════════════════════════════════════ */

const SECURITY_FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
    title: 'Multi-factor authentication',
    description: 'Your account stays secure even if your password is compromised.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0 1 19.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 0 0 4.5 10.5a48.667 48.667 0 0 0 .36 5.112m3.777-9.249a4.5 4.5 0 0 1 6.227 4.137 48.394 48.394 0 0 1-.612 6.75M8.25 18H9m-1.5-4.5h.008v.008H7.5v-.008Zm0 3h.008v.008H7.5V16.5Zm1.5-1.5h.008v.008H9v-.008Zm0 3h.008v.008H9V18Zm1.5-4.5h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008V16.5Z" />
      </svg>
    ),
    title: 'Biometric authentication',
    description: 'Use your fingerprint or face to unlock FetchHero. Fast, secure, and uniquely yours.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.264.26-2.466.732-3.558" />
      </svg>
    ),
    title: 'GDPR compliant',
    description: 'Full compliance with global data protection regulations. You own your data and can export or delete it anytime.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    title: 'Responsible AI',
    description: 'Your documents never leave the trust boundaries and never used to train AI models.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    title: 'Data encryption',
    description: 'Your documents are encrypted at rest and in transit using AES-256 and TLS 1.3.',
  },
];

/* ── Matrix rain columns — dense binary digit streams ───────────────── */

const MATRIX_COLS = Array.from({ length: 52 }, (_, i) => ({
  id: i,
  left: `${(i / 52) * 100 + (Math.random() - 0.5) * 2}%`,
  duration: `${12 + Math.random() * 18}s`,
  delay: `${-Math.random() * 20}s`,
  opacity: 0.15 + Math.random() * 0.2,
  size: Math.random() > 0.6 ? 'text-xs' : 'text-[10px]',
  chars: Array.from({ length: 36 }, () => (Math.random() > 0.5 ? '1' : '0')).join('\n'),
}));

/* ── Pentagon layout — computed for equal distance from center ────────── */

const PENTAGON_CONTAINER_W = 820;
const PENTAGON_CONTAINER_H = 780;
const PENTAGON_R = 260;

const PENTAGON_POSITIONS = Array.from({ length: 5 }, (_, i) => {
  const angle = -Math.PI / 2 + (2 * Math.PI * i) / 5;
  return {
    x: 50 + ((PENTAGON_R * Math.cos(angle)) / PENTAGON_CONTAINER_W) * 100,
    y: 50 + ((PENTAGON_R * Math.sin(angle)) / PENTAGON_CONTAINER_H) * 100,
  };
});

function SecurityPentagon() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cardVisible, setCardVisible] = useState<boolean[]>(() => new Array(SECURITY_FEATURES.length).fill(false));
  const [lockRef, lockVisible] = useReveal<HTMLDivElement>(0.3);

  useEffect(() => {
    const els = cardRefs.current;
    const observers = els.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          setCardVisible((prev) => {
            if (prev[i] === entry.isIntersecting) return prev;
            const next = [...prev];
            next[i] = entry.isIntersecting;
            return next;
          });
        },
        { threshold: 0.15 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <div className="hidden lg:block">
      <div className="relative mx-auto" style={{ maxWidth: 820, height: 780 }}>

        {/* Large ambient glow connecting everything */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-orange-300/10 via-amber-200/8 to-sky-300/10 blur-3xl pointer-events-none animate-pulse transition-opacity duration-700"
          style={{ opacity: lockVisible ? 1 : 0 }}
        />

        {/* Per-card gradient halos */}
        {PENTAGON_POSITIONS.map((pos, i) => {
          const midX = (pos.x + 50) / 2;
          const midY = (pos.y + 50) / 2;
          return (
            <div
              key={`halo-${i}`}
              className="absolute w-56 h-56 rounded-full pointer-events-none blur-xl animate-pulse transition-opacity duration-700"
              style={{
                left: `${midX}%`,
                top: `${midY}%`,
                transform: 'translate(-50%, -50%)',
                background: `radial-gradient(circle, rgba(251,146,60,0.1) 0%, rgba(251,191,36,0.05) 40%, rgba(56,189,248,0.04) 65%, transparent 85%)`,
                animationDelay: `${i * 0.6}s`,
                animationDuration: '4s',
                opacity: cardVisible[i] ? 1 : 0,
              }}
            />
          );
        })}

        {/* Center padlock with gradient circle */}
        <div
          ref={lockRef}
          className="absolute top-1/2 left-1/2 z-10 transition-all duration-700"
          style={{
            opacity: lockVisible ? 1 : 0,
            transform: `translate(-50%, -60%) scale(${lockVisible ? 1 : 0.8})`,
          }}
        >
          <div
            className="w-28 h-28 rounded-full bg-gradient-to-br from-orange-500 via-amber-400 to-sky-500 flex items-center justify-center"
            style={{ animation: 'shieldPulse 4s ease-in-out infinite' }}
          >
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
              <svg className="w-12 h-12 text-orange-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pentagon cards — each observes its own viewport intersection */}
        {SECURITY_FEATURES.map((feature, i) => {
          const pos = PENTAGON_POSITIONS[i];
          return (
            <div
              key={feature.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="absolute w-52 transition-all duration-700 ease-out"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `translate(-50%, ${cardVisible[i] ? '-50%' : 'calc(-50% + 32px)'})`,
                opacity: cardVisible[i] ? 1 : 0,
              }}
            >
              <div className="group relative rounded-2xl border border-gray-200/80 bg-white/90 backdrop-blur-md p-5 shadow-sm hover:shadow-xl hover:border-orange-300/50 hover:shadow-orange-100/40 transition-all duration-300">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-orange-100 to-sky-100 text-orange-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1.5">{feature.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SecuritySection() {
  return (
    <section id="security" className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-white via-orange-50/30 to-sky-50/30">
      {/* Matrix rain backdrop */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
        }}
      >
        {MATRIX_COLS.map((col) => (
          <div
            key={col.id}
            className={`absolute top-0 font-mono ${col.size} leading-[1.4] whitespace-pre text-navy-300`}
            style={{
              left: col.left,
              opacity: col.opacity,
              animation: `matrixRain ${col.duration} linear infinite`,
              animationDelay: col.delay,
            }}
          >
            {col.chars}
          </div>
        ))}
      </div>

      {/* Subtle radial glow behind center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-orange-200/20 via-amber-100/10 to-sky-200/20 rounded-full blur-3xl pointer-events-none" />

      <style>{`
        @keyframes matrixRain {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(calc(100vh + 100%)); }
        }
        @keyframes shieldPulse {
          0%, 100% { box-shadow: 0 0 30px 8px rgba(251,146,60,0.12), 0 0 60px 20px rgba(251,146,60,0.04); }
          50%      { box-shadow: 0 0 45px 14px rgba(251,146,60,0.22), 0 0 90px 35px rgba(251,146,60,0.08); }
        }
      `}</style>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 mb-6">
              <span className="text-base">✦</span>
              Secure by design
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
              Your data, your {' '}
              <span className="italic bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent px-1">
                privacy
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Five layers of protection watch over your data around the clock.
            </p>
          </div>
        </Reveal>

        {/* ── Desktop: Pentagon star layout with center shield ────────── */}
        <SecurityPentagon />

        {/* ── Tablet: 2-column grid with center shield ───────────────── */}
        <div className="hidden sm:block lg:hidden">
          <div className="flex justify-center mb-10">
            <div
              className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 via-amber-400 to-sky-500 flex items-center justify-center"
              style={{ animation: 'shieldPulse 4s ease-in-out infinite' }}
            >
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                <svg className="w-10 h-10 text-orange-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {SECURITY_FEATURES.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 80}>
                <div className={`group relative rounded-2xl border border-gray-200/80 bg-white/90 backdrop-blur-md p-6 shadow-sm hover:shadow-xl hover:border-orange-300/50 hover:shadow-orange-100/40 transition-all duration-300 ${i === SECURITY_FEATURES.length - 1 ? 'sm:col-span-2 sm:max-w-sm sm:mx-auto' : ''}`}>
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-orange-100 to-sky-100 text-orange-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ── Mobile: Vertical stack with shield on top ───────────────── */}
        <div className="sm:hidden">
          <div className="flex justify-center mb-8">
            <div
              className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 via-amber-400 to-sky-500 flex items-center justify-center"
              style={{ animation: 'shieldPulse 4s ease-in-out infinite' }}
            >
              <div className="w-[68px] h-[68px] rounded-full bg-white flex items-center justify-center">
                <svg className="w-9 h-9 text-orange-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {SECURITY_FEATURES.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 80}>
                <div className="group relative rounded-2xl border border-gray-200/80 bg-white/90 backdrop-blur-md p-5 shadow-sm hover:shadow-xl hover:border-orange-300/50 hover:shadow-orange-100/40 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-orange-100 to-sky-100 text-orange-600 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Final CTA
   ═══════════════════════════════════════════════════════════════════════════ */

function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-sky-50 py-24 md:py-36">
      {/* Animated floating orbs */}
      <div className="absolute top-10 left-[10%] w-48 h-48 bg-orange-300/20 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-10 right-[10%] w-64 h-64 bg-sky-300/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: '1.5s' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-200/15 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: '3s' }}
      />

      {/* Floating mini document icons — subtle drift animation */}
      {[
        { x: '8%', y: '20%', delay: '0s', size: 'w-8 h-10', rot: '-12deg' },
        { x: '85%', y: '15%', delay: '1s', size: 'w-10 h-12', rot: '8deg' },
        { x: '15%', y: '75%', delay: '2s', size: 'w-7 h-9', rot: '15deg' },
        { x: '90%', y: '70%', delay: '0.5s', size: 'w-9 h-11', rot: '-6deg' },
        { x: '50%', y: '10%', delay: '1.5s', size: 'w-6 h-8', rot: '10deg' },
        { x: '70%', y: '85%', delay: '2.5s', size: 'w-8 h-10', rot: '-10deg' },
      ].map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.size} rounded-md bg-white/40 border border-white/60 backdrop-blur-sm opacity-40`}
          style={{
            left: item.x,
            top: item.y,
            transform: `rotate(${item.rot})`,
            animation: `ctaFloat 6s ease-in-out infinite`,
            animationDelay: item.delay,
          }}
        />
      ))}

      <style>{`
        @keyframes ctaFloat {
          0%, 100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
          50% { transform: translateY(-18px) rotate(var(--rot, 0deg)); }
        }
      `}</style>

      <Reveal className="relative text-center px-4 sm:px-6 lg:px-8">
        <LogoMark className="w-24 h-24 mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
          Never be stuck searching for a
          <br />
          document again.
        </h2>
        <p className="mt-5 text-lg md:text-xl text-gray-500 max-w-xl mx-auto">
          Join people who are done losing important documents at the worst possible moment.
        </p>
        <div className="mt-10 flex justify-center">
          <MacDownloadLink
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-10 py-4 text-lg font-semibold text-white shadow-xl shadow-orange-400/25 hover:shadow-orange-400/40 hover:scale-[1.03] transition-all"
          >
            <ArrowIcon />
          </MacDownloadLink>
        </div>
        <p className="mt-5 text-sm text-gray-400">{macDownloadDescription()}</p>
      </Reveal>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Footer
   ═══════════════════════════════════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <LogoMark className="w-15 h-15" />
            <span className="text-lg font-bold" style={{ color: '#1e2840', fontFamily: "'Albert Sans', sans-serif" }}>
              FetchHero
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
            <a href="#features" className="hover:text-gray-900 transition-colors">
              Features
            </a>
            <a href="#security" className="hover:text-gray-900 transition-colors">
              Security
            </a>
            <a href="#faq" className="hover:text-gray-900 transition-colors">
              FAQ
            </a>
            <Link to="/blog/chatgpt-for-your-documents" className="hover:text-gray-900 transition-colors">
              Blog
            </Link>
          </div>
          <div className="flex items-center gap-5">
            {/* X (Twitter) */}
            <a href="https://x.com/fetchhero" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors" aria-label="X (Twitter)">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            {/* Instagram */}
            <a href="https://instagram.com/fetchhero" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com/company/fetchhero" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a href="mailto:support@fetchhero.ai" className="text-gray-400 hover:text-gray-900 transition-colors" aria-label="Email support at support@fetchhero.ai" title="support@fetchhero.ai">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m1 9 4-3m14 0 4 3M5 12V1h14v11" />
                <g transform="translate(6.6 1.6) scale(0.45)" strokeWidth={3}>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
                </g>
                <path d="M1 9v14h22V9l-8 6M1 9l8 6M1 23l11-10 11 10" />
              </svg>
            </a>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">FetchHero&trade; &copy; {new Date().getFullYear()} Hero AI Labs LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Landing Page
   ═══════════════════════════════════════════════════════════════════════════ */

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>FetchHero — Your AI Document Assistant</title>
        <meta name="description" content="Local document indexing and MCP search on your Mac. Start a 14-day trial; Pro is USD 6.99/month or USD 59.99/year. Manage subscriptions in the Mac app." />
        <link rel="canonical" href="https://fetchhero.ai/" />
      </Helmet>
      <Navbar />
      <HeroSection />
      <DocumentFunnelSection />
      <FeaturesSection />
      <IntegrationsSection />
      <SecuritySection />
      <UseCasesSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
