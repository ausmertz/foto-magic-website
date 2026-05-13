"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Lightbox } from "@/components/ui/Lightbox";

const images = [
  { src: "/images/wedding/wedding-11.jpeg", category: "Wedding" },
  { src: "/images/photobooth/photobooth-1.jpeg", category: "Photobooth" },
  { src: "/images/wedding/wedding-12.jpeg", category: "Wedding" },
  { src: "/images/wedding/wedding-13.jpeg", category: "Wedding" },
  { src: "/images/photobooth/photobooth-2.jpeg", category: "Photobooth" },
  { src: "/images/wedding/wedding-14.jpeg", category: "Wedding" },
];

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="py-24 bg-brand-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 block">Our Work</span>
            <h2 className="text-4xl md:text-6xl font-serif text-brand-black">Portfolio</h2>
          </div>
          <Link href="/gallery">
            <Button variant="outline">View All Gallery</Button>
          </Link>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group cursor-pointer overflow-hidden bg-brand-beige"
              onClick={() => openLightbox(i)}
            >
              <Image
                src={image.src}
                alt={`Gallery image ${i + 1}`}
                width={800}
                height={1000}
                className="w-full grayscale hover:grayscale-0 transition-all duration-700 ease-in-out transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-brand-white uppercase tracking-widest text-sm border-b border-brand-gold pb-1">{image.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        images={images.map(img => img.src)}
        initialIndex={activeImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
