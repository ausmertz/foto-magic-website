import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Gallery } from "@/components/sections/Gallery";
import { PhotoboothExperience } from "@/components/sections/PhotoboothExperience";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <Gallery />
      <PhotoboothExperience />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
