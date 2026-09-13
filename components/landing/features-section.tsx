"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BookOpen, X, Star, CheckCircle2, ArrowRight, Eye, ShoppingBag } from "lucide-react";
import { books } from "@/lib/siteData";
import { storeLogoFor } from "@/lib/storeLogos";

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
              <span className="inline-flex items-center gap-3 text-sm font-mono text-emerald-400 mb-6">
                <span className="w-12 h-px bg-emerald-400/40" />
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
                Two published works bridging empirical clinical research with Eastern mind-body cultivation and transpersonal psychotherapy. Click any book cover to look inside and view verified retailers.
              </p>
            </div>
          </div>
        </div>

        {/* BOTH Books Displayed on Main Shelf */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {books.map((book, idx) => (
            <div
              key={book.id}
              className={`relative rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-emerald-400/40 p-8 sm:p-10 flex flex-col justify-between group transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.8)] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Background ambient art */}
              <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-15 overflow-hidden rounded-r-3xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2812%29-ng3RrNnsPMJ5CrtOjcPTmhHg01W11q.png"
                  alt=""
                  aria-hidden="true"
                  className="theme-nature-filter w-full h-full object-cover"
                />
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
                {/* Interactive Book Cover — Click to Look Inside */}
                <button
                  type="button"
                  onClick={() => setSelectedBookIndex(idx)}
                  className="relative group/cover shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 rounded-xl"
                  aria-label={`Click to look inside ${book.title}`}
                >
                  <div className="relative w-[160px] sm:w-[180px] aspect-[2/3] rounded-xl overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.8)] border border-white/15 transition-transform duration-500 group-hover/cover:scale-105 group-hover/cover:shadow-[0_20px_45px_rgba(16,185,129,0.2)]">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      fill
                      sizes="180px"
                      className="object-cover"
                      priority={idx === 0}
                    />
                    {/* Hover Overlay Hint */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/cover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center">
                      <Eye className="w-6 h-6 text-emerald-300 mb-1.5 animate-pulse" />
                      <span className="text-[11px] font-semibold text-white uppercase tracking-wider">
                        Click to Look Inside
                      </span>
                    </div>
                  </div>
                  <span className="mt-2 text-[10px] font-mono text-emerald-400/90 flex items-center justify-center gap-1">
                    <span>Click Cover to Open</span>
                    <ArrowRight className="w-3 h-3 group-hover/cover:translate-x-0.5 transition-transform" />
                  </span>
                </button>

                {/* Book Card Brief Info */}
                <div className="flex flex-col flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {book.publisher}
                    </span>
                    <span className="text-xs font-mono text-white/50">{book.year}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-semibold text-white mb-2 leading-tight">
                    {book.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-300/80 font-medium mb-3 italic">
                    {book.subtitle}
                  </p>
                  <p className="text-xs text-white/65 line-clamp-3 leading-relaxed mb-4">
                    {book.blurb}
                  </p>

                  <div className="mt-auto pt-2 flex items-center justify-center sm:justify-start gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedBookIndex(idx)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-white/90 text-xs font-semibold transition-all shadow-md hover:scale-102"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Look Inside & Stores</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Metadata row */}
              <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                <span>{book.format}</span>
                <span className="text-amber-400 font-medium">{book.rating}</span>
                <span>{book.pages}</span>
              </div>
            </div>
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
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {activeModalBook.publisher} • {activeModalBook.year}
                    </span>
                    <span className="text-xs text-amber-400 font-mono">
                      {activeModalBook.rating}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mt-1">
                    {activeModalBook.title}
                  </h2>
                  <p className="text-sm sm:text-base text-emerald-300 font-medium italic">
                    {activeModalBook.subtitle}
                  </p>
                </div>

                {/* Modal Grid: Cover + Details */}
                <div className="grid sm:grid-cols-12 gap-8 items-start mb-8">
                  {/* Big Cover */}
                  <div className="sm:col-span-4 flex justify-center">
                    <div className="relative w-[180px] sm:w-[220px] aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                      <Image
                        src={activeModalBook.cover}
                        alt={activeModalBook.title}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  {/* Specs & Description */}
                  <div className="sm:col-span-8 flex flex-col gap-4">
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
                      <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-emerald-400 font-medium">
                        {activeModalBook.price}
                      </span>
                    </div>

                    <p className="text-sm text-white/80 leading-relaxed">
                      {activeModalBook.blurb}
                    </p>

                    {/* Highlights */}
                    <div className="mt-2 space-y-2">
                      <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                        Inside the Book:
                      </span>
                      {activeModalBook.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-white/75">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* VERIFIED RETAILERS — WHITE PLATES WITH SITE LOGOS (From 4005) */}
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

                {/* Switch to Other Book Link */}
                <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center text-xs">
                  <span className="text-white/40">Switch book view:</span>
                  <div className="flex gap-2">
                    {books.map((b, i) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBookIndex(i)}
                        className={`px-3 py-1 rounded-full border transition-colors ${
                          selectedBookIndex === i
                            ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                            : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                        }`}
                      >
                        {b.title.split(" ")[0]}...
                      </button>
                    ))}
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

