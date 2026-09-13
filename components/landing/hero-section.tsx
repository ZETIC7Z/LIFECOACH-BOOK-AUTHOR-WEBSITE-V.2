"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowRight, Activity, Sparkles, ShieldCheck } from "lucide-react";

const words = ["movement", "qigong", "vitality", "science", "breath"];

function BlurWord({ word, trigger }: { word: string; trigger: number }) {
  const letters = word.split("");
  const STAGGER = 45;
  const DURATION = 500;
  const GRADIENT_HOLD = STAGGER * letters.length + DURATION + 200;

  const [letterStates, setLetterStates] = useState<{ opacity: number; blur: number }[]>(
    letters.map(() => ({ opacity: 0, blur: 20 }))
  );
  const [showGradient, setShowGradient] = useState(true);
  const framesRef = useRef<number[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    framesRef.current.forEach(cancelAnimationFrame);
    timersRef.current.forEach(clearTimeout);
    framesRef.current = [];
    timersRef.current = [];

    setLetterStates(letters.map(() => ({ opacity: 0, blur: 20 })));
    setShowGradient(true);

    letters.forEach((_, i) => {
      const t = setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setLetterStates((prev) => {
            const next = [...prev];
            next[i] = { opacity: eased, blur: 20 * (1 - eased) };
            return next;
          });
          if (progress < 1) {
            const id = requestAnimationFrame(tick);
            framesRef.current.push(id);
          }
        };
        const id = requestAnimationFrame(tick);
        framesRef.current.push(id);
      }, i * STAGGER);
      timersRef.current.push(t);
    });

    const gt = setTimeout(() => setShowGradient(false), GRADIENT_HOLD);
    timersRef.current.push(gt);

    return () => {
      framesRef.current.forEach(cancelAnimationFrame);
      timersRef.current.forEach(clearTimeout);
    };
  }, [trigger]);

  const gradientColors = ["#10b981", "#38bdf8", "#fbbf24", "#f472b6", "#10b981"];

  return (
    <>
      {letters.map((char, i) => {
        const colorIndex = (i / Math.max(letters.length - 1, 1)) * (gradientColors.length - 1);
        const lower = Math.floor(colorIndex);
        const upper = Math.min(lower + 1, gradientColors.length - 1);
        const t = colorIndex - lower;

        const hex2rgb = (hex: string) => {
          const r = parseInt(hex.slice(1, 3), 16);
          const g = parseInt(hex.slice(3, 5), 16);
          const b = parseInt(hex.slice(5, 7), 16);
          return [r, g, b];
        };
        const [r1, g1, b1] = hex2rgb(gradientColors[lower]);
        const [r2, g2, b2] = hex2rgb(gradientColors[upper]);
        const r = Math.round(r1 + (r2 - r1) * t);
        const g = Math.round(g1 + (g2 - g1) * t);
        const b = Math.round(b1 + (b2 - b1) * t);

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: letterStates[i]?.opacity ?? 0,
              filter: `blur(${letterStates[i]?.blur ?? 20}px)`,
              color: showGradient ? `rgb(${r},${g},${b})` : "white",
              transition: "color 0.4s ease",
            }}
          >
            {char}
          </span>
        );
      })}
    </>
  );
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section role="region" aria-label="Hero" className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden bg-black pt-20 sm:pt-0">
      {/* Background Bonsai/Cherry Blossom Video with Dynamic Theme Color Modulation */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          style={{ filter: "var(--theme-filter, none)", transition: "filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
          className="theme-nature-filter w-full h-full object-cover object-center md:object-[74%_center] lg:object-[80%_center] opacity-85"
        >
          <source
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
            type="video/mp4"
          />
        </video>
        {/* Subtle readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 md:via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      {/* Subtle grid lines */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none opacity-20">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-white/10"
            style={{
              top: `${12.5 * (i + 1)}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-white/10"
            style={{
              left: `${8.33 * (i + 1)}%`,
              top: 0,
              bottom: 0,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pt-28 sm:pt-36 pb-16 lg:py-28">
        <div className="lg:max-w-[55%]">
          {/* Eyebrow */}
          <div
            className={`mb-4 sm:mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono text-white/70">
              <span className="w-8 h-px bg-emerald-400/50" />
              Dr. Frances Gaik, Psy.D • Clinical Psychologist & Author
            </span>
          </div>

          {/* Main Headline */}
          <div className="mb-4 sm:mb-6">
            <h1
              className={`text-left text-3xl sm:text-5xl md:text-6xl lg:text-[76px] font-display leading-[1.04] tracking-tight text-white transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block">Managing depression</span>
              <span className="block">
                with mind, body &{" "}
                <span className="relative inline-block text-emerald-400">
                  <BlurWord word={words[wordIndex]} trigger={wordIndex} />
                </span>
              </span>
            </h1>
          </div>

          {/* Description */}
          <p
            className={`text-sm sm:text-base text-white/75 leading-relaxed max-w-lg mb-8 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Dr. Frances Gaik bridges Western clinical psychology and Eastern somatic medicine.
            Her landmark clinical trial demonstrated profound recovery through medical Qigong,
            providing a drug-free complementary pathway to emotional resilience.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Button
              size="lg"
              asChild
              className="rounded-full bg-white text-black hover:bg-white/90 font-semibold px-7 h-12 text-sm shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)]"
            >
              <a href="#books" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>Explore the Books</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full border-white/20 text-white hover:bg-white/10 px-7 h-12 text-sm backdrop-blur-sm"
            >
              <a href="#method" className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Clinical Method</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats / Credentials Bar */}
      <div
        className={`relative lg:absolute bottom-6 left-0 right-0 px-6 lg:px-12 mt-8 lg:mt-0 transition-all duration-700 delay-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-10 pt-6 border-t border-white/10">
          {[
            { value: "25+ Yrs", label: "Clinical psychology practice" },
            { value: "10-Wk", label: "Documented clinical protocol" },
            { value: "100%", label: "Drug-free complementary approach" },
            { value: "Singing Dragon", label: "Published academic works" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-2xl sm:text-3xl font-display text-white">{stat.value}</span>
              <span className="text-xs text-white/55 leading-tight font-mono">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
