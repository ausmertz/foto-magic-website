"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/Button";

const navigation = [
  { name: "Weddings", href: "/#gallery" },
  { name: "Photobooth", href: "/#photobooth" },
  { name: "Packages", href: "/#packages" },
  { name: "Gallery", href: "/gallery" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-brand-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="relative h-10 w-40">
          <Image
            src="/logo.jpg"
            alt="Foto Magic"
            fill
            className={cn("object-contain transition-all")}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:text-brand-gold",
                scrolled ? "text-brand-charcoal" : "text-brand-white"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/#contact">
            <Button
              size="sm"
              variant={scrolled ? "primary" : "secondary"}
            >
              Book Now
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn("p-2 transition-colors", scrolled ? "text-brand-charcoal" : "text-brand-white")}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-white border-t border-brand-beige p-6 space-y-4 shadow-xl">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-lg font-serif tracking-wide text-brand-charcoal hover:text-brand-gold"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setIsOpen(false)}>
            <Button className="w-full mt-4">
              Book Now
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
