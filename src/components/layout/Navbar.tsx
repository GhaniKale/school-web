import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { schoolInfo } from "@/data/schoolData";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Profil" },
  { href: "/programs", label: "Program" },
  { href: "/admissions", label: "Pendaftaran" },
  { href: "/news", label: "Berita" },
  { href: "/contact", label: "Kontak" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="hidden md:block bg-primary text-primary-foreground">
        <div className="container-custom section-padding !py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="truncate max-w-[300px]">{schoolInfo.address}</span>
              </span>
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {schoolInfo.phone}
              </span>
            </div>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {schoolInfo.hours}
            </span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-card/95 backdrop-blur-md border-b border-border shadow-soft">
        <div className="container-custom section-padding !py-0">
          <div className="flex h-16 md:h-20 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-lg md:text-xl">N</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-serif font-bold text-foreground text-lg md:text-xl leading-tight">
                  SMA Nusantara
                </p>
                <p className="text-xs text-muted-foreground">Bangsa</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <Button asChild className="hidden sm:flex">
                <Link to="/admissions">Daftar Sekarang</Link>
              </Button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-border bg-card animate-fade-in">
            <div className="container-custom section-padding !py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="w-full mt-4">
                <Link to="/admissions" onClick={() => setIsOpen(false)}>
                  Daftar Sekarang
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
