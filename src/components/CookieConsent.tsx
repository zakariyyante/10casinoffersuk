"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { setCookie, getCookie, COOKIE_CONSENT } from "@/lib/cookies";
import { Shield, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const consent = getCookie(COOKIE_CONSENT);
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setIsSaving(true);
    setTimeout(() => {
      setCookie(COOKIE_CONSENT, "accepted", 365);
      setIsVisible(false);
      setIsSaving(false);
      
      // Google Consent Mode V2 (simplified)
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag('consent', 'update', {
          'ad_storage': 'granted',
          'ad_user_data': 'granted',
          'ad_personalization': 'granted',
          'analytics_storage': 'granted'
        });
      }
    }, 600);
  };

  const handleDecline = () => {
    setIsSaving(true);
    setTimeout(() => {
      setCookie(COOKIE_CONSENT, "declined", 365);
      setIsVisible(false);
      setIsSaving(false);
    }, 600);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[100] animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="bg-panel border border-primary/30 rounded-3xl p-6 shadow-2xl shadow-primary/10 backdrop-blur-xl">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0">
            <Shield className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Cookie Preferences</h3>
            <p className="text-xs text-text-muted leading-relaxed">
              We use cookies to enhance your experience, analyze site traffic, and serve personalized ads. 
              By clicking "Accept All", you consent to our use of cookies.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            disabled={isSaving}
            className="flex-grow neon-button py-3 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2"
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Check size={16} />
                Accept All
              </>
            )}
          </button>
          <button
            onClick={handleDecline}
            disabled={isSaving}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs uppercase tracking-widest transition-colors"
          >
            Decline
          </button>
        </div>
        
        <div className="mt-4 text-center">
          <Link href="/privacy" className="text-[10px] text-text-muted hover:text-primary underline underline-offset-2">
            Read our Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
