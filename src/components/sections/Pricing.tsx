"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const weddingServices = [
  {
    title: "Essential Package",
    price: "NPR 50,000",
    features: ["1-day coverage", "Photo + Video", "200 edited photos", "Cinematic highlight video"],
  },
  {
    title: "Classic Package",
    price: "NPR 65,000",
    popular: true,
    features: ["1-day coverage", "250–300 edited photos", "Cinematic video", "Luxury Album (200 photos)"],
  },
  {
    title: "Premium Package",
    price: "NPR 85,000–95,000",
    features: ["Full-day coverage", "300–400 edited photos", "Cinematic storytelling film", "Includes Photobook"],
  },
];

const photoboothServices = [
  {
    title: "Essential",
    price: "NPR 28,000",
    features: [
      "3 hours coverage",
      "200 high-quality prints",
      "1 Professional template",
      "Props + backdrop included",
      "On-site operator",
    ],
  },
  {
    title: "Classic",
    price: "NPR 38,000",
    popular: true,
    features: [
      "4 hours coverage",
      "300 high-quality prints",
      "Choice of 1 from 2 templates",
      "Custom name/date design",
      "Full digital gallery (24h delivery)",
      "Props + backdrop included",
    ],
  },
  {
    title: "Premium",
    price: "NPR 50,000",
    features: [
      "5 hours coverage",
      "400–500 prints",
      "Fully custom template design",
      "Premium backdrop selection",
      "Priority setup & support",
      "Full digital gallery (24h delivery)",
    ],
  },
];

const combos = [
  {
    title: "Essential Combo",
    price: "NPR 75,000",
    description: "Wedding + basic photobooth",
  },
  {
    title: "Classic Combo",
    price: "NPR 90,000",
    popular: true,
    description: "Wedding (Classic) + Photobooth (Classic)",
  },
  {
    title: "Premium Combo",
    price: "NPR 120,000",
    description: "Premium wedding + premium photobooth",
  },
];

export function Pricing() {
  return (
    <section id="packages" className="py-24 bg-brand-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 block">Investments</span>
          <h2 className="text-4xl md:text-6xl font-serif text-brand-black">Our Packages</h2>
        </div>

        {/* Wedding Photography */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-2xl font-serif text-brand-charcoal">Wedding Photography & Videography</h3>
            <div className="flex-1 h-[1px] bg-brand-gold/30" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {weddingServices.map((pkg, i) => (
              <PricingCard key={i} {...pkg} />
            ))}
          </div>
        </div>

        {/* Photobooth */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-2xl font-serif text-brand-charcoal">Photobooth Services</h3>
            <div className="flex-1 h-[1px] bg-brand-gold/30" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {photoboothServices.map((pkg, i) => (
              <PricingCard key={i} {...pkg} />
            ))}
          </div>
        </div>

        {/* Add-ons Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-xl font-serif text-brand-charcoal uppercase tracking-widest">Enhancements & Add-ons</h3>
            <div className="flex-1 h-[1px] bg-brand-gold/20" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-brand-gold font-serif text-lg mb-4">Wedding Extras</h4>
              <ul className="space-y-3">
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Physical Wedding Album</span>
                  <span className="font-semibold text-brand-black">NPR 5,000</span>
                </li>
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Premium Photobook</span>
                  <span className="font-semibold text-brand-black">NPR 15,000</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-brand-gold font-serif text-lg mb-4">Photobooth Extras</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Extra Hour</span>
                  <span className="font-semibold text-brand-black">NPR 6,000</span>
                </li>
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Custom Template</span>
                  <span className="font-semibold text-brand-black">NPR 3,000</span>
                </li>
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Extra Prints</span>
                  <span className="font-semibold text-brand-black">NPR 40–60/pc</span>
                </li>
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Custom Backdrop</span>
                  <span className="font-semibold text-brand-black">NPR 5k–10k</span>
                </li>
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Guest Video Messages</span>
                  <span className="font-semibold text-brand-black">NPR 5k–8k</span>
                </li>
                <li className="flex justify-between text-sm border-b border-brand-gold/10 pb-2">
                  <span className="text-brand-text-mid">Photobooth Album</span>
                  <span className="font-semibold text-brand-black">NPR 7,000</span>
                </li>
              </div>
            </div>
          </div>
        </div>

        {/* Combos */}
        <div className="bg-brand-black text-brand-white p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

          <div className="relative z-10">
            <div className="text-center mb-16">
              <span className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 block">Best Value</span>
              <h3 className="text-4xl font-serif mb-4">Combo Packages</h3>
              <p className="text-brand-gold-pale font-light max-w-lg mx-auto">Everything handled by one team. Less stress, better coordination, better value.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {combos.map((combo, i) => (
                <div key={i} className={`p-8 border ${combo.popular ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-white/10'} transition-all hover:border-brand-gold/50`}>
                  {combo.popular && (
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-4 block">Most Popular</span>
                  )}
                  <h4 className="text-xl font-serif mb-2">{combo.title}</h4>
                  <p className="text-brand-gold font-medium mb-4">{combo.price}</p>
                  <p className="text-sm text-brand-text-muted mb-6">{combo.description}</p>
                  <Button
                    variant={combo.popular ? 'secondary' : 'outline'}
                    className={combo.popular ? '' : 'border-brand-white text-brand-white hover:bg-brand-white hover:text-brand-black'}
                    size="sm"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Select Combo
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingCard({ title, price, features, popular }: any) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`bg-brand-white p-10 relative shadow-sm border-t-4 ${popular ? 'border-brand-gold' : 'border-transparent'}`}
    >
      {popular && (
        <div className="absolute top-0 right-0 bg-brand-gold text-brand-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
          Most Popular
        </div>
      )}
      <h4 className="text-2xl font-serif mb-2 text-brand-black">{title}</h4>
      <p className="text-brand-gold font-semibold text-lg mb-8">{price}</p>

      <ul className="space-y-4 mb-10">
        {features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-3 text-sm text-brand-text-mid">
            <span className="text-brand-gold mt-1">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={popular ? 'primary' : 'outline'}
        className="w-full"
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        Check Availability
      </Button>
    </motion.div>
  );
}
