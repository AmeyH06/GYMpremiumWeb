'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check } from 'lucide-react';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  price: string;
  period: string;
  featured: boolean;
  badge?: string;
  features: PlanFeature[];
}

const plans: Plan[] = [
  {
    name: 'Monthly',
    price: '₹3,999',
    period: '/month',
    featured: false,
    features: [
      { text: 'Full Gym Access', included: true },
      { text: 'All Group Classes', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Trainer Support', included: false },
      { text: 'Nutrition Plan', included: false },
      { text: 'Sauna Access', included: false },
    ],
  },
  {
    name: 'Quarterly',
    price: '₹9,999',
    period: '/quarter',
    featured: true,
    badge: 'BEST VALUE',
    features: [
      { text: 'Full Gym Access', included: true },
      { text: 'All Group Classes', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Trainer Support', included: true },
      { text: 'Nutrition Plan', included: true },
      { text: 'Sauna Access', included: false },
    ],
  },
  {
    name: 'Annual',
    price: '₹29,999',
    period: '/year',
    featured: false,
    features: [
      { text: 'Full Gym Access', included: true },
      { text: 'All Group Classes', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Trainer Support', included: true },
      { text: 'Nutrition Plan', included: true },
      { text: 'Sauna Access', included: true },
    ],
  },
];

export default function Membership() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="membership" className="bg-[#050505] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-white mb-6 tracking-wide text-center"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Choose Your Commitment
        </motion.h2>

        <motion.p
          className="text-white/50 text-center mb-16 max-w-lg mx-auto"
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Invest in yourself. Every plan includes access to premium equipment and a transformative community.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative p-8 border transition-all duration-500 ${
                plan.featured
                  ? 'bg-white/[0.03] border-white/10 border-t-4 border-t-[#651818] -translate-y-6 shadow-2xl shadow-[#651818]/20'
                  : 'bg-white/[0.03] border-white/10'
              }`}
              initial={{ y: 40, opacity: 0 }}
              animate={inView ? { y: plan.featured ? -24 : 0, opacity: 1 } : {}}
              transition={{
                duration: 0.8,
                delay: i === 1 ? 0.2 : 0,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              {plan.badge && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#651818] text-white text-xs tracking-[0.2em] uppercase px-4 py-1.5">
                  {plan.badge}
                </span>
              )}

              <h3 className="text-white text-lg tracking-[0.15em] uppercase font-medium mb-2">
                {plan.name}
              </h3>

              <div className="mb-8">
                <span className="text-4xl md:text-5xl font-light text-white">{plan.price}</span>
                <span className="text-white/40 text-sm">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={`flex items-center gap-3 text-sm ${
                      feature.included ? 'text-white/80' : 'text-white/30 line-through'
                    }`}
                  >
                    <Check
                      size={16}
                      className={feature.included ? 'text-[#00E5FF]' : 'text-white/20'}
                    />
                    {feature.text}
                  </li>
                ))}
              </ul>

              <button
                className="w-full bg-white text-[#050505] py-4 text-sm uppercase tracking-wider font-medium hover:bg-[#afa08a] transition-all duration-300"
                aria-label={`Join ${plan.name} plan`}
              >
                Join Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
