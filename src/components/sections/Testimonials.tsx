"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sushant & Aditi",
    date: "Dec 2023",
    rating: 5,
    text: "Foto Magic made our wedding memories so special. The team was professional, and the cinematic film was beyond our expectations. Highly recommend the Classic Combo!",
  },
  {
    name: "Rohan Shakya",
    date: "Jan 2024",
    rating: 5,
    text: "The photobooth was the highlight of our reception! Guests loved the instant prints, and the custom template design was beautiful. Smooth experience from start to finish.",
  },
  {
    name: "Priyanka Gurung",
    date: "Feb 2024",
    rating: 5,
    text: "Premium service at its best. Everything was organized, no hidden costs, and the photos are stunning. The team coordination was perfect.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 block">Kind Words</span>
          <h2 className="text-4xl md:text-6xl font-serif text-brand-black">Client Love</h2>
          <p className="mt-4 text-brand-text-muted font-light">Trusted by couples across Kathmandu</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-brand-beige border border-brand-gold/10 relative"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-charcoal font-light italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div>
                <h4 className="font-serif text-brand-black">{review.name}</h4>
                <p className="text-xs text-brand-gold uppercase tracking-widest">{review.date}</p>
              </div>

              <div className="absolute top-8 right-8 opacity-10">
                <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.1111 0L15.5556 4.44444C11.1111 8.88889 8.88889 13.3333 8.88889 17.7778H17.7778V32H0V17.7778C0 11.1111 3.7037 5.18519 11.1111 0ZM33.3333 0L37.7778 4.44444C33.3333 8.88889 31.1111 13.3333 31.1111 17.7778H40V32H22.2222V17.7778C22.2222 11.1111 25.9259 5.18519 33.3333 0Z" fill="currentColor"/>
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-brand-text-muted uppercase tracking-[0.2em]">
            Verified Google Reviews — <span className="text-brand-gold italic">Integration Pending API Key</span>
          </p>
        </div>
      </div>
    </section>
  );
}
