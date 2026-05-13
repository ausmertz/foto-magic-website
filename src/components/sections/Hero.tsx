"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black">
      {/* Background Image / Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-60 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: 'url("/images/wedding/wedding-26.jpeg")' }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black/80" />

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-brand-gold uppercase tracking-[0.4em] text-sm mb-6 block"
        >
          Premium Wedding Media
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-brand-white text-5xl md:text-8xl font-serif mb-8 leading-tight"
        >
          Capturing the <br /> <span className="italic">Magic</span> of Your Story
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-brand-gold-pale text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Luxury wedding photography, cinematography, and interactive photobooth experiences in Kathmandu, Nepal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Button
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Weddings
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-brand-white text-brand-white hover:bg-brand-white hover:text-brand-black"
            onClick={() => document.getElementById('photobooth')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Our Photobooth
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
