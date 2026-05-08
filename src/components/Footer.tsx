import React from "react";
import Link from "next/link";
import { ShieldCheck, ExternalLink } from "lucide-react";
import { getCurrentYear } from "@/lib/utils";

const Footer = () => {
  const currentYear = getCurrentYear();

  const links = [
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Responsible Gambling", href: "/responsible-gambling" },
  ];

  const supportLinks = [
    { name: "BeGambleAware.org", href: "https://www.begambleaware.org" },
    { name: "GamCare", href: "https://www.gamcare.org.uk" },
    { name: "GAMSTOP", href: "https://www.gamstop.co.uk" },
  ];

  return (
    <footer className="bg-panel backdrop-blur-panel border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <img src="/website_logo.png" alt="10 Casino Offers UK" className="h-8 w-auto object-contain" />
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-md mb-6">
              10casinoffersuk.org is your trusted source for independent online casino reviews in the United Kingdom. 
              We provide up-to-date information on bonuses, games, and security to help you make informed decisions.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
                <span className="text-xs font-bold">18+</span>
              </a>
              <a href="https://www.gamblingcommission.gov.uk/" target="_blank" rel="noopener noreferrer" className="bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors">
                <span className="text-[10px] font-bold tracking-tighter">UKGC LICENSED</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-text-muted hover:text-primary text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-text-muted hover:text-primary text-sm transition-colors flex items-center gap-1"
                  >
                    {link.name} <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <div className="mb-6 flex flex-wrap justify-center gap-8 opacity-70 hover:opacity-100 transition-all items-center">
            {/* Regulatory signs wrapped in <a> */}
            <a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer">
              <img src="/gambleaware.png" alt="BeGambleAware" className="h-8 w-auto object-contain" />
            </a>
            <a href="https://www.gamcare.org.uk" target="_blank" rel="noopener noreferrer">
              <img src="/gamcare.png" alt="GamCare" className="h-8 w-auto object-contain" />
            </a>
            <a href="https://www.gamstop.co.uk" target="_blank" rel="noopener noreferrer">
              <img src="/gamestop.png" alt="GAMSTOP" className="h-8 w-auto object-contain" />
            </a>
          </div>
          
          <div className="max-w-3xl mx-auto mb-6 space-y-4">
            <p className="text-[10px] text-text-muted leading-relaxed">
              <span className="font-bold text-white/80">Affiliate disclosure:</span> We may earn a commission when users sign up through links on our website.
            </p>
            <p className="text-[10px] text-text-muted leading-relaxed">
              <span className="font-bold text-white/80">No platform service:</span> We do not provide platform services. All services are offered by licensed third-party operators. We do not advertise any game directly or accept money or deposits. We are strictly a review and guide website.
            </p>
            <p className="text-[10px] text-text-muted leading-relaxed">
              Disclaimer: Gambling involves risk. Please only gamble with money you can afford to lose. 
              Online gambling is illegal in some jurisdictions. It is your responsibility to check your local regulations before playing online. 
              We may receive a commission from some of the links on this website. This does not affect our reviews or ratings.
            </p>
          </div>

          <p className="text-xs text-text-muted">
            © {currentYear} 10casinoffersuk.org. All rights reserved. 🔞 18+ Only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
