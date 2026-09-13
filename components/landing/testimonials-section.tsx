"use client";

import { useEffect, useState, useRef } from "react";
import { Star, Quote, ExternalLink, ChevronRight, Award } from "lucide-react";
import { reviews } from "@/lib/siteData";

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Split reviews into two rows for smooth alternating marquee
  const row1 = [...reviews, ...reviews];
  const row2 = [...reviews.slice().reverse(), ...reviews.slice().reverse()];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      role="region"
      aria-label="Testimonials"
      className="relative py-24 lg:py-32 bg-black text-white overflow-hidden border-t border-white/10"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 mb-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-emerald-400 mb-4">
              <span className="w-12 h-px bg-emerald-400/40" />
              Source-Attributed Reviews & Praise
            </span>
            <h2
              className={`text-4xl lg:text-6xl font-display text-white transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              What reviewers & readers say.
            </h2>
          </div>
          <p className="text-sm text-white/60 max-w-md">
            Critical feedback and endorsements from clinical practitioners, counselors, trade journals,
            and readers worldwide.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Rows with soft gradient edge masks */}
      <div className="relative w-full overflow-hidden space-y-6">
        {/* Left & Right Soft Fade Masks */}
        <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Marquee Row 1 (Drifts Left) */}
        <div className="flex gap-5 w-max animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
          {row1.map((rev, i) => (
            <div
              key={`r1-${i}`}
              className="w-[300px] sm:w-[420px] p-6 rounded-2xl bg-zinc-950/90 border border-white/10 hover:border-emerald-400/40 transition-all duration-300 flex flex-col justify-between shrink-0 shadow-lg group hover:scale-[1.02]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-white/60">
                    {rev.platform}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed italic line-clamp-4 group-hover:line-clamp-none transition-all">
                  “{rev.quote}”
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-white">{rev.reviewer}</h4>
                  {rev.reviewerRole && (
                    <p className="text-[10px] font-mono text-emerald-400 truncate max-w-[220px]">
                      {rev.reviewerRole}
                    </p>
                  )}
                </div>
                {rev.sourceUrl && (
                  <a
                    href={rev.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white transition-colors p-1"
                    title="Read source review"
                    aria-label="Read source review"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Marquee Row 2 (Drifts Right) */}
        <div className="flex gap-5 w-max animate-[marquee-reverse_50s_linear_infinite] hover:[animation-play-state:paused]">
          {row2.map((rev, i) => (
            <div
              key={`r2-${i}`}
              className="w-[300px] sm:w-[420px] p-6 rounded-2xl bg-zinc-950/90 border border-white/10 hover:border-emerald-400/40 transition-all duration-300 flex flex-col justify-between shrink-0 shadow-lg group hover:scale-[1.02]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-white/60">
                    {rev.platform}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed italic line-clamp-4 group-hover:line-clamp-none transition-all">
                  “{rev.quote}”
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-white">{rev.reviewer}</h4>
                  {rev.reviewerRole && (
                    <p className="text-[10px] font-mono text-emerald-400 truncate max-w-[220px]">
                      {rev.reviewerRole}
                    </p>
                  )}
                </div>
                {rev.sourceUrl && (
                  <a
                    href={rev.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white transition-colors p-1"
                    title="Read source review"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
