'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', alt: 'Gym floor overview' },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80', alt: 'Dumbbell rack' },
  { src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80', alt: 'Training session' },
  { src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80', alt: 'Weight area' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80', alt: 'Cardio zone' },
  { src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80', alt: 'Personal training' },
  { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80', alt: 'Strength training' },
  { src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80', alt: 'Modern equipment' },
  { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80', alt: 'Boxing area' },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const navigateLightbox = (direction: number) => {
    if (selectedIndex === null) return;
    const newIndex = (selectedIndex + direction + galleryImages.length) % galleryImages.length;
    setSelectedIndex(newIndex);
  };

  return (
    <section className="bg-[#050505] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-white mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Inside the Facility
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, i) => (
            <motion.button
              key={i}
              className={`relative overflow-hidden group cursor-pointer ${
                i === 0 ? 'md:row-span-2' : ''
              }`}
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              onClick={() => setSelectedIndex(i)}
              aria-label={`View ${image.alt}`}
            >
              <div
                className={`w-full bg-cover bg-center group-hover:brightness-110 group-hover:scale-[1.03] transition-all duration-700 ${
                  i === 0 ? 'aspect-[3/4] md:h-full' : 'aspect-video'
                }`}
                style={{ backgroundImage: `url(${image.src})` }}
              />
              <div className="absolute inset-0 bg-[#651818]/0 group-hover:bg-[#651818]/10 transition-all duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white z-10 p-2"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-2 z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <motion.img
              key={selectedIndex}
              src={galleryImages[selectedIndex].src}
              alt={galleryImages[selectedIndex].alt}
              className="max-w-[90vw] max-h-[85vh] object-contain"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-2 z-10"
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
