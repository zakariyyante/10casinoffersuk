"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Star, Gift, Zap, ChevronRight, Info, ShieldCheck } from "lucide-react";
import { Partner } from "@/lib/mockDev";
import { getImageUrl } from "@/lib/images";
import { getStoredGclid, appendGclidToUrl } from "@/lib/gclid";
import { track } from "@vercel/analytics";
import { cn } from "@/lib/utils";

interface BrandCardProps {
  partner: Partner;
  order: number;
  isMobile: boolean;
}

const BrandCard: React.FC<BrandCardProps> = ({ partner, order, isMobile }) => {
  const [linkUrl, setLinkUrl] = useState(partner.partnerUrl);

  useEffect(() => {
    const gclid = getStoredGclid();
    if (gclid) {
      setLinkUrl(appendGclidToUrl(partner.partnerUrl, gclid));
    }
  }, [partner.partnerUrl]);

  const handleCtaClick = () => {
    track("brand_click", {
      partner_name: partner.name,
      partner_id: String(partner.id),
      order: String(order),
      is_mobile: String(isMobile),
      has_gclid: String(!!getStoredGclid()),
    });
  };

  // Rating logic
  const rating = partner.rating ?? (10 - (order - 1) * 0.1);
  
  // Star logic
  let starCount = 4;
  if (order <= 3) starCount = 5;
  else if (order <= 7) starCount = 4.5;

  const renderStars = (count: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => {
          const fill = i + 1 <= count ? "fill-secondary text-secondary" : (i + 0.5 <= count ? "fill-secondary/50 text-secondary" : "text-border");
          return <Star key={i} size={14} className={fill} />;
        })}
      </div>
    );
  };

  const imageUrl = getImageUrl(partner.logo);

  if (isMobile) {
    return (
      <div className="bg-panel backdrop-blur-panel border border-border rounded-xl overflow-hidden mb-3 flex flex-col">
        {/* Top Section (2 columns) */}
        <div className="flex p-3 gap-3 border-b border-border/50">
          {/* Left: Logo */}
          <div className="w-32 h-20 bg-white/5 rounded-lg flex items-center justify-center p-2 shrink-0">
            <img 
              src={imageUrl} 
              alt={partner.name} 
              className="max-w-full max-h-full object-contain"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
          </div>
          
          {/* Right: Rating, Stars, Votes */}
          <div className="flex flex-col justify-center gap-0.5">
            <div className="text-xl font-black text-secondary italic">
              {rating.toFixed(1)}
            </div>
            {renderStars(starCount)}
            <div className="text-[8px] text-text-muted uppercase tracking-widest font-bold">
              {Math.floor(Math.random() * 500) + 500} VOTES
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="p-3 flex flex-col gap-3">
          <div className="text-xs font-bold leading-tight text-white">
            {partner.bonusText}
          </div>
          
          <a 
            href={linkUrl}
            onClick={handleCtaClick}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-button w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
          >
            {order === 1 ? <Zap size={14} fill="currentColor" /> : <Gift size={14} />}
            Play Now
          </a>
          
          <div className="flex items-center justify-center gap-1.5 text-[9px] text-text-muted">
            <Info size={8} />
            Min deposit £10 • T&Cs Apply • 18+
          </div>
        </div>
      </div>
    );
  }

  // Desktop Layout
  return (
    <div className="bg-panel backdrop-blur-panel border border-border rounded-3xl overflow-hidden mb-6 hover:border-primary/30 transition-all group shadow-xl">
      <div className="flex items-center p-6 gap-8">
        {/* Order Badge */}
        <div className="hidden lg:flex w-10 h-10 rounded-full bg-white/5 border border-white/10 items-center justify-center font-bold text-lg">
          {order}
        </div>

        {/* Logo */}
        <div className="w-44 h-44 bg-white/5 rounded-2xl flex items-center justify-center p-4 shrink-0 group-hover:bg-white/10 transition-colors">
          <img 
            src={imageUrl} 
            alt={partner.name} 
            className="max-w-full max-h-full object-contain"
            onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
          />
        </div>

        {/* Info */}
        <div className="flex-grow flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold">{partner.name}</h3>
            {order === 1 && (
              <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-primary/30">
                Top Rated
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <div className="text-3xl font-black text-secondary italic leading-none mb-1">
                {rating.toFixed(1)}
              </div>
              {renderStars(starCount)}
            </div>
            <div className="h-10 w-px bg-border/50 mx-2" />
            <div className="flex flex-col gap-1">
              <div className="text-sm font-bold text-white max-w-xs">
                {partner.bonusText}
              </div>
              <div className="text-[10px] text-text-muted flex items-center gap-1">
                <ShieldCheck size={12} className="text-primary" />
                UKGC Licensed & Regulated
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3 min-w-[200px]">
          <a 
            href={linkUrl}
            onClick={handleCtaClick}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-button w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-base uppercase tracking-widest group-hover:shadow-neon"
          >
            Play Now
            <ChevronRight size={20} />
          </a>
          <Link href={`/reviews/${partner.id}`} className="text-xs text-text-muted hover:text-white transition-colors underline underline-offset-4">
            Read Full Review
          </Link>
          <p className="text-[10px] text-text-muted text-center max-w-[150px]">
            T&Cs Apply. 18+ Please Gamble Responsibly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;
