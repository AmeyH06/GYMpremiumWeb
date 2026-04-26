'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const quickLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <footer className="relative overflow-hidden" ref={ref}>
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#050505]/80 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=60')`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 py-24">
        <div className="premium-container">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h3 className="text-2xl font-light tracking-[0.3em] uppercase text-white mb-4">
              AntiGravity
            </h3>
            <p className="text-white/40 text-sm">
              Transform Your Body. Elevate Your Life.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="flex flex-wrap justify-center gap-8 mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/60 hover:text-white text-sm tracking-wider transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center gap-6 mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {['Instagram', 'Facebook', 'YouTube'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/40 hover:text-[#00E5FF] transition-colors duration-300 text-sm"
                aria-label={`Follow us on ${social}`}
              >
                {social}
              </a>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-12 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/30 text-xs">
                © 2026 AntiGravity Fitness. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
