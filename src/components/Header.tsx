"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border py-1 md:py-2" : "bg-transparent py-2 md:py-4"
    )}>
      {/* 18+ Disclaimer */}
      <div className="bg-secondary/10 border-b border-secondary/20 py-0.5 md:py-1 text-center">
        <p className="text-[9px] md:text-xs text-secondary font-medium tracking-wider uppercase">
          🔞 18+ | Please Gamble Responsibly | BeGambleAware.org
        </p>
      </div>

      <div className="container mx-auto px-4 flex items-center justify-between mt-0.5 md:mt-2">
        <Link href="/" className="flex items-center gap-2 group">
          <img src="/website_logo.png" alt="10 Casino Offers UK" className="h-7 md:h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-foreground p-1.5"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "fixed inset-0 top-[88px] bg-background z-40 md:hidden transition-transform duration-300 ease-in-out",
        isMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <nav className="flex flex-col items-center gap-8 pt-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-2xl font-bold hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-8 p-4 border border-primary/20 rounded-xl bg-primary/5 text-center max-w-[80%]">
            <p className="text-xs text-text-muted">
              Find the best regulated casinos in the UK. We only list licensed operators.
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
