import React from "react";
import { Heart, Shield, Phone, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ResponsibleGamblingPage() {
  const resources = [
    { name: "BeGambleAware", url: "https://www.begambleaware.org", phone: "0808 8020 133" },
    { name: "GamCare", url: "https://www.gamcare.org.uk", phone: "0808 8020 133" },
    { name: "GAMSTOP", url: "https://www.gamstop.co.uk", phone: "" },
    { name: "Gamblers Anonymous", url: "https://www.gamblersanonymous.org.uk", phone: "" }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="text-primary" size={40} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
            Responsible <span className="text-primary">Gambling</span>
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            At 10 Casino Offers UK, we want you to enjoy gambling as a safe and fun activity. 
            Staying in control is key to a positive experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-panel border border-border p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Shield className="text-primary" /> Tips for Safe Play
            </h3>
            <ul className="space-y-4 text-text-muted">
              <li>• Set a budget before you start and stick to it.</li>
              <li>• Never chase your losses.</li>
              <li>• Take regular breaks.</li>
              <li>• Don't gamble when you're stressed or upset.</li>
              <li>• Only gamble with money you can afford to lose.</li>
            </ul>
          </div>

          <div className="bg-panel border border-border p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6">Warning Signs</h3>
            <ul className="space-y-4 text-text-muted">
              <li>• Spending more time or money than intended.</li>
              <li>• Borrowing money to gamble.</li>
              <li>• Neglecting work or family responsibilities.</li>
              <li>• Feeling anxious or guilty about gambling.</li>
              <li>• Hiding your gambling from others.</li>
            </ul>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-[40px] p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Need Help?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {resources.map((res) => (
              <div key={res.name} className="bg-background border border-border p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h4 className="text-xl font-bold mb-2">{res.name}</h4>
                  {res.phone && (
                    <div className="flex items-center gap-2 text-primary font-bold mb-4">
                      <Phone size={16} /> {res.phone}
                    </div>
                  )}
                </div>
                <a 
                  href={res.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors"
                >
                  Visit Website <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
