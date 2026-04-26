'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { UserCheck, Flame, Dumbbell, Users, TrendingUp, Apple } from 'lucide-react';

const programs = [
  {
    icon: UserCheck,
    title: 'Personal Training',
    description: 'One-on-one sessions with certified trainers, tailored to your goals and fitness level.',
  },
  {
    icon: Flame,
    title: 'Fat Loss Program',
    description: 'Scientifically designed fat-burning protocols combining HIIT, strength, and nutrition.',
  },
  {
    icon: Dumbbell,
    title: 'Muscle Gain Program',
    description: 'Progressive overload training with periodized hypertrophy for maximum muscle development.',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'High-energy group sessions including yoga, boxing, CrossFit, and functional training.',
  },
  {
    icon: TrendingUp,
    title: 'Strength Training',
    description: 'Powerlifting and Olympic lifting programs for raw strength and athletic performance.',
  },
  {
    icon: Apple,
    title: 'Nutrition Coaching',
    description: 'Customized meal plans and macro tracking with certified nutritionists for optimal results.',
  },
];

export default function Programs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="programs" className="bg-[#afa08a] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-[#050505] mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Elite Training Programs
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                className="group bg-[#050505]/5 border border-[#050505]/10 p-8 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:border-[#651818] hover:shadow-lg hover:shadow-[#651818]/10"
                initial={{ y: 30, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <Icon
                  size={32}
                  className="text-[#651818] mb-6 transition-transform duration-500 group-hover:-translate-y-1"
                />
                <h3 className="text-[#050505] uppercase tracking-[0.15em] font-medium text-lg mb-3">
                  {program.title}
                </h3>
                <p className="text-[#050505]/70 text-sm leading-relaxed">
                  {program.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
