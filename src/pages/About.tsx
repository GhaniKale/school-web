import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Target, 
  Eye, 
  Heart, 
  BookOpen, 
  Users, 
  Trophy, 
  GraduationCap,
  Calendar 
} from "lucide-react";
import { schoolInfo, teachers } from "@/data/schoolData";

const About = () => {
  const values = [
    { icon: Heart, title: "Integritas", description: "Menjunjung kejujuran dan tanggung jawab" },
    { icon: Users, title: "Kebersamaan", description: "Menghargai perbedaan dan gotong royong" },
    { icon: BookOpen, title: "Kecendekiaan", description: "Mencintai ilmu dan pembelajaran" },
    { icon: Trophy, title: "Keunggulan", description: "Berusaha menjadi yang terbaik" },
  ];

  const schoolData = [
    { label: "Tahun Berdiri", value: schoolInfo.founded.toString() },
    { label: "Akreditasi", value: schoolInfo.accreditation },
    { label: "Total Siswa", value: `${schoolInfo.students}+` },
    { label: "Tenaga Pendidik", value: `${schoolInfo.teachers} orang` },
    { label: "Ekstrakurikuler", value: `${schoolInfo.extracurriculars} kegiatan` },
    { label: "Prestasi", value: `${schoolInfo.achievements}+ penghargaan` },
  ];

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
              Tentang Kami
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Profil Sekolah
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Mengenal lebih dekat perjalanan, visi, dan nilai-nilai yang menjadi 
              fondasi pendidikan di SMA Nusantara Bangsa.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="outline" className="mb-4">
                Sejarah
              </Badge>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
                Perjalanan Kami Sejak 1985
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SMA Nusantara Bangsa didirikan pada tahun 1985 oleh sekelompok pendidik 
                  visioner yang memiliki cita-cita untuk menciptakan sekolah yang tidak 
                  hanya unggul dalam akademik, tetapi juga dalam pembentukan karakter.
                </p>
                <p>
                  Berawal dari bangunan sederhana dengan 100 siswa, kini kami telah 
                  berkembang menjadi institusi pendidikan yang dipercaya lebih dari 
                  1.200 keluarga dengan fasilitas modern dan tenaga pendidik berkualitas.
                </p>
                <p>
                  Selama hampir empat dekade, ribuan alumni kami telah berkontribusi 
                  dalam berbagai bidang kehidupan, membuktikan bahwa pendidikan karakter 
                  yang kami tanamkan menghasilkan generasi pemimpin yang berintegritas.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
                alt="Sejarah Sekolah"
                className="rounded-2xl shadow-warm"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="h-8 w-8" />
                  <div>
                    <p className="text-3xl font-serif font-bold">{new Date().getFullYear() - 1985}</p>
                    <p className="text-sm">Tahun Pengalaman</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Visi</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Menjadi sekolah unggulan yang menghasilkan generasi berkarakter, 
                  berilmu, dan berdaya saing global, serta mampu berkontribusi positif 
                  bagi bangsa dan negara.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Misi</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    Menyelenggarakan pendidikan berkualitas dengan kurikulum terpadu
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    Membangun karakter siswa berdasarkan nilai-nilai luhur bangsa
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    Mengembangkan potensi siswa melalui kegiatan akademik dan non-akademik
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="h-2 w-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    Menciptakan lingkungan belajar yang kondusif dan inklusif
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">
              Nilai-nilai Kami
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Fondasi Pendidikan Karakter
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="text-center p-6 rounded-xl bg-card border border-border card-hover"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden border-border">
              <div className="grid md:grid-cols-3">
                <div className="aspect-square md:aspect-auto">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                    alt="Kepala Sekolah"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="md:col-span-2 p-8">
                  <Badge variant="secondary" className="mb-4">
                    Sambutan Kepala Sekolah
                  </Badge>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-4">
                    Dr. Haryanto Susilo, M.Pd
                  </h3>
                  <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                    <p>
                      Selamat datang di SMA Nusantara Bangsa. Kami percaya bahwa setiap 
                      siswa memiliki potensi unik yang perlu dikembangkan secara optimal.
                    </p>
                    <p>
                      Dengan dukungan tenaga pendidik profesional dan fasilitas modern, 
                      kami berkomitmen untuk memberikan pengalaman belajar terbaik yang 
                      tidak hanya fokus pada akademik, tetapi juga pembentukan karakter.
                    </p>
                    <p>
                      Mari bersama-sama mewujudkan generasi Indonesia yang unggul, 
                      berkarakter, dan siap menghadapi tantangan masa depan.
                    </p>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* School Data */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">
              Data Sekolah
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              SMA Nusantara Bangsa dalam Angka
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {schoolData.map((item, index) => (
              <div
                key={item.label}
                className="text-center p-6 rounded-xl bg-card border border-border"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <p className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
                  {item.value}
                </p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">
              Pimpinan
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Tim Kepemimpinan Sekolah
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map((teacher, index) => (
              <Card key={teacher.name} className="text-center border-border card-hover">
                <CardContent className="p-6">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-medium text-foreground mb-1">{teacher.name}</h3>
                  <p className="text-sm text-secondary font-medium">{teacher.role}</p>
                  {teacher.subject && (
                    <p className="text-xs text-muted-foreground mt-1">{teacher.subject}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
