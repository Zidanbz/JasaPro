import Link from 'next/link';
import { Mountain, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-muted text-muted-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-foreground">
              <Mountain className="h-6 w-6 text-primary" />
              <span className="font-headline">MitraJasa</span>
            </Link>
            <p className="max-w-md">
              Partner terpercaya Anda dalam mengembangkan Usaha Mikro, Kecil, dan Menengah (UMKM) di Indonesia. Kami ada untuk kesuksesan Anda.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Layanan</h4>
            <ul className="space-y-2">
              <li><Link href="#services" className="hover:text-primary transition-colors">Pemasaran Digital</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Konsultasi Keuangan</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Bantuan Hukum</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Identitas Brand</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors">Setup E-commerce</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Kontak Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-primary shrink-0" />
                <span>Jl. Jend. Sudirman No. 123, Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@mitrajasa.com" className="hover:text-primary transition-colors">info@mitrajasa.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+622112345678" className="hover:text-primary transition-colors">+62 21 1234 5678</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-8 mt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} MitraJasa. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
