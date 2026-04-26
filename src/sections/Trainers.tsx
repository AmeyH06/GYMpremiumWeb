'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Trainer {
  name: string;
  specialty: string;
  certifications: string;
  photo: string;
  bio: string;
}

const trainers: Trainer[] = [
  {
    name: 'Raj Malhotra',
    specialty: 'Strength & Conditioning',
    certifications: 'NSCA-CSCS, ACE-CPT',
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&q=80',
    bio: '12+ years transforming athletes and fitness enthusiasts with evidence-based training.',
  },
  {
    name: 'Kavita Singh',
    specialty: 'Yoga & Flexibility',
    certifications: 'RYT-500, Pilates Certified',
    photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500&q=80',
    bio: 'Blending traditional yoga with modern movement science for holistic wellness.',
  },
  {
    name: 'Amit Verma',
    specialty: 'CrossFit & HIIT',
    certifications: 'CrossFit L3, ISSA-CPT',
    photo: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?w=500&q=80',
    bio: 'Former competitive athlete bringing intensity and precision to every session.',
  },
  {
    name: 'Priya Nair',
    specialty: 'Nutrition & Fat Loss',
    certifications: 'PN-L2, NASM-CNC',
    photo: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=500&q=80',
    bio: 'Specializing in body recomposition through sustainable nutrition strategies.',
  },
];

export default function Trainers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="trainers" className="bg-[#050505] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-white mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Expert Trainers
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              className="group relative overflow-hidden cursor-pointer"
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  style={{ backgroundImage: `url(${trainer.photo})` }}
                />
              </div>

              {/* Info */}
              <div className="pt-4">
                <p className="text-white text-lg font-medium">{trainer.name}</p>
                <p className="text-[#afa08a] text-sm uppercase tracking-wider">{trainer.specialty}</p>
                <p className="text-white/50 text-xs mt-1">{trainer.certifications}</p>
              </div>

              {/* Hover overlay with bio */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <p className="text-white text-lg font-medium mb-1">{trainer.name}</p>
                  <p className="text-[#afa08a] text-sm uppercase tracking-wider mb-3">{trainer.specialty}</p>
                  <p className="text-white/70 text-sm">{trainer.bio}</p>
                  <div className="flex gap-3 mt-4">
                    <a href="#" className="text-white/40 hover:text-[#00E5FF] transition-colors" aria-label={`${trainer.name} Instagram`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                    <a href="#" className="text-white/40 hover:text-[#00E5FF] transition-colors" aria-label={`${trainer.name} LinkedIn`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
