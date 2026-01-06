import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { programs, schedule } from "@/data/schoolData";

const Programs = () => {
  const [filter, setFilter] = useState<"all" | "akademik" | "ekstrakurikuler">("all");

  const filteredPrograms = filter === "all" 
    ? programs 
    : programs.filter(p => p.category === filter);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom section-padding !py-0">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              Program
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Program & Kurikulum
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Program akademik dan ekstrakurikuler yang dirancang untuk mengembangkan 
              potensi siswa secara menyeluruh.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Filter */}
          <div className="flex flex-wrap gap-3 mb-10">
            {[
              { value: "all", label: "Semua Program" },
              { value: "akademik", label: "Akademik" },
              { value: "ekstrakurikuler", label: "Ekstrakurikuler" },
            ].map((item) => (
              <Button
                key={item.value}
                variant={filter === item.value ? "default" : "outline"}
                onClick={() => setFilter(item.value as typeof filter)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Programs Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program, index) => {
              const Icon = program.icon;
              return (
                <Card
                  key={program.id}
                  className="group card-hover border-border"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <Badge 
                        variant={program.category === "akademik" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {program.category === "akademik" ? "Akademik" : "Ekskul"}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-serif mt-4">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {program.description}
                    </p>
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs font-medium text-foreground mb-3">Keunggulan:</p>
                      <ul className="space-y-2">
                        {program.features.map((feature) => (
                          <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <Badge variant="secondary" className="mb-4">
                Jadwal
              </Badge>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                Jadwal Kegiatan Harian
              </h2>
            </div>

            <Card className="border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-primary/5">
                    <TableHead className="font-serif font-bold text-foreground">Waktu</TableHead>
                    <TableHead className="font-serif font-bold text-foreground">Kegiatan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedule.map((item, index) => (
                    <TableRow 
                      key={item.time}
                      className={index % 2 === 0 ? "bg-card" : "bg-muted/30"}
                    >
                      <TableCell className="font-medium text-primary">{item.time}</TableCell>
                      <TableCell className="text-foreground">{item.activity}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </div>
      </section>

      {/* Curriculum Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                  Kurikulum Merdeka
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Kami menerapkan Kurikulum Merdeka yang memberikan keleluasaan 
                  kepada siswa untuk mengeksplorasi minat dan bakat mereka sambil 
                  tetap memenuhi standar kompetensi nasional.
                </p>
                <ul className="space-y-3">
                  {[
                    "Pembelajaran berbasis proyek",
                    "Asesmen formatif berkelanjutan",
                    "Profil Pelajar Pancasila",
                    "Penguatan karakter terintegrasi",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                  Program Pengembangan
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Selain kurikulum nasional, kami memiliki program tambahan untuk 
                  mempersiapkan siswa menghadapi persaingan global dan melanjutkan 
                  ke perguruan tinggi terbaik.
                </p>
                <ul className="space-y-3">
                  {[
                    "Persiapan UTBK dan SNBT",
                    "Program Olimpiade Sains",
                    "English Enhancement Program",
                    "Bimbingan Karir dan Konseling",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                      <span className="h-2 w-2 rounded-full bg-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
