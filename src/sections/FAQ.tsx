'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Do you offer trial sessions?',
    answer: 'Yes, we offer a complimentary 3-day trial pass for first-time visitors. Experience our facility, attend classes, and meet our trainers before committing to a membership. Contact us via WhatsApp or visit our front desk to schedule your trial.',
  },
  {
    question: 'Do you have personal trainers?',
    answer: 'Absolutely. We have 25+ certified personal trainers specializing in strength, conditioning, yoga, nutrition, and rehabilitation. Each trainer undergoes rigorous certification and continuous education. Personal training packages start from ₹5,999/month.',
  },
  {
    question: 'Are beginners welcome?',
    answer: 'Every expert was once a beginner. Our onboarding program includes a complimentary fitness assessment, facility tour, and introductory session with a trainer. We also offer beginner-friendly group classes designed to build confidence and foundational strength.',
  },
  {
    question: 'What are membership fees?',
    answer: 'Our memberships range from ₹3,999/month for basic access to ₹29,999/year for our all-inclusive annual plan. Quarterly plans at ₹9,999 offer the best value with trainer support and nutrition planning included. Corporate and family discounts are available.',
  },
  {
    question: 'Is parking available?',
    answer: 'Yes, we provide complimentary basement parking for all members. The facility includes 50+ designated parking spots with CCTV surveillance. Valet parking is available during peak hours (6-9 AM, 5-8 PM).',
  },
  {
    question: 'Do you provide diet plans?',
    answer: 'Our certified nutritionists create personalized meal plans based on your goals, dietary preferences, and lifestyle. This includes macro calculations, meal prep guides, supplement recommendations, and weekly check-ins to track progress and adjust as needed.',
  },
];

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#050505] py-24 md:py-32" ref={ref}>
      <div className="premium-container max-w-3xl">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-white mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Common Questions
        </motion.h2>

        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="border-b border-white/10"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <button
                className={`w-full text-left py-6 flex justify-between items-center cursor-pointer transition-colors duration-300 ${
                  openIndex === i ? 'text-[#afa08a]' : 'text-white'
                }`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="text-lg font-light pr-8">{faq.question}</span>
                <Plus
                  size={20}
                  className={`flex-shrink-0 transition-transform duration-400 ${
                    openIndex === i ? 'rotate-45' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-white/60 text-base leading-relaxed pb-6">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
