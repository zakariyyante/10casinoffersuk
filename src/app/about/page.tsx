import React from "react";
import { Shield, Users, Target, CheckCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8 text-center">
            About <span className="text-primary">10 Casino Offers UK</span>
          </h1>
          
          <div className="bg-panel border border-border rounded-[40px] p-8 md:p-12 mb-16">
            <p className="text-xl text-text-muted leading-relaxed mb-8">
              Founded in 2024, 10casinoffersuk.org was born out of a simple observation: the UK gambling market is crowded, 
              and players need a reliable, independent voice to guide them through the noise.
            </p>
            <p className="text-lg text-text-muted leading-relaxed">
              Our mission is to provide the most comprehensive, honest, and up-to-date information about online casinos 
              operating in the United Kingdom. We don't just list casinos; we audit them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-panel border border-border p-8 rounded-3xl">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Integrity</h3>
              <p className="text-text-muted leading-relaxed">
                We are 100% independent. While we may receive commissions from some of the brands we list, 
                this never influences our ratings or reviews. Our first loyalty is to our readers.
              </p>
            </div>
            <div className="bg-panel border border-border p-8 rounded-3xl">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <Users className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Experts</h3>
              <p className="text-text-muted leading-relaxed">
                Our team consists of former casino employees, professional gamblers, and industry analysts 
                who know exactly what to look for in a top-tier operator.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            <h2 className="text-3xl font-bold text-center mb-12">What We Stand For</h2>
            {[
              { title: "Transparency", desc: "We disclose all terms and conditions, including the ones casinos try to hide." },
              { title: "Safety", desc: "We only recommend casinos that are fully licensed by the UK Gambling Commission." },
              { title: "Responsibility", desc: "We actively promote responsible gambling and provide resources for those who need help." }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-6">
                <div className="mt-1">
                  <CheckCircle className="text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-text-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
