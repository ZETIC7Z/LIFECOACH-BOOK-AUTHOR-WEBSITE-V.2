import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { practice } from "@/lib/siteData";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Clinical Practice & Coaching Services | Dr. Frances Gaik",
  description: "Life coaching, collaborative divorce coaching, psychological assessment, and counseling with Dr. Frances Gaik.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white antialiased">
      <Navigation />
      
      <div className="relative pt-32 pb-20 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Clinical Practice & Coaching
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-6">
            Services & Modalities
          </h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            Practical, collaborative support for personal, professional, relationship, and life transitions grounded in existential psychology and somatic resilience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {practice.services.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-emerald-400/30 transition-all hover:translate-y-[-2px] flex flex-col justify-between group"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <h2 className="text-xl font-display font-semibold text-white mb-3">
                  {item.title}
                </h2>
                <p className="text-sm text-white/65 leading-relaxed">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900/60 to-zinc-950 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-display font-semibold text-white mb-2">Schedule a Consultation</h3>
            <p className="text-sm text-white/70 max-w-xl">
              Sessions take place in Willowbrook, Illinois or via secure telehealth. Reach out to discuss your goals.
            </p>
          </div>
          <Link
            href="/#contact"
            className="px-6 py-3 rounded-full bg-emerald-400 hover:bg-emerald-300 text-black font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap shadow-lg shadow-emerald-500/20"
          >
            <span>Contact Dr. Gaik</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <FooterSection />
    </main>
  );
}
