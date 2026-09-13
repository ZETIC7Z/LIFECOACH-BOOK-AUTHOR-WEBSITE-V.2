"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Phone, Mail, MapPin, Sparkles } from "lucide-react";
import { site } from "@/lib/siteData";

export function FooterSection() {
  return (
    <footer id="contact" role="region" aria-label="Footer" className="relative bg-black text-white">
      {/* Panoramic nature banner image with theme filter */}
      <div className="relative w-full h-[320px] md:h-[400px] overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2810%29-UnDKstODkIENp5xqTYUEpt0Sm8tNOw.png"
          alt="Bioluminescent serene twilight forest"
          loading="lazy"
          className="theme-nature-filter w-full h-full object-cover object-center"
        />
        {/* Gradient fade to black at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        {/* Dark vignette on sides */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
      </div>

      {/* Footer content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Author & Practice Brand */}
            <div className="sm:col-span-2 lg:col-span-5">
              <a href="#" className="inline-flex items-center gap-2.5 mb-4 group">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-2xl font-display font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Dr. Frances Gaik
                </span>
              </a>

              <p className="text-xs font-mono text-emerald-400/90 uppercase tracking-wider mb-4">
                Psy.D, LCPC • Clinical Psychologist & Author
              </p>

              <p className="text-white/60 leading-relaxed mb-6 max-w-sm text-sm">
                Pioneering integrative clinical psychology, medical Qigong, and transpersonal therapy.
                Serving clients and readers across the Greater Chicago area and worldwide.
              </p>

              <div className="space-y-2 text-xs font-mono text-white/70">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{site.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <a href={site.phoneHref} className="hover:text-white transition-colors">
                    {site.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <a href={`mailto:${site.email}`} className="hover:text-white transition-colors">
                    {site.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">
                Published Works
              </h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li>
                  <a href="#books" className="hover:text-white transition-colors">
                    Managing Depression with Qigong
                  </a>
                </li>
                <li>
                  <a href="#books" className="hover:text-white transition-colors">
                    Dialogues from Beyond
                  </a>
                </li>
                <li>
                  <a href="#method" className="hover:text-white transition-colors">
                    The 4 Clinical Pillars
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Reader & Press Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">
                Retail & Practice Portals
              </h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href="https://us.singingdragon.com/products/managing-depression-with-qigong"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>Singing Dragon (Jessica Kingsley)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://bookstore.dorrancepublishing.com/products/dialogues-from-beyond"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>Dorrance Publishing Bookstore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.amazon.com/dp/1848190182"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>Amazon Author Directory</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.lifecoachdoc.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>LifeCoachDoc.net Practice Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Clinical Disclaimer & Copyright */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/40">
            <p className="max-w-2xl leading-relaxed text-center md:text-left">
              Medical & Clinical Disclaimer: Dr. Frances Gaik’s published literature and website content provide
              educational and complementary self-care frameworks. Not intended as medical diagnosis or emergent
              psychiatric substitute. If experiencing acute distress, please dial 988.
            </p>
            <p className="shrink-0">
              © {new Date().getFullYear()} Dr. Frances Gaik. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
