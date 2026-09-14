"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BookOpen, X, Star, CheckCircle2, ArrowRight, Eye, Sparkles } from "lucide-react";
import { books } from "@/lib/siteData";
import { storeLogoFor } from "@/lib/storeLogos";
import { Book3D } from "@/components/ui/book-3d";
import { Card3D, Card3DLayer } from "@/components/ui/card-3d";

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedBookIndex, setSelectedBookIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  // Handle escape key to close modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedBookIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedBookIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedBookIndex]);

  const activeModalBook = selectedBookIndex !== null ? books[selectedBookIndex] : null;

  return (
    <section
      id="books"
      ref={sectionRef}
      role="region"
      aria-label="Books"
      className="relative py-24 lg:py-32 overflow-hidden bg-black"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="relative mb-16 lg:mb-20">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-pink-400 mb-6">
                <span className="w-12 h-px bg-pink-400/40" />
                Published Works & Clinical Guides
              </span>
              <h2
                className={`text-5xl md:text-6xl lg:text-[88px] font-display tracking-tight leading-[0.95] text-white transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Pioneering
                <br />
                <span className="text-white/40">literature.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-4">
              <p
                className={`text-base sm:text-lg text-white/70 leading-relaxed transition-all duration-1000 delay-200 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Two published works bridging empirical clinical research with Eastern mind-body cultivation and transpersonal psychotherapy. Hover to tilt the 3D hardcover or click to look inside and view verified retailers.
              </p>
            </div>
          </div>
        </div>

        {/* BOTH Books Displayed on Main Shelf with 3D Perspective */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {books.map((book, idx) => (
            <Card3D
              key={book.id}
              maxTilt={7}
              perspective={1200}
              className={`h-full rounded-3xl transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="relative h-full rounded-3xl bg-zinc-950/85 border border-white/10 hover:border-pink-400/40 p-6 sm:p-8 flex flex-col justify-between group transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:shadow-[0_25px_60px_rgba(244,114,182,0.15)]">
                {/* Background ambient art */}
                <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-15 overflow-hidden rounded-r-3xl">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2812%29-ng3RrNnsPMJ5CrtOjcPTmhHg01W11q.png"
                    alt=""
                    aria-hidden="true"
                    className="theme-nature-filter w-full h-full object-cover"
                  />
                </div>

                <div className="relative z-10 flex flex-col xl:flex-row gap-6 sm:gap-8 items-center xl:items-start">
                  {/* Interactive 3D Hardcover Book Volume */}
                  <Card3DLayer z={35} className="shrink-0">
                    <Book3D
                      coverSrc={book.cover}
                      title={book.title}
                      author="Dr. Frances Gaik"
                      width={175}
                      thickness={28}
                      priority={idx === 0}
                      onClick={() => setSelectedBookIndex(idx)}
                    />
                  </Card3DLayer>

                  {/* Book Card Brief Info */}
                  <Card3DLayer z={20} className="flex flex-col flex-1 text-center xl:text-left">
                    <div className="flex items-center justify-center xl:justify-start gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-pink-500/10 text-pink-300 border border-pink-500/20">
                        {book.publisher}
                      </span>
                      <span className="text-xs font-mono text-white/50">{book.year}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-semibold text-white mb-2 leading-tight group-hover:text-pink-100 transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-pink-300/80 font-medium mb-3 italic">
                      {book.subtitle}
                    </p>
                    <p className="text-xs text-white/65 line-clamp-3 leading-relaxed mb-4">
                      {book.blurb}
                    </p>

                    <div className="mt-auto pt-2 flex items-center justify-center xl:justify-start gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedBookIndex(idx)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-white/90 text-xs font-semibold transition-all shadow-md hover:scale-105 active:scale-95"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Look Inside & Stores</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </Card3DLayer>
                </div>

                {/* Bottom Metadata row */}
                <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                  <span>{book.format}</span>
                  <span className="text-amber-400 font-medium flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{book.rating}</span>
                  </span>
                  <span>{book.pages}</span>
                </div>
              </div>
            </Card3D>
          ))}
        </div>

        {/* FULL BOOK DETAILS & RETAILERS MODAL (Opens on Cover Click) */}
        <AnimatePresence>
          {activeModalBook && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBookIndex(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeModalBook.title}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="relative w-full max-w-4xl bg-zinc-950 border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden my-8 max-h-[90vh] overflow-y-auto text-white"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedBookIndex(null)}
                  className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
                  aria-label="Close book details"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="flex flex-col gap-1 pr-12 mb-8">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-pink-500/10 text-pink-400 border border-pink-500/20">
                      {activeModalBook.publisher} • {activeModalBook.year}
                    </span>
                    <span className="text-xs text-amber-400 font-mono flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{activeModalBook.rating}</span>
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mt-1">
                    {activeModalBook.title}
                  </h2>
                  <p className="text-sm sm:text-base text-pink-300 font-medium italic">
                    {activeModalBook.subtitle}
                  </p>
                </div>

                {/* Modal Grid: 3D Cover + Details */}
                <div className="grid sm:grid-cols-12 gap-8 items-start mb-8">
                  {/* Big 3D Book Interactive View */}
                  <div className="sm:col-span-5 flex flex-col items-center justify-center">
                    <Book3D
                      coverSrc={activeModalBook.cover}
                      title={activeModalBook.title}
                      author="Dr. Frances Gaik"
                      width={195}
                      thickness={32}
                      priority={true}
                    />
                  </div>

                  {/* Specs & Description */}
                  <div className="sm:col-span-7 flex flex-col gap-4">
                    {/* Meta Badges */}
                    <div className="flex flex-wrap gap-2 text-xs font-mono">
                      <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80">
                        {activeModalBook.format}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80">
                        {activeModalBook.pages}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80">
                        ISBN: {activeModalBook.isbn}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-pink-300 font-medium">
                        {activeModalBook.price}
                      </span>
                    </div>

                    <p className="text-sm text-white/80 leading-relaxed">
                      {activeModalBook.blurb}
                    </p>

                    {/* Highlights */}
                    <div className="mt-2 space-y-2">
                      <span className="text-xs font-mono text-pink-400 uppercase tracking-wider block mb-1">
                        Inside the Book:
                      </span>
                      {activeModalBook.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-white/75">
                          <CheckCircle2 className="w-3.5 h-3.5 text-pink-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* VERIFIED RETAILERS — WHITE PLATES WITH SITE LOGOS */}
                <div className="pt-6 border-t border-white/15">
                  <span className="block text-xs font-mono text-white/60 uppercase tracking-widest mb-4">
                    Available at verified retailers:
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {activeModalBook.stores.map((s) => {
                      const logo = storeLogoFor(s.label, s.href);
                      return (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Buy ${activeModalBook.title} on ${s.label}`}
                          className="inline-flex items-center justify-center h-12 sm:h-14 px-4 sm:px-5 rounded-xl bg-white hover:bg-white/95 text-black border border-white/20 shadow-lg hover:scale-105 transition-all group/store"
                        >
                          {logo ? (
                            <Image
                              src={logo.src}
                              alt={logo.name}
                              width={logo.width}
                              height={logo.height}
                              unoptimized
                              className="h-5 sm:h-6 w-auto max-w-[130px] object-contain"
                            />
                          ) : s.icon ? (
                            <img
                              src={s.icon}
                              alt={s.label}
                              className="h-5 sm:h-6 w-auto max-w-[130px] object-contain"
                            />
                          ) : (
                            <span className="text-xs font-bold text-black tracking-tight">
                              {s.label}
                            </span>
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
