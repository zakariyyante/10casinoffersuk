import React from "react";

export const dynamic = "force-dynamic";

export default function TermsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-12">
          Terms and <span className="text-primary">Conditions</span>
        </h1>
        
        <div className="prose prose-invert prose-primary max-w-none text-text-muted space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using 10casinoffersuk.org, you agree to be bound by these Terms and Conditions. 
              If you do not agree with any part of these terms, you must not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Age Restriction</h2>
            <p>
              You must be at least 18 years of age to use this website. By using this website, you warrant and 
              represent that you are at least 18 years of age.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Information Accuracy</h2>
            <p>
              While we strive to provide accurate and up-to-date information, the world of online gambling 
              changes rapidly. We do not warrant the completeness or accuracy of the information published 
              on this website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Affiliate Disclosure</h2>
            <p>
              10casinoffersuk.org is an affiliate marketing website. This means we may receive commissions 
              for referrals to the casinos listed on our site. This does not affect the cost to you as a player.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Responsible Gambling</h2>
            <p>
              Gambling should be treated as a form of entertainment, not a way to make money. 
              We encourage all our users to gamble responsibly. If you feel you have a problem, 
              please visit BeGambleAware.org.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
