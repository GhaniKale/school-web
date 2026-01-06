import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { schoolInfo } from "@/data/schoolData";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* School Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-secondary-foreground font-serif font-bold text-xl">N</span>
              </div>
              <div>
                <p className="font-serif font-bold text-lg">SMA Nusantara</p>
                <p className="text-sm text-primary-foreground/70">Bangsa</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Mendidik generasi unggul dengan karakter dan prestasi untuk Indonesia yang lebih baik.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="hover:text-secondary transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors" aria-label="Youtube">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "Profil Sekolah" },
                { href: "/programs", label: "Program Akademik" },
                { href: "/admissions", label: "Pendaftaran" },
                { href: "/news", label: "Berita & Kegiatan" },
                { href: "/contact", label: "Hubungi Kami" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>{schoolInfo.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>{schoolInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>{schoolInfo.email}</span>
              </li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Lokasi</h3>
            <div className="aspect-video rounded-lg bg-primary-foreground/10 flex items-center justify-center overflow-hidden">
              <div className="text-center p-4">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <p className="text-sm text-primary-foreground/60">Peta Lokasi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>© {new Date().getFullYear()} SMA Nusantara Bangsa. Hak Cipta Dilindungi.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-primary-foreground transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
