import React from "react";
import { Mail, MessageSquare, Globe, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Have a question about a casino? Found an error in our reviews? 
              Or just want to say hello? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-panel border border-border p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <h3 className="font-bold">Email Us</h3>
                </div>
                <p className="text-text-muted text-sm mb-2">General Inquiries:</p>
                <a href="mailto:info@10casinoffersuk.org" className="text-primary font-bold hover:underline">
                  info@10casinoffersuk.org
                </a>
              </div>

              <div className="bg-panel border border-border p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                    <MessageSquare className="text-primary" size={20} />
                  </div>
                  <h3 className="font-bold">Partnerships</h3>
                </div>
                <p className="text-text-muted text-sm mb-2">Affiliate Inquiries:</p>
                <a href="mailto:partners@10casinoffersuk.org" className="text-primary font-bold hover:underline">
                  partners@10casinoffersuk.org
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <form className="bg-panel border border-border p-8 md:p-10 rounded-[40px] space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-text-muted">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-text-muted">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-text-muted">Subject</label>
                  <input 
                    type="text" 
                    placeholder="How can we help?"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-text-muted">Message</label>
                  <textarea 
                    rows={5}
                    placeholder="Your message here..."
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="neon-button w-full py-4 rounded-2xl uppercase tracking-widest font-bold">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
