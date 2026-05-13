import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Link href="/">
            <Image
              src="/logo.jpg"
              alt="Foto Magic"
              width={160}
              height={40}
              className="mb-6"
            />
          </Link>
          <p className="text-brand-text-muted max-w-sm font-light leading-relaxed">
            Premium wedding media company based in Kathmandu, Nepal. Capturing your most precious moments with modern elegance and cinematic excellence.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6 text-brand-gold">Services</h4>
          <ul className="space-y-4 text-sm uppercase tracking-widest font-light">
            <li><Link href="#weddings" className="hover:text-brand-gold transition-colors">Wedding Photo & Video</Link></li>
            <li><Link href="#photobooth" className="hover:text-brand-gold transition-colors">Interactive Photobooth</Link></li>
            <li><Link href="#packages" className="hover:text-brand-gold transition-colors">Combo Packages</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6 text-brand-gold">Contact</h4>
          <ul className="space-y-4 text-sm font-light">
            <li className="text-brand-text-muted">Kathmandu, Nepal</li>
            <li><a href="mailto:hello@fotomagic.com.np" className="hover:text-brand-gold transition-colors">hello@fotomagic.com.np</a></li>
            <li><a href="tel:+9779800000000" className="hover:text-brand-gold transition-colors">+977 980 000 0000</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-brand-charcoal flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-[0.2em] text-brand-text-muted">
        <p>&copy; {new Date().getFullYear()} Foto Magic Nepal. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="https://www.instagram.com/fotomagic_np/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">Instagram</a>
          <a href="https://www.facebook.com/fotomagic.np" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">Facebook</a>
          <a href="#" className="hover:text-brand-gold transition-colors">Vimeo</a>
        </div>
      </div>
    </footer>
  );
}
