'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Members' },
  { value: '25+', label: 'Trainers' },
  { value: '4.9★', label: 'Rating' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="bg-[#050505] py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="premium-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            className="relative aspect-[4/5] overflow-hidden"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={inView ? { clipPath: 'inset(0% 0 0 0)' } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              className="text-[#afa08a] tracking-[0.2em] uppercase text-sm mb-4"
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            >
              Our Legacy
            </motion.p>

            <motion.h2
              className="text-5xl md:text-7xl font-light text-white mb-8 tracking-wide"
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              Built for the Dedicated
            </motion.h2>

            <motion.p
              className="text-white/60 text-lg leading-relaxed mb-12 max-w-lg"
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              For over a decade, we&apos;ve redefined what a gym can be. State-of-the-art equipment
              meets personalized coaching in an environment designed for those who refuse to settle.
              Every detail — from the knurled grip of our dumbbells to the precision of our training
              programs — is engineered for one purpose: your transformation.
            </motion.p>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ y: 30, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <p className="text-2xl font-light text-white/80">
                    <span className="text-[#00E5FF]">{stat.value.replace(/[^\d.]/g, '')}</span>
                    <span className="text-white/60">{stat.value.replace(/[\d.]/g, '')}</span>
                  </p>
                  <p className="text-xs tracking-[0.15em] uppercase text-white/40 mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
