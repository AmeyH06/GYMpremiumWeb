'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/9867234716?text=Hello, I\'d like to know more about membership plans / book a trial session.';

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="bg-[#050505] py-24 md:py-32" ref={ref}>
      <div className="premium-container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Column */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="text-[#afa08a] tracking-[0.2em] uppercase text-sm mb-4">
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-6xl font-light text-white mb-12 tracking-wide">
              Start Your Journey
            </h2>

            <div className="space-y-6 mb-12">
              <a
                href="tel:+919867234716"
                className="flex items-center gap-4 text-white hover:text-[#00E5FF] transition-colors group"
              >
                <Phone size={20} className="text-white/40 group-hover:text-[#00E5FF]" />
                <span>+91 98672 34716</span>
              </a>

              <a
                href="mailto:info@antigravityfitness.com"
                className="flex items-center gap-4 text-white hover:text-[#00E5FF] transition-colors group"
              >
                <Mail size={20} className="text-white/40 group-hover:text-[#00E5FF]" />
                <span>info@antigravityfitness.com</span>
              </a>

              <div className="flex items-start gap-4 text-white/80">
                <MapPin size={20} className="text-white/40 mt-1 flex-shrink-0" />
                <span>AntiGravity Fitness Center, Andheri West, Mumbai, Maharashtra 400058</span>
              </div>

              <div className="flex items-center gap-4 text-white/60">
                <Clock size={20} className="text-white/40" />
                <span>Mon-Sat: 5AM - 11PM | Sun: 7AM - 9PM</span>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#22C55E] text-[#050505] py-4 px-8 font-medium uppercase tracking-wider hover:bg-[#16a34a] transition-all duration-300"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="mt-12 space-y-8">
              {[
                { label: 'Name', type: 'text', key: 'name' as const },
                { label: 'Email', type: 'email', key: 'email' as const },
                { label: 'Phone', type: 'tel', key: 'phone' as const },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-white/40 text-sm uppercase tracking-wider block mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={formData[field.key]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#afa08a] text-white py-3 outline-none transition-colors"
                    required
                    aria-label={field.label}
                  />
                </div>
              ))}

              <div>
                <label className="text-white/40 text-sm uppercase tracking-wider block mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                  className="w-full bg-transparent border-b border-white/20 focus:border-[#afa08a] text-white py-3 outline-none transition-colors resize-none"
                  aria-label="Message"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-[#050505] py-4 uppercase tracking-wider font-medium hover:bg-[#afa08a] transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Map Column */}
          <motion.div
            className="relative"
            initial={{ x: 40, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="sticky top-24">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.7!2d72.83!3d19.13!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzQ4LjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1619876543210!5m2!1sen!2sin"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl border border-white/10"
                title="AntiGravity Fitness location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
