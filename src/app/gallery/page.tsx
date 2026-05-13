"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Lightbox } from "@/components/ui/Lightbox";

const weddingPhotos = Array.from({ length: 16 }, (_, i) => `/images/wedding/wedding-${i + 11}.jpeg`);
const photoboothPhotos = [
  ...Array.from({ length: 10 }, (_, i) => `/images/photobooth/photobooth-${i + 1}.jpeg`),
  ...Array.from({ length: 6 }, (_, i) => `/images/photobooth/photobooth-${i + 13}.jpeg`)
];

const allPhotos = [...weddingPhotos, ...photoboothPhotos];

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main className="bg-brand-white min-h-screen">
      <Navbar />

      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-brand-gold hover:text-brand-black transition-colors mb-12 uppercase tracking-widest text-xs font-bold">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Our Portfolio</h1>
          <p className="text-gray-600 font-light max-w-2xl text-lg">
            A curated collection of love stories and joyful celebrations. From intimate Kathmandu weddings to vibrant photobooth experiences.
          </p>
        </div>

        {/* Wedding Section */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-serif">Wedding Photography</h2>
            <div className="flex-1 h-[1px] bg-brand-gold/20" />
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {weddingPhotos.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden group bg-brand-beige cursor-pointer"
                onClick={() => openLightbox(i)}
              >
                <Image
                  src={src}
                  alt={`Wedding Photo ${i + 1}`}
                  width={600}
                  height={800}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Photobooth Section */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-serif">Photobooth Experience</h2>
            <div className="flex-1 h-[1px] bg-brand-gold/20" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {photoboothPhotos.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative aspect-square overflow-hidden group bg-brand-beige cursor-pointer"
                onClick={() => openLightbox(weddingPhotos.length + i)}
              >
                <Image
                  src={src}
                  alt={`Photobooth Photo ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <Lightbox
        images={allPhotos}
        initialIndex={activeImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      <Footer />
    </main>
  );
}
