import React from "react";
import { Shield, Zap, Trophy, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroProps {
  headText: string;
  headParagraph: string;
  isMobile: boolean;
}

const Hero: React.FC<HeroProps> = ({ headText, headParagraph, isMobile }) => {
  const badges = [
    { icon: <Shield size={16} />, text: "UKGC Licensed" },
    { icon: <Zap size={16} />, text: "Fast Payouts" },
    { icon: <Trophy size={16} />, text: "Top Bonuses" },
    { icon: <CreditCard size={16} />, text: "Secure Payments" },
  ];

  if (isMobile) {
    return (
      <section className="pt-16 pb-0 px-4">
        {/* Hero content removed for mobile as per request */}
      </section>
    );
  }

  return (
    <section className="pt-40 pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl bg-background/40 backdrop-blur-md p-10 rounded-[40px] border border-white/5 shadow-2xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              Updated for {new Date().toLocaleString('en-GB', { month: 'long', year: 'numeric' })}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[0.9] uppercase italic tracking-tighter">
            {headText.split(' ').map((word, i) => (
              <span key={i} className={i % 2 === 1 ? "text-primary" : ""}>
                {word}{' '}
              </span>
            ))}
          </h1>
          
          <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed max-w-2xl">
            {headParagraph}
          </p>

          <div className="flex flex-wrap gap-4">
            {badges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2 bg-panel border border-border px-5 py-3 rounded-2xl text-sm font-bold uppercase tracking-wider hover:border-primary/50 transition-colors">
                <span className="text-primary">{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
