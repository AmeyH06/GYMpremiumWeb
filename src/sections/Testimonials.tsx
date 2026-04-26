'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  name: string;
  photo: string;
  rating: number;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Vikram Sharma',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    rating: 5,
    quote: 'AntiGravity completely changed my approach to fitness. The trainers are world-class and the facility is unlike anything else.',
  },
  {
    name: 'Neha Patel',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    rating: 5,
    quote: 'I lost 15kg in 5 months. The personalized nutrition plan and dedicated coaching made all the difference in my journey.',
  },
  {
    name: 'Rohan Mehta',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
    rating: 5,
    quote: 'Best investment I have ever made in myself. The community here pushes you to be better every single day. Incredible atmosphere.',
  },
  {
    name: 'Aisha Khan',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    rating: 5,
    quote: 'From someone who was nervous about joining a gym, AntiGravity made me feel welcome from day one. Now I cannot imagine life without it.',
  },
  {
    name: 'Arjun Reddy',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    rating: 5,
    quote: 'The equipment quality is unmatched. Every machine, every dumbbell — it is clear they invest in the best for their members.',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="bg-[#afa08a] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-[#050505] mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Member Stories
        </motion.h2>

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="bg-white/10 backdrop-blur-md border border-[#050505]/10 rounded-2xl p-8 md:p-12"
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-[#651818]"
                  style={{ backgroundImage: `url(${testimonials[current].photo})` }}
                />
                <div>
                  <p className="text-[#050505] font-medium text-lg">
                    {testimonials[current].name}
                  </p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#FFD700] text-[#FFD700]" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[#050505]/80 italic text-lg leading-relaxed">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              className="p-2 text-[#050505]/60 hover:text-[#050505] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-[#651818] w-6' : 'bg-[#050505]/20'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 text-[#050505]/60 hover:text-[#050505] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
