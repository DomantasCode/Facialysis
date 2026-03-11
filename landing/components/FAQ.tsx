import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';

const faqs: FAQItem[] = [
  {
    question: "Is this scientifically accurate?",
    answer: "Yes. Facialysis uses the Facial Action Coding System (FACS) originally developed by psychologists. We analyze 68 distinct facial landmarks to determine structural correlations with behavioral archetypes, with an accuracy rate of 98% compared to manual expert analysis."
  },
  {
    question: "Is my photo safe?",
    answer: "Absolutely. Your privacy is our top priority. Photos are processed via an encrypted connection and are permanently deleted from our servers within 48 hours of analysis generation. We never share or sell your biometric data."
  },
  {
    question: "How much does the analysis cost?",
    answer: "You can start the quiz and see your preliminary archetype summary for free. The comprehensive 15-page PDF report, which includes deep ancestral insights and vitality scores, is available for a one-time payment of $19 (discounted from $67)."
  },
  {
    question: "Do I need a special camera?",
    answer: "No. Any standard smartphone camera works perfectly. We just need a well-lit photo where your face is clearly visible, without glasses or heavy makeup obscuring your features."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 lg:py-20 bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 text-center mb-12">
          Common Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 ${
                  isOpen ? 'shadow-md ring-1 ring-gold-200/50' : 'hover:shadow-md'
                }`}
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group select-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className={`text-lg font-medium transition-colors duration-300 ${
                    isOpen ? 'text-gold-600' : 'text-navy-900 group-hover:text-gold-600/80'
                  }`}>
                    {faq.question}
                  </span>
                  <div className={`
                    flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                    ${isOpen ? 'bg-gold-50 text-gold-600 rotate-180' : 'bg-gray-50 text-gray-400 group-hover:bg-gold-50 group-hover:text-gold-600'}
                  `}>
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>
                
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-0">
                      <div className="h-px w-full bg-gray-100 mb-4" />
                      <p className="text-gray-600 leading-relaxed font-light">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};