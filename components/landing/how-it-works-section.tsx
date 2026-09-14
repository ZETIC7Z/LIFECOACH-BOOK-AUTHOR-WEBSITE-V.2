"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { clinicalPillars } from "@/lib/siteData";
import { Card3D, Card3DLayer } from "@/components/ui/card-3d";

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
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

  return (
    <section 
      id="method"
      ref={sectionRef}
      role="region" 
      aria-label="Clinical Method"
      className="relative py-16 lg:py-24 overflow-hidden bg-black text-white"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header with Cherry Blossom Tree Image */}
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-12 lg:mb-16">
          <div className="overflow-hidden pb-0 lg:pb-6">
            <div className={`transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"}`}>
              <span className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono text-pink-400 mb-4">
                <span className="w-10 h-px bg-pink-400/40" />
                Clinical Method & Philosophy
              </span>
            </div>
            
            <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-display tracking-tight leading-[1.05] text-white transition-all duration-1000 delay-100 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
            }`}>
              <span className="block">Mind, body &</span>
              <span className="block text-pink-400">somatic flow.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/65 max-w-lg leading-relaxed">
              Dr. Gaik’s therapeutic approach emphasizes here-and-now existential insight, active movement along energy meridians, and drug-free self-stewardship.
            </p>
          </div>

          {/* Mystical Tree Image — dynamically modulated by selected theme */}
          <div className={`relative h-[220px] sm:h-[280px] lg:h-[340px] overflow-hidden transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tree-uAia6REvB137CQyHFCf0za3O6h2zKO.png"
              alt="Sacred bonsai cherry blossom tree"
              aria-hidden="true"
              loading="lazy"
              style={{ filter: "var(--theme-filter, none)", transition: "filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
              className="theme-nature-filter absolute bottom-0 right-0 w-full h-full object-contain object-bottom"
            />
            {/* Fade on the left edge into dark background */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* 4 Clinical Steps Grid with 3D Card Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {clinicalPillars.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="h-full"
            >
              <Card3D maxTilt={10} className="h-full rounded-2xl">
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`w-full h-full text-left p-6 lg:p-8 border rounded-2xl transition-all duration-500 flex flex-col justify-between ${
                    activeStep === index 
                      ? "bg-zinc-950 border-pink-400/70 shadow-[0_0_30px_rgba(244,114,182,0.2)]" 
                      : "bg-black border-white/15 hover:border-white/40"
                  }`}
                >
                  <Card3DLayer z={20} className="w-full">
                    {/* Step number with animated line */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className={`text-2xl lg:text-3xl font-display font-semibold transition-colors duration-300 ${
                        activeStep === index ? "text-pink-400" : "text-white/30"
                      }`}>
                        {step.number}
                      </span>
                      <div className="flex-1 h-px bg-white/10 overflow-hidden">
                        {activeStep === index && (
                          <div className="h-full bg-pink-400/70 w-full animate-pulse" />
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg lg:text-xl font-display font-medium mb-3 text-white">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs lg:text-sm text-white/65 leading-relaxed mb-6">
                      {step.description}
                    </p>
                  </Card3DLayer>

                  {/* Metric Badge */}
                  <Card3DLayer z={15} className="w-full pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-sm font-display text-white">{step.metric.value}</span>
                    <span className="text-[11px] font-mono text-white/40">{step.metric.label}</span>
                  </Card3DLayer>
                </button>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
