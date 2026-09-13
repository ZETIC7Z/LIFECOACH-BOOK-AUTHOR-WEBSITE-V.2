import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { practice } from "@/lib/siteData";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Clinical Hypnosis & Mind-Body Integration | Dr. Frances Gaik",
  description: "ASCH certified clinical hypnosis for stress reduction, pain management, anxiety relief, and somatic healing.",
};

export default function HypnosisPage() {
  const { hypnosis } = practice;
  return (
    <main className="min-h-screen bg-black text-white antialiased">
      <Navigation />
      
      <div className="relative pt-32 pb-20 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            ASCH Certified Practice
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-6">
            {hypnosis.title}
          </h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            {hypnosis.intro}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start mb-20">
          <div className="lg:col-span-7 space-y-6">
            {hypnosis.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base text-white/75 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 mt-6">
              <h3 className="text-sm font-semibold text-white mb-2">Member: American Society of Clinical Hypnosis</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Dr. Gaik applies clinical hypnosis ethically to quiet mental loops, strengthen coping mechanisms, and support deeper subconscious healing.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl bg-zinc-950/80 border border-white/10 space-y-6">
            <h3 className="text-lg font-display font-semibold text-white">
              Clinical Applications
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {hypnosis.uses.map((use, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{use}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                href="/#contact"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-emerald-400 hover:bg-emerald-300 text-black font-semibold text-xs transition-colors shadow-lg shadow-emerald-500/20"
              >
                <span>Inquire About Hypnosis Sessions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <FooterSection />
    </main>
  );
}
