'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Eye, BookOpen, Sparkles } from 'lucide-react';

interface Book3DProps {
  coverSrc: string;
  title: string;
  author?: string;
  subtitle?: string;
  spineColor?: string;
  width?: number; // e.g. 190
  thickness?: number; // e.g. 26
  priority?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Book3D({
  coverSrc,
  title,
  author = 'Dr. Frances Gaik',
  subtitle,
  spineColor = '#1e1b18',
  width = 185,
  thickness = 28,
  priority = false,
  onClick,
  className = '',
}: Book3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Height calculated from aspect ratio (~1:1.48 standard book proportion)
  const height = Math.round(width * 1.48);

  // Mouse tracking for dynamic 3D orientation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Base resting 3D angle: slight tilt to reveal spine and pages naturally
  // On hover, dynamically responds to mouse
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-32, -8]);
  const translateZ = useTransform(smoothX, [-0.5, 0.5], [15, 35]);

  // Glare overlay coordinate
  const glareX = useTransform(smoothX, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Interactive 3D Book: ${title}. Click to look inside.`}
      className={`group relative select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-400/60 rounded-2xl p-4 [perspective:1400px] flex flex-col items-center ${className}`}
      style={{ minWidth: width + 40 }}
    >
      {/* 3D Book Object */}
      <motion.div
        style={{
          width,
          height,
          transformStyle: 'preserve-3d',
          rotateX: isHovered ? rotateX : 4,
          rotateY: isHovered ? rotateY : -14,
          z: isHovered ? translateZ : 0,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative transition-transform duration-300 ease-out"
      >
        {/* Contact Shadow on Floor */}
        <motion.div
          animate={{
            scale: isHovered ? 1.08 : 1,
            opacity: isHovered ? 0.75 : 0.5,
            x: isHovered ? 12 : 6,
            y: isHovered ? 18 : 12,
          }}
          transition={{ duration: 0.3 }}
          className="absolute -bottom-6 left-2 right-2 h-10 bg-black/90 blur-xl rounded-full pointer-events-none -z-10"
        />

        {/* 1. FRONT COVER */}
        <div
          style={{
            transform: `translateZ(${thickness / 2}px)`,
            transformStyle: 'preserve-3d',
          }}
          className="absolute inset-0 rounded-r-md rounded-l-xs overflow-hidden bg-zinc-900 shadow-[0_10px_35px_rgba(0,0,0,0.85)] border-r border-t border-b border-white/20 backface-hidden"
        >
          {/* Cover Artwork */}
          <div className="relative w-full h-full">
            <Image
              src={coverSrc}
              alt={title}
              fill
              sizes={`${width}px`}
              priority={priority}
              className="object-cover"
            />

            {/* Hardcover Spine Joint indentation (crease line) */}
            <div className="absolute top-0 bottom-0 left-3 w-[2px] bg-gradient-to-r from-black/60 via-white/15 to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-black/40 to-transparent z-10 pointer-events-none" />

            {/* Realistic Glossy Laminate Sheen overlay */}
            <motion.div
              style={{
                opacity: isHovered ? 0.4 : 0.15,
                background: useTransform(
                  [glareX, glareY],
                  ([gx, gy]) =>
                    `radial-gradient(circle 240px at ${gx}% ${gy}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 50%, transparent 80%)`
                ),
              }}
              className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
            />

            {/* Bevel reflection along edge */}
            <div className="absolute inset-0 border-l border-white/20 pointer-events-none z-10" />

            {/* Hover Action Overlay */}
            <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center z-30">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform">
                <Eye className="w-5 h-5 text-pink-300" />
              </div>
              <span className="text-[12px] font-bold text-white tracking-wider uppercase drop-shadow">
                Look Inside
              </span>
              <span className="text-[10px] text-pink-300/90 font-mono mt-0.5">
                Preview Book & Chapters
              </span>
            </div>
          </div>
        </div>

        {/* 2. BOOK SPINE (Left Edge) */}
        <div
          style={{
            width: thickness,
            height,
            left: -thickness / 2,
            transform: `rotateY(-90deg)`,
            transformStyle: 'preserve-3d',
            background: `linear-gradient(to right, #09090b 0%, ${spineColor} 40%, #18181b 80%, #000 100%)`,
          }}
          className="absolute top-0 flex flex-col justify-between items-center py-4 px-0.5 border-t border-b border-white/15 shadow-inner"
        >
          {/* Top Gold Emboss Rule */}
          <div className="w-full flex flex-col items-center gap-0.5">
            <div className="w-3/4 h-[1px] bg-amber-400/60" />
            <div className="w-1/2 h-[1px] bg-amber-400/30" />
          </div>

          {/* Vertical Spine Title */}
          <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-serif tracking-wider text-white/90 font-medium truncate max-h-[180px] drop-shadow-sm flex items-center gap-2">
            <span>{title}</span>
            <span className="w-1 h-1 rounded-full bg-amber-400/60" />
            <span className="text-white/60 font-sans text-[8px] tracking-normal uppercase">
              {author}
            </span>
          </div>

          {/* Bottom Gold Emboss Rule */}
          <div className="w-full flex flex-col items-center gap-0.5">
            <div className="w-1/2 h-[1px] bg-amber-400/30" />
            <div className="w-3/4 h-[1px] bg-amber-400/60" />
          </div>
        </div>

        {/* 3. FORE-EDGE PAGES STACK (Right Side Paper Thickness) */}
        <div
          style={{
            width: thickness - 3,
            height: height - 6,
            top: 3,
            right: -thickness / 2 + 1.5,
            transform: `rotateY(90deg)`,
            background: `
              repeating-linear-gradient(
                to bottom,
                #fdfbf7 0px,
                #f4ede2 1.5px,
                #e2d8c3 2.5px,
                #cabda3 3.5px
              )
            `,
          }}
          className="absolute shadow-[inset_0_0_8px_rgba(0,0,0,0.4)] border-t border-b border-[#b5a88c]"
        />

        {/* 4. TOP PAGES EDGE */}
        <div
          style={{
            width: width - 4,
            height: thickness - 3,
            top: -thickness / 2 + 1.5,
            left: 2,
            transform: `rotateX(90deg)`,
            background: `
              repeating-linear-gradient(
                to right,
                #fdfbf7 0px,
                #f4ede2 1.5px,
                #e2d8c3 2.5px,
                #cabda3 3.5px
              )
            `,
          }}
          className="absolute shadow-[inset_0_0_6px_rgba(0,0,0,0.3)] border-l border-r border-[#b5a88c]"
        />

        {/* 5. BOTTOM PAGES EDGE */}
        <div
          style={{
            width: width - 4,
            height: thickness - 3,
            bottom: -thickness / 2 + 1.5,
            left: 2,
            transform: `rotateX(-90deg)`,
            background: `
              repeating-linear-gradient(
                to right,
                #fdfbf7 0px,
                #f4ede2 1.5px,
                #e2d8c3 2.5px,
                #cabda3 3.5px
              )
            `,
          }}
          className="absolute shadow-[inset_0_0_6px_rgba(0,0,0,0.4)] border-l border-r border-[#b5a88c]"
        />

        {/* 6. BACK COVER */}
        <div
          style={{
            transform: `translateZ(-${thickness / 2}px) rotateY(180deg)`,
          }}
          className="absolute inset-0 rounded-l-md rounded-r-xs bg-zinc-950 border border-white/10 shadow-2xl backface-hidden"
        />
      </motion.div>

      {/* Floating 3D Badge Indicator */}
      <div className="mt-5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 backdrop-blur-md text-[11px] font-mono text-pink-300 group-hover:text-white transition-all shadow-sm">
        <Sparkles className="w-3 h-3 text-pink-400 animate-pulse" />
        <span className="font-medium tracking-wide">3D Interactive Hardcover</span>
        <span className="text-white/40">|</span>
        <span className="text-white/70 group-hover:text-pink-200">Click to Open</span>
      </div>
    </div>
  );
}
