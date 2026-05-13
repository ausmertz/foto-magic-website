"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function PhotoboothExperience() {
  const highlights = [
    {
      title: "DSLR-based Setup",
      description: "No grainy webcams. We use high-end Canon DSLRs for crisp, professional quality photos.",
      icon: "📸"
    },
    {
      title: "Studio Lighting",
      description: "Perfect lighting every time. Our professional strobe lights make everyone look their best.",
      icon: "💡"
    },
    {
      title: "Instant Prints",
      description: "High-speed lab-quality prints in seconds. A tangible memory for your guests to keep.",
      icon: "🖨️"
    },
    {
      title: "Digital Gallery",
      description: "All photos uploaded to a private Google Drive gallery within 24 hours.",
      icon: "☁️"
    },
    {
      title: "One Template per Event",
      description: "One clean, elegant template per event ensures a smooth and fast operation for your guests.",
      icon: "📄"
    }
  ];

  return (
    <section id="photobooth" className="py-24 bg-brand-charcoal text-brand-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 block">Interactive Fun</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8">The Photobooth Experience</h2>
            <p className="text-brand-gold-pale font-light text-lg leading-relaxed mb-10">
              Not just a service, but a premium experience. We provide a smooth, professionally managed photobooth setup that adds a layer of magic to your celebration. No chaos, no hidden costs—just high-quality memories for you and your guests.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {highlights.map((item, i) => (
                <div key={i} className="space-y-3">
                  <span className="text-2xl">{item.icon}</span>
                  <h4 className="text-lg font-serif text-brand-gold">{item.title}</h4>
                  <p className="text-sm text-brand-text-muted leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10 overflow-hidden">
              <Image
                src="/images/photobooth/photobooth-3.jpeg"
                alt="Photobooth Experience"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-8 border-brand-gold/20 -z-0 hidden md:block" />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-gold/10 blur-3xl -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
