import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { schoolInfo } from "@/data/schoolData";

export const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative container-custom section-padding">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
            Siap Bergabung dengan Keluarga Besar Nusantara?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Pendaftaran tahun ajaran 2024/2025 sudah dibuka. Jadilah bagian dari 
            generasi unggul yang siap membangun masa depan Indonesia.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-8"
            >
              <Link to="/admissions">
                Daftar Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8"
            >
              <a href={`tel:${schoolInfo.phone}`}>
                <Phone className="mr-2 h-5 w-5" />
                Hubungi Kami
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
