"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, BookOpen, ArrowRight, ChevronDown, Check, Palette } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteTheme, THEMES } from "@/lib/theme-context";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { name: "Books", href: "/#books" },
  { name: "Method", href: "/#method" },
  { name: "Reviews", href: "/#reviews" },
  { name: "Author", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const practiceLinks = [
  { name: "Services", href: "/services", desc: "Life coaching, counseling & assessment" },
  { name: "Depression & Qigong Treatment", href: "/depression-and-qigong-treatment", desc: "Clinical protocol & dissertation research" },
  { name: "Clinical Hypnosis", href: "/hypnosis", desc: "ASCH certified therapeutic imagery" },
  { name: "Consent / Privacy", href: "/privacy", desc: "HIPAA standards & client privacy" },
];

const THEME_CATEGORIES = ["All", "Vibrant", "Nature", "Warm", "Duo Tone", "Monochrome"] as const;

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isThemePaletteOpen, setIsThemePaletteOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { theme, setTheme, themeConfig, allThemes } = useSiteTheme();
  const moreRef = useRef<HTMLDivElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside to close theme palette
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setIsThemePaletteOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered themes based on category
  const filteredThemes =
    selectedCategory === "All"
      ? allThemes
      : allThemes.filter((t) => t.category === selectedCategory);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      <nav
        aria-label="Main Navigation"
        className={`w-full transition-all duration-500 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/60"
            : "bg-transparent border-b border-transparent"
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
                <span className="absolute bottom-0 left-0 w-0 h-px bg-pink-400 transition-all duration-300 group-hover:w-full" />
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
                    isMoreOpen ? "rotate-180 text-pink-400" : "text-white/60"
                  }`}
                />
                <span className="absolute bottom-0 left-0 w-0 h-px bg-pink-400 transition-all duration-300 group-hover:w-full" />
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
                    <div className="px-3 py-1.5 text-[10px] font-mono tracking-widest text-pink-400/80 uppercase border-b border-white/10 mb-1">
                      Practice & Clinical
                    </div>
                    {practiceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMoreOpen(false)}
                        className="block px-3 py-2 rounded-xl hover:bg-white/10 transition-colors group/item"
                      >
                        <div className="text-xs font-medium text-white group-hover/item:text-pink-300 transition-colors flex items-center justify-between">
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

          {/* Desktop Right Side: Nexus 22 Themes Palette Trigger & CTA Button */}
          <div className="hidden md:flex items-center gap-3.5">
            {/* Nexus 22 Theme Selector Popover */}
            <div ref={paletteRef} className="relative">
              <button
                type="button"
                onClick={() => setIsThemePaletteOpen(!isThemePaletteOpen)}
                title={`Active Theme: ${themeConfig.name}. Click to explore all 22 Nexus color palettes.`}
                aria-label={`Current Theme: ${themeConfig.name}. Open theme picker.`}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-medium text-white/90 backdrop-blur-md transition-all shadow-sm group hover:border-pink-400/40"
              >
                {/* Dual Color Swatch Dot */}
                <span className="flex items-center -space-x-1">
                  <span
                    className="w-3 h-3 rounded-full border border-black/40 shadow-sm"
                    style={{ backgroundColor: themeConfig.primary }}
                  />
                  <span
                    className="w-3 h-3 rounded-full border border-black/40 shadow-sm"
                    style={{ backgroundColor: themeConfig.secondary }}
                  />
                </span>
                <span className="font-semibold tracking-wide capitalize">{themeConfig.name}</span>
                <Palette className="w-3.5 h-3.5 text-white/60 group-hover:text-pink-300 transition-colors" />
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/10 text-white/70 font-mono">
                  22
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-white/60 transition-transform duration-200 ${
                    isThemePaletteOpen ? "rotate-180 text-pink-400" : ""
                  }`}
                />
              </button>

              {/* Expanded 22 Theme Palette Dropdown */}
              <AnimatePresence>
                {isThemePaletteOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full right-0 mt-2 w-[390px] p-4 bg-zinc-950/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 flex flex-col gap-3"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <Palette className="w-4 h-4 text-pink-400" />
                        <span className="text-xs font-mono font-semibold tracking-widest text-white uppercase">
                          Nexus Palettes
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                        22 Themes
                      </span>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
                      {THEME_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`text-[10px] font-mono px-2 py-1 rounded-md transition-colors shrink-0 ${
                            selectedCategory === cat
                              ? "bg-white/20 text-white font-semibold"
                              : "text-white/60 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Grid of 22 Themes */}
                    <div className="grid grid-cols-2 gap-1.5 max-h-[290px] overflow-y-auto pr-1">
                      {filteredThemes.map((t) => {
                        const isActive = theme === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              setTheme(t.id);
                              setIsThemePaletteOpen(false);
                            }}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all group/item border ${
                              isActive
                                ? "bg-white/15 border-white/30 text-white shadow-sm"
                                : "bg-white/[0.04] border-white/5 text-white/80 hover:bg-white/10 hover:border-white/20"
                            }`}
                          >
                            {/* Dual Color Swatch */}
                            <span className="flex items-center -space-x-1 shrink-0">
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
                                style={{ backgroundColor: t.primary }}
                              />
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
                                style={{ backgroundColor: t.secondary }}
                              />
                            </span>

                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-medium truncate capitalize">
                                {t.name}
                              </div>
                              <div className="text-[9px] font-mono text-white/40 truncate">
                                {t.category}
                              </div>
                            </div>

                            {isActive && (
                              <Check className="w-3.5 h-3.5 text-pink-400 shrink-0 ml-auto" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
            className="md:hidden p-2 text-white hover:text-pink-300 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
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
            <div className="flex flex-col min-h-full px-6 pt-24 pb-8 justify-between">
              {/* Main Navigation Links */}
              <div className="flex flex-col gap-5 py-4">
                <span className="text-[11px] font-mono tracking-widest text-pink-400 uppercase">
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
                    className="text-2xl sm:text-3xl font-display text-white hover:text-pink-300 transition-colors flex items-center justify-between"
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

              {/* Nexus 22 Themes Palette */}
              <div className="py-4 border-t border-white/10 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5" />
                    <span>Nexus Themes ({allThemes.length}):</span>
                  </span>
                  <span className="text-[10px] font-mono text-white/50 capitalize">
                    Active: {themeConfig.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                  {allThemes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        theme === t.id
                          ? "bg-white/20 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center -space-x-1 shrink-0">
                        <span
                          className="w-3 h-3 rounded-full border border-black/40 shadow-sm"
                          style={{ backgroundColor: t.primary }}
                        />
                        <span
                          className="w-3 h-3 rounded-full border border-black/40 shadow-sm"
                          style={{ backgroundColor: t.secondary }}
                        />
                      </span>
                      <span className="truncate capitalize">{t.name}</span>
                      {theme === t.id && <Check className="w-3 h-3 ml-auto text-pink-400" />}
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
