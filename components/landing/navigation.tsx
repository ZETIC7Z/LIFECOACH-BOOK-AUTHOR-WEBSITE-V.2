"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, BookOpen, ArrowRight, Sparkles, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteTheme, THEMES } from "@/lib/theme-context";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { name: "Books",   href: "/#books"   },
  { name: "Method",  href: "/#method"  },
  { name: "Reviews", href: "/#reviews" },
  { name: "Author",  href: "/#about"   },
  { name: "Contact", href: "/#contact" },
];

const practiceLinks = [
  { name: "Services", href: "/services", desc: "Life coaching, counseling & assessment" },
  { name: "Depression & Qigong Treatment", href: "/depression-and-qigong-treatment", desc: "Clinical protocol & dissertation research" },
  { name: "Clinical Hypnosis", href: "/hypnosis", desc: "ASCH certified therapeutic imagery" },
  { name: "Consent / Privacy", href: "/privacy", desc: "HIPAA standards & client privacy" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const { theme, setTheme } = useSiteTheme();
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Click outside to close More dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "top-4 left-4 right-4"
          : "top-0 left-0 right-0"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ease-out ${
          isScrolled || isMobileMenuOpen
            ? "bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Brand Logo with Buddha Avatar & Signature Mark */}
          <Link href="/" className="flex items-center gap-4 sm:gap-4.5 group select-none pl-1">
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-amber-400/60 shadow-[0_0_14px_rgba(251,191,36,0.35)] group-hover:scale-105 transition-transform duration-300 shrink-0 bg-black">
              <Image
                src="/brand/buddha-mark.png"
                alt="Dr. Fran Gaik Avatar"
                width={36}
                height={36}
                className="w-full h-full object-cover rounded-full"
                priority
              />
            </div>
            <div className="relative h-9 sm:h-10 w-auto flex items-center">
              <Image
                src="/brand/logo-amber.png"
                alt="Dr. Fran Gaik"
                width={190}
                height={45}
                priority
                className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:brightness-110"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links with Animated Bottom Line */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 relative group py-1 ${
                  isScrolled ? "text-white/70 hover:text-white" : "text-white/80 hover:text-white"
                }`}
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* More Dropdown */}
            <div
              ref={moreRef}
              className="relative"
              onMouseEnter={() => setIsMoreOpen(true)}
              onMouseLeave={() => setIsMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 relative group py-1 ${
                  isMoreOpen || isScrolled ? "text-white" : "text-white/80 hover:text-white"
                }`}
                aria-expanded={isMoreOpen}
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isMoreOpen ? "rotate-180 text-emerald-400" : "text-white/60"
                  }`}
                />
                <span className="absolute bottom-0 left-0 w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-full" />
              </button>

              <AnimatePresence>
                {isMoreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full right-0 mt-2 w-72 p-2 bg-zinc-950/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-mono tracking-widest text-emerald-400/80 uppercase border-b border-white/10 mb-1">
                      Practice & Clinical
                    </div>
                    {practiceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMoreOpen(false)}
                        className="block px-3 py-2 rounded-xl hover:bg-white/10 transition-colors group/item"
                      >
                        <div className="text-xs font-medium text-white group-hover/item:text-emerald-300 transition-colors flex items-center justify-between">
                          <span>{item.name}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 -translate-x-1 group-hover/item:translate-x-0 transition-all" />
                        </div>
                        <div className="text-[11px] text-white/50 leading-tight mt-0.5">
                          {item.desc}
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Right Side: 4 Theme Dots & CTA Button */}
          <div className="hidden md:flex items-center gap-3.5">
            {/* 4 Theme Dots */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-sm">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  title={`Switch to ${t.name} (Modulates tree & nature filter)`}
                  aria-label={`Switch theme to ${t.name}`}
                  className="relative p-0.5 rounded-full hover:scale-125 transition-transform"
                >
                  <span
                    className="block w-3 h-3 rounded-full shadow-sm"
                    style={{ backgroundColor: t.dotColor }}
                  />
                  {theme === t.id && (
                    <motion.span
                      layoutId="active-theme-ring"
                      className="absolute inset-0 rounded-full border-2 border-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              size="sm"
              asChild
              className={`rounded-full transition-all duration-500 bg-white hover:bg-white/90 text-black font-semibold shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] ${
                isScrolled ? "h-8 px-4 text-xs" : "h-9 px-5 text-xs"
              }`}
            >
              <a href="/#books" className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Get the Book</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-emerald-300 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay (Compute Platform Style) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 bg-black/95 backdrop-blur-3xl z-40 overflow-y-auto"
            style={{ top: 0 }}
          >
            <div className="flex flex-col min-h-full px-8 pt-24 pb-8 justify-between">
              {/* Main Navigation Links with Staggered Fade */}
              <div className="flex flex-col gap-5 py-4">
                <span className="text-[11px] font-mono tracking-widest text-emerald-400 uppercase">
                  Navigation
                </span>
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    className="text-3xl font-display text-white hover:text-emerald-300 transition-colors flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-5 h-5 opacity-30" />
                  </motion.a>
                ))}
              </div>

              {/* Practice Subpages */}
              <div className="flex flex-col gap-2.5 py-4 border-t border-white/10">
                <span className="text-[11px] font-mono tracking-widest text-white/50 uppercase">
                  Practice & Clinical
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {practiceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-white/80 transition-colors flex items-center justify-between"
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Theme Picker */}
              <div className="py-4 border-t border-white/10 flex flex-col gap-2">
                <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider">
                  Color Theme:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        theme === t.id
                          ? "bg-white/15 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/70"
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                        style={{ backgroundColor: t.dotColor }}
                      />
                      <span className="truncate">{t.name}</span>
                      {theme === t.id && <Check className="w-3 h-3 ml-auto text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-4 border-t border-white/10">
                <Button
                  asChild
                  className="w-full h-12 rounded-full bg-white text-black hover:bg-white/90 text-sm font-semibold shadow-lg shadow-white/10"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <a href="/#books" className="flex items-center justify-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Get the Book</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
