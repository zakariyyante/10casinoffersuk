import React from "react";
import { Info, ShieldAlert, BadgeCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AffiliateDisclosurePage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Info className="text-secondary" size={40} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
            Affiliate <span className="text-secondary">Disclosure</span>
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Transparency is our priority. Here is how we operate and maintain our website.
          </p>
        </div>

        <div className="bg-panel backdrop-blur-panel border border-border rounded-[40px] p-8 md:p-12 mb-12">
          <div className="prose prose-invert prose-primary max-w-none text-text-muted space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <BadgeCheck className="text-secondary" /> Who We Are
              </h2>
              <p>
                <strong>10 Casino Offers UK</strong> is operated by <strong>Digital Media Solutions Ltd</strong>, 
                located at 123 Business Avenue, London, EC1A 1BB, United Kingdom.
              </p>
              <p>
                We are strictly a <strong>review and guide website</strong>. Our goal is to provide UK players with 
                comprehensive information, expert analysis, and the latest offers from licensed online casinos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <ShieldAlert className="text-secondary" /> Important Notice
              </h2>
              <ul className="list-disc pl-6 space-y-4">
                <li>
                  <strong>No Direct Advertising:</strong> We do not advertise any specific game directly. 
                  Our content focuses on reviewing the platforms (casinos) that host these games.
                </li>
                <li>
                  <strong>No Financial Transactions:</strong> We <strong>never accept money, deposits, or wagers</strong> 
                  directly from users. All gambling activities take place on the third-party casino websites we review.
                </li>
                <li>
                  <strong>Independent Reviews:</strong> While we receive commissions from the brands listed on our site, 
                  this does not influence our editorial integrity or the honesty of our reviews.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">How We Make Money</h2>
              <p>
                10casinoffersuk.org uses affiliate links. When you click on a link to a casino and register as a new user, 
                we may receive a referral fee for user acquisition. This revenue allows us to keep our 
                content free for all readers and maintain our high standards of research and testing. 
                We do not monetize or receive commissions based on your deposits or gambling activity.
              </p>
            </section>

            <section className="bg-secondary/5 border border-secondary/20 p-6 rounded-2xl">
              <p className="text-sm italic">
                Disclaimer: Gambling involves risk. Please only gamble with money you can afford to lose. 
                Always check the terms and conditions of any casino before signing up. 18+ Only.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
