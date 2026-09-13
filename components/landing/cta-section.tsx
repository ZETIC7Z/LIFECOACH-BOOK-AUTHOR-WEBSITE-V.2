"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Mail, Phone } from "lucide-react";
import { site } from "@/lib/siteData";

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section ref={sectionRef} role="region" aria-label="Call to Action" className="relative py-24 lg:py-32 overflow-hidden bg-black text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`relative rounded-3xl border border-white/20 bg-zinc-950/80 transition-all duration-1000 overflow-hidden ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          onMouseMove={handleMouseMove}
        >
          {/* Subtle Dynamic Spotlight */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(16, 185, 129, 0.25), transparent 60%)`,
            }}
          />

          <div className="relative z-10 px-8 lg:px-16 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="flex-1 text-center lg:text-left">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-4">
                  Transformative Care
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-display tracking-tight mb-6 leading-[1.05] text-white">
                  Begin the pathway to
                  <br />
                  <span className="text-emerald-400">vitality & inner calm.</span>
                </h2>

                <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Whether exploring Dr. Gaik’s published books or inquiring about clinical consultation
                  and coaching in the Willowbrook, IL area, your journey starts here.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4">
                  <Button
                    size="lg"
                    asChild
                    className="rounded-full bg-white text-black hover:bg-white/90 font-semibold px-8 h-12 text-sm shadow-[0_0_25px_rgba(255,255,255,0.25)]"
                  >
                    <a href="#books" className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      <span>Explore the Volumes</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="rounded-full border-white/20 text-white hover:bg-white/10 px-8 h-12 text-sm"
                  >
                    <a href="#contact" className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-emerald-400" />
                      <span>Contact Practice</span>
                    </a>
                  </Button>
                </div>
              </div>

              {/* Quick Practice Contact Pill Card */}
              <div className="w-full lg:w-auto shrink-0 p-6 sm:p-8 rounded-2xl bg-black/60 border border-white/15 backdrop-blur-md max-w-sm">
                <h4 className="text-sm font-semibold text-white mb-2">Practice Inquiries</h4>
                <p className="text-xs text-white/60 mb-4">
                  Psychotherapy, Life Coaching & Integrative Mental Health
                </p>
                <div className="space-y-2.5 text-xs font-mono">
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{site.phone}</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 text-white/80 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{site.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
