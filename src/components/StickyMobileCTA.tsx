'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/9867234716?text=Hello, I\'d like to know more about membership plans / book a trial session.';

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#050505]/95 backdrop-blur-md border-t border-white/10 p-3 flex gap-3"
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <button
            onClick={() => {
              const el = document.getElementById('membership');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex-1 bg-white text-[#050505] py-3 text-sm uppercase tracking-wider font-medium hover:bg-[#afa08a] transition-all duration-300"
          >
            Join Now
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#22C55E] text-[#050505] py-3 text-sm uppercase tracking-wider font-medium flex items-center justify-center gap-2 hover:bg-[#16a34a] transition-all duration-300"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
