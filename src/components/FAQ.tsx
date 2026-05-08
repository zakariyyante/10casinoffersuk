"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Are online casinos legal in the UK?",
    answer: "Yes, online casinos are legal in the UK as long as they are licensed and regulated by the UK Gambling Commission (UKGC). All casinos listed on our site hold a valid UKGC license."
  },
  {
    question: "How do you rate the casinos?",
    answer: "We rate casinos based on several criteria including licensing, game variety, bonus fairness, payout speed, and customer support. Our rankings are updated regularly to reflect the current market."
  },
  {
    question: "What is a wagering requirement?",
    answer: "A wagering requirement is a condition attached to a bonus that specifies how many times you must play through the bonus amount before you can withdraw any winnings derived from it."
  },
  {
    question: "Can I play for free?",
    answer: "Many UK online casinos offer 'demo' or 'free play' versions of their games, allowing you to try them out before wagering real money. However, you still need to verify your age first."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-3xl bg-background/40 backdrop-blur-md p-10 rounded-[40px] border border-white/5">
        <div className="flex items-center gap-3 mb-12 justify-center">
          <HelpCircle className="text-primary w-8 h-8" />
          <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={cn(
                "border rounded-2xl transition-all duration-300",
                openIndex === index ? "bg-panel border-primary/30" : "bg-panel/50 border-border hover:border-white/20"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-bold text-lg">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-text-muted" />}
              </button>
              
              <div className={cn(
                "overflow-hidden transition-all duration-300",
                openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              )}>
                <p className="px-6 pb-6 text-text-muted leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
