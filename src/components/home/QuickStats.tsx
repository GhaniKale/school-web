import { quickStats } from "@/data/schoolData";

export const QuickStats = () => {
  return (
    <section className="relative -mt-16 z-20">
      <div className="container-custom section-padding !py-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-card rounded-xl p-6 shadow-soft card-hover border border-border"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-sm font-medium text-foreground">{stat.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
