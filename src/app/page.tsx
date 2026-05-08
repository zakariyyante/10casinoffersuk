import { headers } from "next/headers";
import { getIsMobile } from "@/lib/device";
import { fetchLandingPageData, fetchPartners } from "@/lib/api";
import Hero from "@/components/Hero";
import BrandList from "@/components/BrandList";
import FAQ from "@/components/FAQ";
import { Shield, Zap, Star, Award } from "lucide-react";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const landingPage = await fetchLandingPageData();
  return {
    title: landingPage?.pageTitle || "10 Casino Offers UK - Best Online Casinos in UK",
  };
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ gclid?: string }>;
}) {
  const { gclid } = await searchParams;
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = getIsMobile(userAgent);
  const hasGclid = !!gclid;

  const landingPage = await fetchLandingPageData();
  
  if (!landingPage) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-muted">Loading...</p>
      </div>
    );
  }

  const partners = await fetchPartners(landingPage.id, isMobile, hasGclid);

  return (
    <>
      <Hero 
        headText={landingPage.headText} 
        headParagraph={landingPage.headParagraph} 
        isMobile={isMobile} 
      />

      <section className="py-4 md:py-12">
        <div className="container mx-auto px-4 bg-background/40 backdrop-blur-md p-4 md:p-8 rounded-2xl md:rounded-[40px] border border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6 mb-4 md:mb-10">
            <div>
              <h2 className="text-xl md:text-5xl font-black uppercase italic tracking-tighter mb-1 md:mb-4">
                Top Rated <span className="text-secondary">Casinos</span>
              </h2>
              <p className="text-xs md:text-text-muted max-w-xl leading-relaxed">
                Our experts have hand-picked the best online casinos for UK players. 
                Compare bonuses, read reviews, and find your perfect match.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-panel border border-border p-2 md:p-4 rounded-lg md:rounded-2xl">
              <div className="flex -space-x-1.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-5 h-5 md:w-8 md:h-8 rounded-full border-2 border-panel bg-secondary/20 flex items-center justify-center">
                    <Star size={10} className="text-secondary fill-secondary" />
                  </div>
                ))}
              </div>
              <div className="text-[9px] md:text-xs">
                <div className="font-bold">Trusted by 10k+ Players</div>
                <div className="text-text-muted">Updated daily</div>
              </div>
            </div>
          </div>

          <BrandList partners={partners} isMobile={isMobile} />
        </div>
      </section>

      {/* Additional Section (Unique UI) */}
      <section className="py-24 bg-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8 leading-none">
                Why Trust <br />
                <span className="text-secondary">Our Reviews?</span>
              </h2>
              <div className="space-y-8">
                {[
                  { icon: <Shield className="text-secondary" />, title: "UKGC Licensed Only", desc: "We never list unlicensed or offshore casinos. Your safety is our priority." },
                  { icon: <Zap className="text-secondary" />, title: "Real Player Feedback", desc: "Our ratings incorporate data from thousands of actual UK players." },
                  { icon: <Award className="text-secondary" />, title: "Expert Analysis", desc: "Our team has over 20 years of combined experience in the iGaming industry." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center shrink-0 shadow-neon-gold/10">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-background/50 backdrop-blur-sm border border-border p-8 rounded-[40px] relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
              <h3 className="text-2xl font-bold mb-6">Our Review Process</h3>
              <div className="space-y-6">
                {[
                  { step: "01", text: "Background & License Check" },
                  { step: "02", text: "Deposit & Bonus Testing" },
                  { step: "03", text: "Game Variety & Software Audit" },
                  { step: "04", text: "Withdrawal Speed Verification" },
                  { step: "05", text: "Customer Support Quality Test" }
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="text-secondary font-black text-2xl italic opacity-30 group-hover:opacity-100 transition-opacity">
                      {step.step}
                    </div>
                    <div className="h-px flex-grow bg-border/50" />
                    <div className="font-bold text-lg">{step.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl bg-background/40 backdrop-blur-md p-10 rounded-[40px] border border-white/5">
          <article className="prose prose-invert prose-primary max-w-none">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-8">
              The Ultimate Guide to <span className="text-primary">UK Online Casinos</span>
            </h2>
            <p className="text-lg text-text-muted leading-relaxed mb-6">
              Finding the right online casino in the UK can be a daunting task. With hundreds of options available, 
              how do you know which ones are safe, fair, and offer the best value? That's where we come in.
            </p>
            <h3 className="text-2xl font-bold mb-4">What Makes a Great UK Casino?</h3>
            <p className="text-text-muted leading-relaxed mb-6">
              A top-tier casino isn't just about the biggest bonus. It's a combination of security, game selection, 
              payment flexibility, and user experience. We look for casinos that offer:
            </p>
            <ul className="list-disc pl-6 space-y-4 text-text-muted mb-8">
              <li><strong>Instant Payouts:</strong> Nobody wants to wait days for their winnings. We prioritize casinos that process withdrawals within 24 hours.</li>
              <li><strong>Mobile Excellence:</strong> In 2026, a casino must work perfectly on your smartphone. We test every site on iOS and Android.</li>
              <li><strong>Fair Terms:</strong> We read the fine print so you don't have to. We flag high wagering requirements and hidden caps on winnings.</li>
            </ul>
            <div className="bg-panel border-l-4 border-primary p-8 rounded-r-3xl my-12">
              <p className="italic text-xl font-medium text-white">
                "Our mission is to bring transparency to the UK gambling market. We believe every player deserves a fair shot and a safe environment."
              </p>
              <p className="mt-4 font-bold text-primary">— The 10 Casino Offers Team</p>
            </div>
          </article>
        </div>
      </section>

      <FAQ />
    </>
  );
}
