'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Can my child try SpellQuest before we pay?',
    answer: 'Yes! You can start with our free trial that gives full access to all features for 7 days. No credit card required to begin.',
  },
  {
    question: 'Can multiple children share one account?',
    answer: 'Absolutely! You can create multiple child profiles under one account. Each child gets their own progress tracking and personalized learning path.',
  },
  {
    question: 'How do cancellations work?',
    answer: "You can cancel anytime from your Parent Settings with just one click. If you cancel, you'll still have access until the end of your current billing period.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground text-center mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-foreground">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-text-muted transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-text-muted">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
