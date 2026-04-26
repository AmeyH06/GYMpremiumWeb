'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/9867234716?text=Hello, I\'d like to know more about membership plans / book a trial session.';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#22C55E] rounded-full flex items-center justify-center shadow-lg shadow-[#22C55E]/30 hover:scale-110 hover:shadow-xl transition-all duration-300 whatsapp-float"
          initial={{ y: 20, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle size={24} className="text-white" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
