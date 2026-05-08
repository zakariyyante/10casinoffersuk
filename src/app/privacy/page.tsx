import React from "react";

export const dynamic = "force-dynamic";

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-12">
          Privacy <span className="text-primary">Policy</span>
        </h1>
        
        <div className="prose prose-invert prose-primary max-w-none text-text-muted space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
            <p>
              We collect minimal information from our users. This includes technical data like your IP address, 
              browser type, and device information, which we use to optimize our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Cookies</h2>
            <p>
              We use cookies to enhance your experience and track affiliate referrals. You can manage your 
              cookie preferences through our cookie consent banner.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Third-Party Links</h2>
            <p>
              Our website contains links to third-party websites. We are not responsible for the privacy 
              practices or content of these external sites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect any information we collect. 
              However, no method of transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page 
              with an updated revision date.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
