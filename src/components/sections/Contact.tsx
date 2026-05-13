"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AvailabilityCalendar } from "@/components/ui/AvailabilityCalendar";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-warm-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <span className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 block">Get in Touch</span>
          <h2 className="text-4xl md:text-6xl font-serif text-brand-black mb-8">Let's create magic together</h2>
          <p className="text-brand-text-mid font-light text-lg leading-relaxed mb-12">
            Whether you're planning an intimate ceremony or a grand celebration, we're here to help you preserve every moment. Check our availability for your date.
          </p>

          <AvailabilityCalendar />

          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-brand-gold font-bold">Email</h4>
                <p className="text-lg text-brand-charcoal">hello@fotomagic.com.np</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-brand-gold font-bold">Call Us</h4>
                <p className="text-lg text-brand-charcoal">+977 980 000 0000</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          id="contact-form"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-brand-beige p-8 md:p-12 shadow-sm h-fit sticky top-32"
        >
          <h3 className="text-2xl font-serif text-brand-black mb-8 text-center">Inquiry Form</h3>
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
            <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
            <input type="hidden" name="subject" value="New Inquiry from Foto Magic Website" />
            <input type="hidden" name="from_name" value="Foto Magic Inquiry" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="full-name" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">Full Name</label>
                <input id="full-name" name="name" type="text" required className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none text-brand-charcoal" placeholder="Enter your name" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">Email Address</label>
                <input id="email" name="email" type="email" required className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none text-brand-charcoal" placeholder="Enter your email" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="event-date" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">Event Date</label>
                <input
                  id="event-date"
                  name="event_date"
                  type="date"
                  className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none text-brand-charcoal"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="service-interest" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">Service Interest</label>
                <select id="service-interest" name="service_interest" className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none appearance-none text-brand-charcoal">
                  <option>Wedding Package</option>
                  <option>Photobooth Package</option>
                  <option>Combo Package</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="package-selection" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">Package Selection</label>
                <select id="package-selection" name="package_selection" className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none appearance-none text-brand-charcoal">
                  <option>Essential</option>
                  <option>Classic (Most Popular)</option>
                  <option>Premium</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="referral" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">How did you hear about us?</label>
                <input id="referral" name="referral" type="text" className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none text-brand-charcoal" placeholder="Instagram, Friend, etc." />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-[10px] uppercase tracking-widest font-bold text-brand-text-mid">Extra Note / Your Message</label>
              <textarea id="message" name="message" rows={4} className="w-full bg-brand-white border-none p-4 focus:ring-1 focus:ring-brand-gold outline-none resize-none text-brand-charcoal" placeholder="Tell us more about your event..."></textarea>
            </div>

            <Button className="w-full" size="lg">Send Inquiry</Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
