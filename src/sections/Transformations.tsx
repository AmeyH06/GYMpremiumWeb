'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';

interface TransformationStory {
  name: string;
  duration: string;
  program: string;
  before: string;
  after: string;
}

const stories: TransformationStory[] = [
  {
    name: 'Rahul',
    duration: '6 months',
    program: 'Fat Loss Program',
    before: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
  },
  {
    name: 'Priya',
    duration: '8 months',
    program: 'Muscle Gain Program',
    before: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&q=80',
  },
  {
    name: 'Arjun',
    duration: '4 months',
    program: 'Personal Training',
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80',
  },
];

function BeforeAfterSlider({ story }: { story: TransformationStory }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative aspect-[3/4] overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        role="slider"
        aria-label={`Before and after comparison for ${story.name}`}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
      >
        {/* After (Full color) */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${story.after})` }}
        />

        {/* Before (Grayscale, clipped) */}
        <div
          className="absolute inset-0 bg-cover bg-center grayscale brightness-75"
          style={{
            backgroundImage: `url(${story.before})`,
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        />

        {/* Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#00E5FF] z-10"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#00E5FF] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M6 10L3 10M3 10L5 8M3 10L5 12M14 10L17 10M17 10L15 8M17 10L15 12" stroke="#050505" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-[#050505]/70 px-3 py-1 text-xs tracking-wider uppercase text-white/80">
          Before
        </div>
        <div className="absolute top-4 right-4 bg-[#050505]/70 px-3 py-1 text-xs tracking-wider uppercase text-white/80">
          After
        </div>
      </div>

      {/* Caption */}
      <div>
        <p className="text-white font-medium">{story.name}</p>
        <p className="text-[#afa08a] text-sm">{story.duration}</p>
        <p className="text-white/60 text-xs">{story.program}</p>
      </div>
    </div>
  );
}

export default function Transformations() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-[#050505] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-white mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Real Results. Real People.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, i) => (
            <motion.div
              key={story.name}
              initial={{ y: 30, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <BeforeAfterSlider story={story} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
