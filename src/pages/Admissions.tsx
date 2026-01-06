import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, ArrowRight } from "lucide-react";
import { admissionSteps, admissionRequirements } from "@/data/schoolData";
import { useToast } from "@/hooks/use-toast";

const Admissions = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    phone: "",
    jenjang: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Formulir terkirim!",
      description: "Tim kami akan segera menghubungi Anda.",
    });
    setFormData({ nama: "", email: "", phone: "", jenjang: "" });
  };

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
              Pendaftaran
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Bergabung Bersama Kami
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Pendaftaran Peserta Didik Baru Tahun Ajaran 2024/2025 sudah dibuka. 
              Daftarkan putra-putri Anda sekarang!
            </p>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">
              Alur Pendaftaran
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Langkah Mudah Mendaftar
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

              <div className="space-y-8">
                {admissionSteps.map((step, index) => (
                  <div
                    key={step.step}
                    className={`relative flex items-center gap-8 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <Card className="inline-block border-border card-hover">
                        <CardContent className="p-6">
                          <h3 className="font-serif font-bold text-foreground mb-2">
                            {step.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {step.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Step number */}
                    <div className="hidden md:flex h-12 w-12 rounded-full bg-secondary text-secondary-foreground items-center justify-center font-serif font-bold text-lg z-10 flex-shrink-0">
                      {step.step}
                    </div>

                    {/* Mobile step number */}
                    <div className="md:hidden h-10 w-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-serif font-bold flex-shrink-0">
                      {step.step}
                    </div>

                    {/* Empty space for alignment */}
                    <div className="hidden md:block flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements & Form */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Requirements */}
            <div>
              <Badge variant="secondary" className="mb-4">
                Persyaratan
              </Badge>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                Dokumen yang Diperlukan
              </h2>

              <Card className="border-border">
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {admissionRequirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="h-4 w-4 text-accent" />
                        </div>
                        <span className="text-foreground">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="mt-6 border-border bg-secondary/10">
                <CardContent className="p-6">
                  <h3 className="font-serif font-bold text-foreground mb-2">
                    Jadwal Penting
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex justify-between">
                      <span>Pendaftaran Online</span>
                      <span className="font-medium text-foreground">1 Jan - 31 Mar 2024</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Tes Seleksi</span>
                      <span className="font-medium text-foreground">6 - 7 Apr 2024</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Pengumuman</span>
                      <span className="font-medium text-foreground">15 Apr 2024</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Daftar Ulang</span>
                      <span className="font-medium text-foreground">16 - 30 Apr 2024</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Registration Form */}
            <div>
              <Badge variant="secondary" className="mb-4">
                Formulir Minat
              </Badge>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                Daftar Sekarang
              </h2>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Isi Data Calon Siswa</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nama">Nama Lengkap</Label>
                      <Input
                        id="nama"
                        placeholder="Masukkan nama lengkap"
                        value={formData.nama}
                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Masukkan email aktif"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor HP</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="08xx-xxxx-xxxx"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="jenjang">Jenjang Pendidikan</Label>
                      <Select
                        value={formData.jenjang}
                        onValueChange={(value) => setFormData({ ...formData, jenjang: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih jenjang" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kelas-10">Kelas 10 (SMA)</SelectItem>
                          <SelectItem value="kelas-11">Pindahan Kelas 11</SelectItem>
                          <SelectItem value="kelas-12">Pindahan Kelas 12</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-start gap-3">
                      <Checkbox id="agree" required />
                      <Label htmlFor="agree" className="text-sm text-muted-foreground leading-relaxed">
                        Saya menyetujui bahwa data yang saya berikan akan digunakan untuk 
                        keperluan pendaftaran siswa baru.
                      </Label>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Kirim Formulir
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Admissions;
