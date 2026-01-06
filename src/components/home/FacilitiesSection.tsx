import { Badge } from "@/components/ui/badge";
import { facilities } from "@/data/schoolData";

export const FacilitiesSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="secondary" className="mb-4">
            Fasilitas
          </Badge>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Fasilitas Modern untuk Pembelajaran Optimal
          </h2>
          <p className="text-muted-foreground">
            Dilengkapi dengan fasilitas lengkap dan modern untuk mendukung 
            kegiatan belajar mengajar yang efektif.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.name}
                className="group p-6 rounded-xl bg-card border border-border card-hover text-center"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-medium text-foreground mb-1">{facility.name}</h3>
                <p className="text-xs text-muted-foreground">{facility.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
