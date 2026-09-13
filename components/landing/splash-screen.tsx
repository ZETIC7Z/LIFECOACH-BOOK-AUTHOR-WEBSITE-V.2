"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";

export function SplashScreen({ onComplete }: { onComplete?: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  // Dismiss on any user touch/click/scroll
  useEffect(() => {
    if (!isVisible) return;
    const dismiss = () => {
      setIsVisible(false);
      if (onComplete) onComplete();
    };
    window.addEventListener("pointerdown", dismiss, { passive: true });
    window.addEventListener("keydown", dismiss);
    window.addEventListener("wheel", dismiss, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("wheel", dismiss);
    };
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl select-none"
        >
          {/* Ambient Glow */}
          <div className="absolute w-[450px] sm:w-[700px] md:w-[900px] h-[450px] sm:h-[700px] md:h-[900px] rounded-full bg-gradient-to-tr from-emerald-600/30 via-teal-500/25 to-amber-500/30 blur-[130px] sm:blur-[160px] animate-pulse pointer-events-none" />

          {/* Signature Writing Container */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 max-w-2xl w-full">
            <div className="relative flex items-center justify-center w-full min-h-[140px] sm:min-h-[180px]">
              {/* Golden Signature Artwork */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="relative flex items-center justify-center"
              >
                <Image
                  src="/brand/logo-amber.png"
                  alt="Dr. Frances Gaik — Signature"
                  width={560}
                  height={134}
                  priority
                  className="w-[280px] sm:w-[440px] md:w-[520px] h-auto object-contain filter drop-shadow-[0_0_25px_rgba(245,158,11,0.4)]"
                />

                {/* Traveling glowing pen nib spark */}
                <motion.div
                  className="absolute pointer-events-none"
                  animate={{
                    left: ["5%", "22%", "42%", "60%", "78%", "94%"],
                    top: ["40%", "30%", "65%", "28%", "60%", "45%"],
                    opacity: [0, 1, 1, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.6,
                    ease: "easeInOut",
                    times: [0, 0.2, 0.45, 0.65, 0.85, 1],
                  }}
                >
                  <div className="relative flex items-center justify-center">
                    <span className="w-3 h-3 rounded-full bg-amber-200 shadow-[0_0_15px_#f59e0b] animate-ping" />
                    <Sparkles className="w-4 h-4 text-amber-300 absolute -top-2 -left-2 animate-spin" />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Author Title Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.7 }}
              className="mt-6 flex flex-col items-center gap-1.5 text-center"
            >
              <span className="text-xs sm:text-sm font-mono tracking-[0.25em] text-white/70 uppercase">
                Clinical Psychologist & Author
              </span>
              <span className="text-[11px] font-mono tracking-widest text-emerald-400/80">
                Psy.D • Singing Dragon & Dorrance Author
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
