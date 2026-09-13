import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { privacy, site } from "@/lib/siteData";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Client Consent & Privacy Practices | Dr. Frances Gaik",
  description: "HIPAA compliance, confidentiality terms, and client privacy policy.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white antialiased">
      <Navigation />
      
      <div className="relative pt-32 pb-20 px-6 lg:px-12 max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 tracking-widest uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Confidentiality & HIPAA Notice
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white mb-6">
            {privacy.heading}
          </h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            {privacy.intro}
          </p>
        </div>

        <div className="space-y-6 text-white/75 leading-relaxed text-sm">
          {privacy.paragraphs.map((para, i) => (
            <p key={i} className="p-5 rounded-2xl bg-zinc-950/70 border border-white/10">
              {para}
            </p>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-white/50">
          <span className="block font-mono text-white/70 mb-1">Practice Location:</span>
          {site.location} • Direct inquiries: {site.phone}
        </div>
      </div>

      <FooterSection />
    </main>
  );
}
