import { 
  GraduationCap, 
  Users, 
  Trophy, 
  Music, 
  Palette, 
  Globe, 
  BookOpen, 
  Beaker, 
  Monitor, 
  Dumbbell,
  Library,
  Utensils,
  Building2,
  Wifi,
  Bus,
  ShieldCheck
} from "lucide-react";

export const schoolInfo = {
  name: "SMA Nusantara Bangsa",
  tagline: "Mendidik dengan Karakter & Prestasi",
  address: "Jl. Pendidikan No. 123, Kecamatan Menteng, Jakarta Pusat 10310",
  phone: "(021) 3456-7890",
  email: "info@smanusantara.sch.id",
  hours: "Senin - Jumat: 07:00 - 16:00",
  accreditation: "A",
  founded: 1985,
  students: 1250,
  teachers: 85,
  extracurriculars: 24,
  achievements: 156,
};

export const quickStats = [
  { label: "Akreditasi", value: "A", description: "Peringkat Unggul", icon: ShieldCheck },
  { label: "Siswa Aktif", value: "1.250+", description: "Dari berbagai daerah", icon: Users },
  { label: "Ekstrakurikuler", value: "24", description: "Pilihan kegiatan", icon: Music },
  { label: "Prestasi", value: "156+", description: "Tingkat nasional", icon: Trophy },
];

export const programs = [
  {
    id: 1,
    title: "Program IPA",
    description: "Kurikulum sains terpadu dengan laboratorium modern dan program olimpiade.",
    icon: Beaker,
    category: "akademik",
    features: ["Laboratorium lengkap", "Olimpiade Sains", "Research Project"],
  },
  {
    id: 2,
    title: "Program IPS",
    description: "Fokus pada ilmu sosial, ekonomi, dan kewirausahaan dengan praktik lapangan.",
    icon: Globe,
    category: "akademik",
    features: ["Studi lapangan", "Business Plan", "Model UN"],
  },
  {
    id: 3,
    title: "Program Bahasa",
    description: "Penguasaan bahasa asing dengan sertifikasi internasional.",
    icon: BookOpen,
    category: "akademik",
    features: ["TOEFL/IELTS Prep", "Bahasa Mandarin", "Exchange Program"],
  },
  {
    id: 4,
    title: "Digital Learning",
    description: "Integrasi teknologi dalam pembelajaran dengan fasilitas IT modern.",
    icon: Monitor,
    category: "akademik",
    features: ["E-Learning", "Coding Class", "Digital Literacy"],
  },
  {
    id: 5,
    title: "Seni & Musik",
    description: "Mengembangkan kreativitas melalui seni rupa, musik, dan teater.",
    icon: Palette,
    category: "ekstrakurikuler",
    features: ["Paduan Suara", "Band", "Seni Lukis"],
  },
  {
    id: 6,
    title: "Olahraga",
    description: "Program olahraga kompetitif dan rekreatif untuk kebugaran siswa.",
    icon: Dumbbell,
    category: "ekstrakurikuler",
    features: ["Basket", "Futsal", "Badminton"],
  },
  {
    id: 7,
    title: "Pramuka",
    description: "Membentuk karakter kepemimpinan dan kemandirian.",
    icon: Users,
    category: "ekstrakurikuler",
    features: ["Camping", "Leadership", "Community Service"],
  },
  {
    id: 8,
    title: "Karya Ilmiah",
    description: "Mengembangkan kemampuan riset dan penulisan ilmiah.",
    icon: GraduationCap,
    category: "ekstrakurikuler",
    features: ["Lomba KIR", "Jurnal Siswa", "Science Fair"],
  },
];

export const facilities = [
  { name: "Perpustakaan Digital", icon: Library, description: "10.000+ koleksi buku" },
  { name: "Laboratorium Sains", icon: Beaker, description: "Fisika, Kimia, Biologi" },
  { name: "Lab Komputer", icon: Monitor, description: "40 unit PC modern" },
  { name: "Kantin Sehat", icon: Utensils, description: "Menu bergizi" },
  { name: "Gedung Serbaguna", icon: Building2, description: "Kapasitas 500 orang" },
  { name: "WiFi Area", icon: Wifi, description: "Koneksi cepat" },
  { name: "Transportasi", icon: Bus, description: "Antar-jemput siswa" },
  { name: "Lapangan Olahraga", icon: Dumbbell, description: "Lapangan multifungsi" },
];

export const news = [
  {
    id: 1,
    title: "Siswa SMA Nusantara Raih Emas di Olimpiade Matematika Internasional",
    excerpt: "Muhammad Rizki berhasil meraih medali emas dalam kompetisi matematika tingkat Asia Pasifik.",
    date: "2024-01-15",
    category: "Prestasi",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80",
  },
  {
    id: 2,
    title: "Penerimaan Peserta Didik Baru Tahun Ajaran 2024/2025 Dibuka",
    excerpt: "Pendaftaran online sudah dapat dilakukan melalui website resmi sekolah.",
    date: "2024-01-10",
    category: "Pengumuman",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&q=80",
  },
  {
    id: 3,
    title: "Workshop Penulisan Kreatif Bersama Penulis Ternama",
    excerpt: "Sekolah mengundang penulis bestseller untuk berbagi ilmu dengan para siswa.",
    date: "2024-01-08",
    category: "Kegiatan",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80",
  },
  {
    id: 4,
    title: "Tim Basket Putra Juara Turnamen Antar SMA Se-Jakarta",
    excerpt: "Dengan skor 78-65, tim basket putra berhasil mengalahkan finalis dari SMA Negeri 8.",
    date: "2024-01-05",
    category: "Prestasi",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80",
  },
  {
    id: 5,
    title: "Kunjungan Industri ke Pabrik Teknologi Terkemuka",
    excerpt: "Siswa kelas XI berkesempatan mengunjungi fasilitas produksi perusahaan teknologi.",
    date: "2024-01-03",
    category: "Kegiatan",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80",
  },
  {
    id: 6,
    title: "Seminar Kesehatan Mental untuk Remaja",
    excerpt: "Psikolog profesional memberikan edukasi tentang pentingnya kesehatan mental.",
    date: "2023-12-28",
    category: "Kegiatan",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  },
  {
    id: 7,
    title: "Paduan Suara Tampil di Festival Seni Nasional",
    excerpt: "Penampilan memukau membawa pulang penghargaan Best Performance.",
    date: "2023-12-20",
    category: "Prestasi",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&q=80",
  },
  {
    id: 8,
    title: "Penandatanganan MoU dengan Universitas Ternama",
    excerpt: "Kerja sama untuk program beasiswa dan jalur prestasi ke perguruan tinggi.",
    date: "2023-12-15",
    category: "Pengumuman",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Dr. Siti Rahayu",
    role: "Orang Tua Siswa",
    content: "Anak saya berkembang pesat di sini. Guru-gurunya sangat perhatian dan metode pembelajarannya sangat efektif. Sangat merekomendasikan!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: 2,
    name: "Budi Santoso, M.Sc",
    role: "Alumni 2018",
    content: "Fondasi yang saya dapat di SMA Nusantara sangat membantu saya meraih beasiswa S2 di luar negeri. Terima kasih guru-guru terbaik!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: 3,
    name: "Ibu Kartini Wijaya",
    role: "Orang Tua Siswa",
    content: "Lingkungan yang kondusif dan program ekstrakurikuler yang beragam membuat anak-anak bisa mengeksplorasi minat mereka.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

export const admissionSteps = [
  {
    step: 1,
    title: "Pendaftaran Online",
    description: "Isi formulir pendaftaran melalui website resmi sekolah",
  },
  {
    step: 2,
    title: "Upload Dokumen",
    description: "Unggah dokumen persyaratan yang diminta",
  },
  {
    step: 3,
    title: "Tes Seleksi",
    description: "Ikuti tes akademik dan psikotes sesuai jadwal",
  },
  {
    step: 4,
    title: "Pengumuman",
    description: "Hasil seleksi diumumkan melalui website dan email",
  },
  {
    step: 5,
    title: "Daftar Ulang",
    description: "Lakukan pendaftaran ulang dan pembayaran",
  },
];

export const admissionRequirements = [
  "Fotokopi Ijazah SMP/MTs (legalisir)",
  "Fotokopi SKHUN (legalisir)",
  "Fotokopi Rapor kelas 7, 8, 9",
  "Pas foto 3x4 (4 lembar)",
  "Fotokopi Kartu Keluarga",
  "Fotokopi Akta Kelahiran",
  "Surat Keterangan Sehat dari Dokter",
  "Surat Keterangan Berkelakuan Baik",
];

export const teachers = [
  { name: "Dr. Haryanto Susilo, M.Pd", role: "Kepala Sekolah", subject: "" },
  { name: "Dra. Maria Angelina", role: "Wakil Kepala Sekolah", subject: "Bidang Kurikulum" },
  { name: "Ahmad Fauzi, S.Pd, M.Si", role: "Guru Senior", subject: "Matematika" },
  { name: "Dewi Lestari, S.Pd", role: "Guru Senior", subject: "Bahasa Indonesia" },
];

export const schedule = [
  { time: "07:00 - 07:15", activity: "Apel Pagi" },
  { time: "07:15 - 08:45", activity: "Pelajaran 1-2" },
  { time: "08:45 - 09:00", activity: "Istirahat 1" },
  { time: "09:00 - 10:30", activity: "Pelajaran 3-4" },
  { time: "10:30 - 11:00", activity: "Istirahat 2" },
  { time: "11:00 - 12:30", activity: "Pelajaran 5-6" },
  { time: "12:30 - 13:15", activity: "Istirahat Sholat" },
  { time: "13:15 - 14:45", activity: "Pelajaran 7-8" },
  { time: "15:00 - 16:30", activity: "Ekstrakurikuler" },
];
