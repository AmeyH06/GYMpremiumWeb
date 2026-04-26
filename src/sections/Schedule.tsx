'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ClassSlot {
  time: string;
  classes: Record<string, { name: string; type: string }>;
}

const classTypes: Record<string, string> = {
  yoga: 'bg-[#afa08a]/20 text-[#afa08a]',
  hiit: 'bg-[#651818]/30 text-white',
  strength: 'bg-[#00E5FF]/10 text-[#00E5FF]',
  cardio: 'bg-[#651818]/20 text-white',
  crossfit: 'bg-[#651818]/40 text-white',
  boxing: 'bg-[#333333] border border-[#651818] text-white',
};

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const schedule: ClassSlot[] = [
  {
    time: '6:00 AM',
    classes: {
      Mon: { name: 'Yoga', type: 'yoga' },
      Tue: { name: 'HIIT', type: 'hiit' },
      Wed: { name: 'Yoga', type: 'yoga' },
      Thu: { name: 'HIIT', type: 'hiit' },
      Fri: { name: 'Yoga', type: 'yoga' },
      Sat: { name: 'CrossFit', type: 'crossfit' },
    },
  },
  {
    time: '8:00 AM',
    classes: {
      Mon: { name: 'Strength', type: 'strength' },
      Tue: { name: 'Cardio', type: 'cardio' },
      Wed: { name: 'Strength', type: 'strength' },
      Thu: { name: 'Boxing', type: 'boxing' },
      Fri: { name: 'Strength', type: 'strength' },
      Sat: { name: 'HIIT', type: 'hiit' },
      Sun: { name: 'Yoga', type: 'yoga' },
    },
  },
  {
    time: '10:00 AM',
    classes: {
      Mon: { name: 'CrossFit', type: 'crossfit' },
      Wed: { name: 'CrossFit', type: 'crossfit' },
      Fri: { name: 'CrossFit', type: 'crossfit' },
      Sat: { name: 'Strength', type: 'strength' },
      Sun: { name: 'Cardio', type: 'cardio' },
    },
  },
  {
    time: '5:00 PM',
    classes: {
      Mon: { name: 'Boxing', type: 'boxing' },
      Tue: { name: 'Strength', type: 'strength' },
      Wed: { name: 'Boxing', type: 'boxing' },
      Thu: { name: 'Strength', type: 'strength' },
      Fri: { name: 'HIIT', type: 'hiit' },
      Sat: { name: 'Yoga', type: 'yoga' },
    },
  },
  {
    time: '6:30 PM',
    classes: {
      Mon: { name: 'HIIT', type: 'hiit' },
      Tue: { name: 'Yoga', type: 'yoga' },
      Wed: { name: 'Cardio', type: 'cardio' },
      Thu: { name: 'CrossFit', type: 'crossfit' },
      Fri: { name: 'Strength', type: 'strength' },
    },
  },
  {
    time: '8:00 PM',
    classes: {
      Mon: { name: 'Cardio', type: 'cardio' },
      Tue: { name: 'Boxing', type: 'boxing' },
      Wed: { name: 'HIIT', type: 'hiit' },
      Thu: { name: 'Cardio', type: 'cardio' },
      Fri: { name: 'Boxing', type: 'boxing' },
    },
  },
];

export default function Schedule() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const today = new Date().getDay();
  const todayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][today];

  return (
    <section id="schedule" className="bg-[#333333] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <motion.h2
          className="text-5xl md:text-7xl font-light text-white mb-16 tracking-wide"
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Class Schedule
        </motion.h2>

        <motion.div
          className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0"
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr>
                <th className="text-left text-white/40 text-xs tracking-[0.2em] uppercase py-4 px-3 w-24">
                  Time
                </th>
                {days.map((day) => (
                  <th
                    key={day}
                    className={`text-center text-xs tracking-[0.2em] uppercase py-4 px-2 ${
                      day === todayName
                        ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]'
                        : 'text-white/40'
                    }`}
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((slot) => (
                <tr key={slot.time} className="border-t border-white/5">
                  <td className="text-white/60 text-sm py-4 px-3 font-light">
                    {slot.time}
                  </td>
                  {days.map((day) => {
                    const cls = slot.classes[day];
                    return (
                      <td key={day} className={`text-center py-4 px-2 ${day === todayName ? 'border-l-2 border-[#00E5FF]/30' : ''}`}>
                        {cls ? (
                          <span
                            className={`inline-block px-3 py-1.5 rounded-full text-xs uppercase tracking-wider ${classTypes[cls.type]}`}
                          >
                            {cls.name}
                          </span>
                        ) : (
                          <span className="text-white/10 text-xs">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
