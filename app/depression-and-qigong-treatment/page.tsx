import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { practice } from "@/lib/siteData";
import { ArrowRight, Sparkles, CheckCircle2, BookOpen } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Depression & Qigong Treatment Protocol | Dr. Frances Gaik",
  description: "Evidence-based clinical research applying ancient medical Qigong to severe depression recovery.",
};

export default function DepressionQigongPage() {
  const { qigong } = practice;
  return (
    <main className="min-h-screen bg-black text-white antialiased">
      <Navigation />
      
      <div className="relative pt-32 pb-20 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Clinical Research & Protocol
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-6">
            {qigong.title}
          </h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            {qigong.intro}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start mb-20">
          <div className="lg:col-span-7 space-y-6">
            {qigong.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base text-white/75 leading-relaxed">
                {p}
              </p>
            ))}

            <blockquote className="border-l-2 border-emerald-400 pl-6 py-2 my-8 text-base sm:text-lg text-white/90 italic font-serif bg-white/[0.02] rounded-r-2xl">
              “The research project demonstrated that subjects showed significant improvement after only a two-month period of daily qigong practice of 40 minutes.”
              <span className="block text-xs font-mono text-emerald-400 mt-2 not-italic font-sans">
                — Dr. Frances Gaik, Adler School Doctoral Dissertation
              </span>
            </blockquote>
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl bg-zinc-950/80 border border-white/10 space-y-6">
            <h3 className="text-lg font-display font-semibold text-white">
              Core Protocol Elements
            </h3>
            <div className="space-y-4">
              {qigong.points.map((point, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-white/75">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10">
              <Link
                href="/#books"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white hover:bg-white/90 text-black font-semibold text-xs transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read in "Managing Depression with Qigong"</span>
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
