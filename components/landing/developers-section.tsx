"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Award, GraduationCap, HeartHandshake, Sparkles } from "lucide-react";
import { site } from "@/lib/siteData";
import { Card3D, Card3DLayer } from "@/components/ui/card-3d";

const credentials = [
  {
    icon: GraduationCap,
    title: "Doctor of Psychology (Psy.D)",
    description: "Adler School of Professional Psychology, Chicago. Landmark dissertation on clinical Qigong.",
  },
  {
    icon: Award,
    title: "Licensed Clinical Counselor",
    description: "LCPC in Illinois with over 25 years of inpatient, community mental health, and private clinical practice.",
  },
  {
    icon: HeartHandshake,
    title: "Existential & CBT Specialization",
    description: "Combines cognitive restructuring with somatic energy balance and short-term empowerment.",
  },
  {
    icon: Sparkles,
    title: "ASCH & APA Member",
    description: "American Society of Clinical Hypnosis and American Psychotherapy Association fellow.",
  },
];

export function DevelopersSection() {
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
    <section id="about" ref={sectionRef} role="region" aria-label="Author Profile" className="relative py-24 lg:py-32 overflow-hidden bg-black text-white">
      {/* Background Connecting Hands Artwork with Dynamic Theme Filter */}
      <div
        className={`absolute bottom-0 right-0 w-[55%] h-[85%] pointer-events-none transition-all duration-1000 delay-300 ${
          isVisible ? "opacity-40" : "opacity-0"
        }`}
      >
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2813%29-OQ2DiR3ElVsUg8kTvTL1kC5A3Q6maM.png"
          alt="Hands connecting luminous nature energy"
          aria-hidden="true"
          loading="lazy"
          className="theme-nature-filter w-full h-full object-cover object-left-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-pink-400 mb-6">
            <span className="w-8 h-px bg-pink-400/40" />
            Clinical Background & Philosophy
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-[88px] font-display tracking-tight leading-[0.95]">
            Bridging science
            <br />
            <span className="text-white/40">& somatic vitality.</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Author Card & Bio */}
          <div className="lg:col-span-6 space-y-6">
            <Card3D maxTilt={6} className="rounded-2xl">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-5 rounded-2xl bg-zinc-950/85 border border-white/10 group hover:border-pink-400/30 transition-colors shadow-xl">
                <Card3DLayer z={25} className="relative w-36 h-44 sm:w-44 sm:h-56 rounded-2xl overflow-hidden border-2 border-pink-400/40 shrink-0 shadow-lg">
                  <Image
                    src="/images/author-enhanced.jpg"
                    alt="Dr. Frances Gaik"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </Card3DLayer>
                <Card3DLayer z={15} className="text-center sm:text-left mt-2 sm:mt-0">
                  <h3 className="text-xl sm:text-2xl font-display font-semibold text-white">Dr. Frances Gaik</h3>
                  <p className="text-xs sm:text-sm font-mono text-pink-400 mb-2">Psy.D, LCPC • Willowbrook, IL</p>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Over two decades facilitating transformative psychological and somatic healing.
                  </p>
                </Card3DLayer>
              </div>
            </Card3D>

            <p className="text-base text-white/75 leading-relaxed">
              Dr. Gaik’s therapeutic focus is rooted in the existential present: recognizing how
              depressive loops form while immediately cultivating somatic movement forward. She rejects
              open-ended, passive therapy in favor of equipping individuals with lifelong, self-directed
              stewardship over their mental and physiological wellbeing.
            </p>

            <blockquote className="border-l-2 border-pink-400 pl-4 py-1 text-sm text-white/80 italic font-serif">
              “Insight alone can begin the shift, but somatic practice and energy cultivation ensure the cycle
              does not repeat.”
            </blockquote>
          </div>

          {/* Right Column: Credentials 2x2 with 3D Card Tilt */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {credentials.map((c) => (
              <Card3D key={c.title} maxTilt={9} className="rounded-2xl h-full">
                <div className="relative h-full overflow-hidden p-6 rounded-2xl bg-zinc-950/80 border border-white/10 hover:border-pink-400/40 transition-colors group shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400/0 via-pink-400/5 to-pink-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <Card3DLayer z={20} className="relative z-10">
                    <c.icon className="w-5 h-5 text-pink-400 mb-3" />
                    <h4 className="text-sm font-semibold text-white mb-1.5">{c.title}</h4>
                    <p className="text-xs text-white/60 leading-relaxed">{c.description}</p>
                  </Card3DLayer>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
