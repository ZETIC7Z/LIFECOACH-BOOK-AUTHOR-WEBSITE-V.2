"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, Check, BookOpen, ExternalLink, ShoppingCart } from "lucide-react";
import { books } from "@/lib/siteData";

export function PricingSection() {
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

  const editions = [
    {
      title: "Managing Depression with Qigong",
      subtitle: "Singing Dragon • Clinical Protocol",
      price: "$21.95",
      format: "Paperback Edition",
      badge: "Primary Clinical Work",
      highlight: true,
      features: [
        "192 Pages with anatomical illustrations",
        "Step-by-step Qigong movements & postures",
        "Two guided sitting meditation scripts",
        "Full dissertation bibliography & research synthesis",
        "Singing Dragon / Jessica Kingsley Publishers",
      ],
      primaryStore: books[0].stores[0],
      secondaryStore: books[0].stores[1],
    },
    {
      title: "Dialogues from Beyond",
      subtitle: "Dorrance Publishing • Spiritual Memoir",
      price: "$28.00",
      format: "Paperback & eBook",
      badge: "Spiritual Inquiry",
      highlight: false,
      features: [
        "514 Pages across thematic life dialogues",
        "Four decades of transcribed deep-trance sessions",
        "Explores grief, reincarnation, illness & soul journey",
        "Designed as an enduring personal reference work",
        "Dorrance Publishing Company",
      ],
      primaryStore: books[1].stores[0],
      secondaryStore: books[1].stores[1],
    },
  ];

  return (
    <section ref={sectionRef} role="region" aria-label="Pricing" className="relative py-24 lg:py-32 bg-black text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-4">
            Order Information
          </span>
          <h2
            className={`text-4xl md:text-5xl font-display tracking-tight text-white mb-4 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Acquire the volumes.
          </h2>
          <p className="text-sm text-white/60">
            Select your preferred edition. Available worldwide through leading academic and consumer book retailers.
          </p>
        </div>

        {/* Editions Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {editions.map((ed) => (
            <div
              key={ed.title}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border transition-all duration-500 ${
                ed.highlight
                  ? "bg-zinc-950 border-emerald-400/50 shadow-[0_0_40px_rgba(16,185,129,0.15)]"
                  : "bg-zinc-950/70 border-white/10 hover:border-white/30"
              }`}
            >
              {ed.highlight && (
                <div className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-emerald-500 text-black text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                  {ed.badge}
                </div>
              )}

              <div>
                <div className="mb-6">
                  <span className="text-xs font-mono text-white/50">{ed.subtitle}</span>
                  <h3 className="text-2xl font-display font-semibold text-white mt-1 mb-2">
                    {ed.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="text-3xl font-display font-bold text-white">{ed.price}</span>
                    <span className="text-xs font-mono text-white/40">/ {ed.format}</span>
                  </div>
                </div>

                {/* Features list */}
                <div className="space-y-3 pt-6 border-t border-white/10 mb-8">
                  {ed.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-white/80">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-4">
                <a
                  href={ed.primaryStore?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-white hover:bg-white/90 text-black font-semibold text-xs transition-all shadow-md"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Order on {ed.primaryStore?.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                {ed.secondaryStore && (
                  <a
                    href={ed.secondaryStore?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs transition-all"
                  >
                    <span>Publisher: {ed.secondaryStore?.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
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
