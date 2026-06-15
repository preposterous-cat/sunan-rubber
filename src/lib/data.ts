// ========================================
// Placeholder data — mirrors Sanity CMS schema
// ========================================

// --- TIMELINE ---

export interface TimelineEvent {
  year: number
  title: string
  description: string
  image: string
}

export const companyTimeline: TimelineEvent[] = [
  {
    year: 1949,
    title: "Pendirian oleh Investor Singapura",
    description:
      "PT Sunan Rubber didirikan oleh investor asal Singapura, menandai awal perjalanan sebagai pelopor industri pengolahan karet di Indonesia. Pabrik pertama dibangun di Palembang dengan kapasitas awal 5.000 ton per tahun.",
    image: "https://placehold.co/800x500/1B3A2D/C4A35A?text=1949+Pendirian&font=inter",
  },
  {
    year: 1968,
    title: "Kembali ke Tangan Indonesia",
    description:
      "Melalui proses nasionalisasi, kepemilikan perusahaan kembali sepenuhnya ke pihak Indonesia. Langkah ini memperkuat semangat kemandirian dan membuka era baru pertumbuhan bagi industri karet nasional.",
    image: "https://placehold.co/800x500/2D5A3E/C4A35A?text=1968+Nasionalisasi&font=inter",
  },
  {
    year: 1973,
    title: "Fokus Crumb Rubber (SIR 20)",
    description:
      "Perusahaan resmi mengkhususkan diri pada produksi Crumb Rubber standar SIR 20. Keputusan strategis ini menjadikan PT Sunan Rubber sebagai salah satu pemain utama di pasar karet global dengan standar kualitas internasional.",
    image: "https://placehold.co/800x500/3D3D3D/C4A35A?text=1973+Crumb+Rubber+SIR20&font=inter",
  },
  {
    year: 1990,
    title: "Ekspansi Kapasitas Produksi",
    description:
      "Investasi besar-besaran dilakukan untuk meningkatkan kapasitas produksi hingga 20.000 ton per tahun. Pengembangan infrastruktur pabrik dan teknologi pengolahan menjadi fokus utama.",
    image: "https://placehold.co/800x500/1B3A2D/C4A35A?text=1990+Ekspansi&font=inter",
  },
  {
    year: 2005,
    title: "Sertifikasi & Standar Internasional",
    description:
      "PT Sunan Rubber meraih berbagai sertifikasi mutu internasional termasuk ISO 9001 dan standar SIR untuk memperkuat posisi di pasar global dan menjamin konsistensi kualitas produk.",
    image: "https://placehold.co/800x500/2D5A3E/C4A35A?text=2005+Sertifikasi+ISO&font=inter",
  },
  {
    year: 2020,
    title: "Pencapaian 35.000 Ton/Tahun",
    description:
      "Dengan kapasitas produksi mencapai 35.000 ton per tahun dan didukung 403 tenaga kerja ahli dalam 3 shift operasional, PT Sunan Rubber terus berkomitmen menjadi yang terdepan di industri crumb rubber nasional.",
    image: "https://placehold.co/800x500/3D3D3D/C4A35A?text=2020+Kapasitas+35.000+Ton&font=inter",
  },
]

// --- STATS ---

export interface StatItem {
  value: string
  unit: string
  label: string
  description: string
}

export const companyStats: StatItem[] = [
  {
    value: "35.000",
    unit: "Ton/Tahun",
    label: "Kapasitas Produksi",
    description: "Volume produksi crumb rubber tahunan yang menjadikan kami pemain utama di industri ini.",
  },
  {
    value: "403",
    unit: "Pekerja",
    label: "Tenaga Ahli",
    description: "Tenaga kerja terampil dan profesional yang berdedikasi menjaga kualitas terbaik.",
  },
  {
    value: "3",
    unit: "Shift",
    label: "Operasional 24 Jam",
    description: "Produksi berjalan non-stop setiap hari untuk memenuhi permintaan pasar global.",
  },
]

// --- PRODUCTS ---

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  image: string
  specs: string[]
}

export const products: Product[] = [
  {
    id: "sir-20",
    slug: "sir-20",
    name: "SIR 20",
    description: "Standard Indonesian Rubber 20 — crumb rubber premium dengan spesifikasi teknis kelas dunia, produk unggulan utama kami.",
    image: "https://picsum.photos/seed/sir20-rubber/600/400",
    specs: ["Kadar Kotoran: ≤ 0.20%", "Kadar Abu: ≤ 1.00%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 40"],
  },
  {
    id: "sir-3l",
    slug: "sir-3l",
    name: "SIR 3L",
    description: "Lateks beku berkualitas tinggi dengan tingkat kebersihan superior untuk aplikasi industri presisi.",
    image: "https://picsum.photos/seed/sir3l-rubber/600/400",
    specs: ["Kadar Kotoran: ≤ 0.03%", "Kadar Abu: ≤ 0.50%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 60"],
  },
  {
    id: "sir-5",
    slug: "sir-5",
    name: "SIR 5",
    description: "Crumb rubber premium dengan spesifikasi ketat untuk kebutuhan manufaktur ban dan produk karet teknik.",
    image: "https://picsum.photos/seed/sir5-rubber/600/400",
    specs: ["Kadar Kotoran: ≤ 0.05%", "Kadar Abu: ≤ 0.60%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 50"],
  },
  {
    id: "sir-10",
    slug: "sir-10",
    name: "SIR 10",
    description: "Crumb rubber serbaguna yang banyak digunakan dalam industri karet umum dan kompon.",
    image: "https://picsum.photos/seed/sir10-rubber/600/400",
    specs: ["Kadar Kotoran: ≤ 0.10%", "Kadar Abu: ≤ 0.75%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 45"],
  },
  {
    id: "sir-50",
    slug: "sir-50",
    name: "SIR 50",
    description: "Solusi ekonomis untuk aplikasi industri yang tidak memerlukan spesifikasi teknis tinggi.",
    image: "https://picsum.photos/seed/sir50-rubber/600/400",
    specs: ["Kadar Kotoran: ≤ 0.50%", "Kadar Abu: ≤ 1.50%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 30"],
  },
]

// --- ADVANTAGES ---

export interface Advantage {
  title: string
  description: string
}

export const advantages: Advantage[] = [
  {
    title: "Warisan Kualitas",
    description: "Lebih dari 7 dekade pengalaman dalam industri crumb rubber dengan standar kualitas yang teruji dan diakui global.",
  },
  {
    title: "Kapasitas Produksi Masif",
    description: "35.000 ton per tahun dengan 3 shift operasional memastikan pasokan konsisten dan tepat waktu.",
  },
  {
    title: "Tenaga Ahli Berpengalaman",
    description: "403 tenaga kerja profesional dengan keahlian teknis mendalam di setiap lini produksi.",
  },
  {
    title: "Standar Internasional",
    description: "Produk bersertifikasi SIR dengan kontrol mutu ketat di setiap tahap pengolahan.",
  },
  {
    title: "Integrasi Vertikal",
    description: "Pengelolaan penuh dari bahan baku hingga produk jadi menjamin konsistensi dan traceability.",
  },
  {
    title: "Jaringan Global",
    description: "Ekspor ke berbagai negara dengan logistik terintegrasi dan layanan pelanggan responsif.",
  },
]

// --- NEWS ---

export interface NewsItem {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  image: string
  category: string
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

const rawNews: Omit<NewsItem, "slug">[] = [
  {
    title: "PT Sunan Rubber Raih Sertifikasi ISO 9001:2024",
    date: "15 Maret 2026",
    excerpt: "Pencapaian terbaru dalam sistem manajemen mutu yang menegaskan komitmen kami terhadap standar kualitas global.",
    content:
      "PT Sunan Rubber dengan bangga mengumumkan pencapaian sertifikasi ISO 9001:2024 untuk sistem manajemen mutu. Sertifikasi ini merupakan bukti komitmen perusahaan dalam menjaga dan meningkatkan standar kualitas di setiap lini produksi.\n\nProses sertifikasi melibatkan audit ketat oleh lembaga sertifikasi internasional yang mencakup seluruh aspek operasional, mulai dari penerimaan bahan baku, proses produksi, pengujian mutu, hingga pengiriman produk akhir.\n\n\"Sertifikasi ini bukan sekadar pengakuan, melainkan motivasi untuk terus meningkatkan kualitas di semua aspek bisnis kami,\" ujar Direktur Utama PT Sunan Rubber.\n\nDengan sertifikasi ini, PT Sunan Rubber semakin memperkuat posisinya sebagai produsen crumb rubber terpercaya di pasar global yang siap bersaing dengan standar internasional.",
    image: "https://picsum.photos/seed/news-iso/1200/600",
    category: "Penghargaan",
  },
  {
    title: "Ekspor Perdana ke Pasar Eropa Tahun 2026",
    date: "2 Februari 2026",
    excerpt: "Langkah strategis memperluas jangkauan pasar ke benua Eropa dengan kontrak ekspor senilai Rp 150 miliar.",
    content:
      "PT Sunan Rubber mencatat sejarah baru dengan melakukan ekspor perdana ke pasar Eropa pada awal tahun 2026. Kontrak senilai Rp 150 miliar ini menandai babak baru dalam ekspansi global perusahaan.\n\nPengiriman perdana mencakup 5.000 ton crumb rubber SIR 20 yang akan digunakan sebagai bahan baku industri ban dan produk karet di beberapa negara Eropa.\n\n\"Pasar Eropa memiliki standar kualitas yang sangat ketat. Keberhasilan ini membuktikan bahwa produk kami mampu bersaing di level tertinggi,\" ungkap Direktur Ekspor PT Sunan Rubber.\n\nKeberhasilan ini tidak terlepas dari peningkatan kapasitas produksi dan investasi teknologi pengolahan yang memastikan konsistensi kualitas sesuai standar Uni Eropa. Perusahaan menargetkan peningkatan volume ekspor ke Eropa sebesar 25% pada tahun depan.",
    image: "https://picsum.photos/seed/news-export/1200/600",
    category: "Ekspor",
  },
  {
    title: "Program Pelatihan Keselamatan Kerja 2026",
    date: "10 Januari 2026",
    excerpt: "Meningkatkan budaya keselamatan kerja melalui program pelatihan komprehensif bagi seluruh karyawan.",
    content:
      "Memasuki tahun 2026, PT Sunan Rubber meluncurkan program pelatihan keselamatan kerja yang lebih komprehensif bagi seluruh karyawan. Program ini merupakan bagian dari komitmen perusahaan untuk menciptakan lingkungan kerja yang aman dan sehat.\n\nPelatihan mencakup berbagai aspek keselamatan, termasuk penanganan bahan kimia, prosedur darurat kebakaran, penggunaan alat pelindung diri (APD), dan tanggap darurat medis.\n\n\"Keselamatan karyawan adalah prioritas utama kami. Program ini dirancang untuk memastikan setiap karyawan memiliki pengetahuan dan keterampilan yang diperlukan untuk bekerja dengan aman,\" kata Kepala Divisi K3 Perusahaan.\n\nProgram pelatihan ini akan dilaksanakan secara bertahap sepanjang tahun 2026 dengan target partisipasi 100% seluruh karyawan, termasuk staf administrasi dan manajemen.",
    image: "https://picsum.photos/seed/news-safety/1200/600",
    category: "CSR",
  },
  {
    title: "Kolaborasi Riset dengan Institut Teknologi Bandung",
    date: "5 Desember 2025",
    excerpt: "Kerja sama penelitian pengembangan karet alam berkualitas tinggi untuk aplikasi industri masa depan.",
    content:
      "PT Sunan Rubber menjalin kemitraan strategis dengan Institut Teknologi Bandung (ITB) dalam program riset pengembangan karet alam berkualitas tinggi. Kolaborasi ini bertujuan untuk mengembangkan inovasi dalam pengolahan crumb rubber yang lebih efisien dan ramah lingkungan.\n\nRiset akan difokuskan pada pengembangan teknologi pengolahan yang dapat meningkatkan kualitas SIR 20 serta mengeksplorasi aplikasi baru untuk crumb rubber di industri masa depan.\n\n\"Kami percaya bahwa inovasi adalah kunci untuk mempertahankan daya saing. Melalui kolaborasi dengan akademisi, kami berharap dapat menghadirkan terobosan baru dalam industri karet nasional,\" ujar Direktur Teknis PT Sunan Rubber.\n\nProgram riset ini dijadwalkan berlangsung selama dua tahun dan melibatkan tim peneliti dari Fakultas Teknik Kimia ITB bersama tim R&D internal perusahaan.",
    image: "https://picsum.photos/seed/news-research/1200/600",
    category: "Kolaborasi",
  },
  {
    title: "PT Sunan Rubber Targetkan Produksi 40.000 Ton di 2027",
    date: "20 November 2025",
    excerpt: "Rencana ekspansi kapasitas produksi sebesar 15% dalam dua tahun ke depan melalui investasi teknologi baru.",
    content:
      "PT Sunan Rubber mengumumkan rencana ambisius untuk meningkatkan kapasitas produksi dari 35.000 ton menjadi 40.000 ton per tahun pada tahun 2027. Ekspansi ini akan didukung oleh investasi teknologi pengolahan terbaru.\n\nInvestasi mencakup pengadaan mesin pengolahan berteknologi tinggi, perluasan area pabrik, dan optimalisasi sistem produksi untuk meningkatkan efisiensi tanpa mengorbankan kualitas.\n\n\"Permintaan pasar global terus meningkat. Dengan kapasitas tambahan ini, kami siap memenuhi pertumbuhan permintaan dan memperkuat posisi kami di pasar internasional,\" jelas Direktur Operasional PT Sunan Rubber.\n\nRencana ekspansi ini juga akan menciptakan lapangan kerja baru bagi sekitar 50 tenaga kerja tambahan, memberikan kontribusi positif bagi perekonomian daerah.",
    image: "https://picsum.photos/seed/news-expansion/1200/600",
    category: "Bisnis",
  },
  {
    title: "Penghargaan Perusahaan dengan Kinerja Ekspor Terbaik",
    date: "8 Oktober 2025",
    excerpt: "Apresiasi dari Pemerintah Provinsi Sumatera Selatan atas kontribusi ekspor dan pertumbuhan ekonomi daerah.",
    content:
      "PT Sunan Rubber menerima penghargaan sebagai Perusahaan dengan Kinerja Ekspor Terbaik dari Pemerintah Provinsi Sumatera Selatan. Penghargaan ini diberikan atas kontribusi signifikan perusahaan terhadap pertumbuhan ekspor dan perekonomian daerah.\n\nPenghargaan diserahkan langsung oleh Gubernur Sumatera Selatan dalam acara Summit Ekspor Daerah 2025 yang digelar di Palembang.\n\n\"Kami sangat bersyukur dan bangga atas penghargaan ini. Ini adalah hasil kerja keras seluruh tim PT Sunan Rubber dan menjadi motivasi untuk terus berkontribusi bagi perekonomian nasional,\" ucap Direktur Utama dalam sambutannya.\n\nSepanjang tahun 2025, PT Sunan Rubber mencatat pertumbuhan ekspor sebesar 18% dibandingkan tahun sebelumnya, dengan negara tujuan meliputi Asia Tenggara, Asia Selatan, dan kini mulai merambah Eropa.",
    image: "https://picsum.photos/seed/news-award/1200/600",
    category: "Penghargaan",
  },
  {
    title: "Seminar Industri Karet Nasional 2025",
    date: "15 September 2025",
    excerpt: "PT Sunan Rubber menjadi tuan rumah seminar industri karet yang dihadiri oleh pemangku kepentingan dari seluruh Indonesia.",
    content:
      "PT Sunan Rubber berperan sebagai tuan rumah Seminar Industri Karet Nasional 2025 yang diselenggarakan di Palembang. Acara ini dihadiri oleh lebih dari 200 peserta yang terdiri dari pelaku industri karet, akademisi, dan perwakilan pemerintah.\n\nSeminar mengangkat tema \"Inovasi dan Keberlanjutan Industri Karet Menuju Pasar Global\" dan menghadirkan pembicara dari berbagai latar belakang, termasuk pakar industri karet internasional.\n\n\"Sebagai salah satu pemain utama industri karet nasional, kami merasa terpanggil untuk berkontribusi dalam pengembangan ekosistem karet yang lebih baik di Indonesia,\" ungkap Ketua Panitia Seminar.\n\nAcara ini menjadi ajang diskusi dan pertukaran ide yang konstruktif untuk memajukan industri karet nasional di tengah persaingan global yang semakin ketat.",
    image: "https://picsum.photos/seed/news-seminar/1200/600",
    category: "Event",
  },
  {
    title: "Program Kemitraan dengan Petani Karet Lokal",
    date: "20 Agustus 2025",
    excerpt: "Inisiatif pemberdayaan petani karet lokal melalui program kemitraan berkelanjutan dan transfer teknologi.",
    content:
      "PT Sunan Rubber meluncurkan program kemitraan dengan petani karet lokal di Sumatera Selatan. Program ini bertujuan untuk meningkatkan kualitas bahan baku karet sekaligus meningkatkan kesejahteraan petani.\n\nMelalui program ini, perusahaan menyediakan pelatihan teknik budidaya karet yang baik, bantuan bibit unggul, serta pendampingan teknis secara berkala.\n\n\"Kualitas produk akhir sangat bergantung pada kualitas bahan baku. Dengan memberdayakan petani, kami menciptakan rantai pasok yang kuat dan berkelanjutan,\" jelas Kepala Divisi Pengadaan Bahan Baku.\n\nProgram kemitraan ini telah menjangkau lebih dari 500 petani di beberapa kabupaten di Sumatera Selatan dan direncanakan akan diperluas ke provinsi lain pada tahun mendatang.",
    image: "https://picsum.photos/seed/news-farmers/1200/600",
    category: "CSR",
  },
  {
    title: "Perayaan 76 Tahun PT Sunan Rubber",
    date: "17 Juni 2025",
    excerpt: "Peringatan hari jadi ke-76 perusahaan yang dirayakan bersama seluruh karyawan dan mitra bisnis.",
    content:
      "PT Sunan Rubber merayakan hari jadinya yang ke-76 tahun dengan serangkaian acara yang melibatkan seluruh karyawan dan mitra bisnis. Perayaan berlangsung meriah di kompleks pabrik Palembang pada 17 Juni 2025.\n\nAcara dimulai dengan upacara perusahaan yang diikuti oleh seluruh karyawan, dilanjutkan dengan pemotongan tumpeng, pentas seni, dan berbagai lomba antar departemen.\n\n\"76 tahun adalah perjalanan panjang yang penuh dengan tantangan dan pencapaian. Kami berterima kasih kepada seluruh karyawan, mitra bisnis, dan masyarakat yang telah mendukung pertumbuhan perusahaan,\" ucap Direktur Utama dalam sambutannya.\n\nPerayaan ini juga menjadi momen refleksi dan penguatan komitmen untuk terus berkontribusi bagi industri karet nasional di masa mendatang.",
    image: "https://picsum.photos/seed/news-anniversary/1200/600",
    category: "Event",
  },
]

export const newsItems: NewsItem[] = rawNews.map((item) => ({
  ...item,
  slug: slugify(item.title),
}))

// --- JOBS ---

export interface Job {
  id: string
  title: string
  location: string
  type: string
  description: string
  requirements: string[]
}

export const jobListings: Job[] = [
  {
    id: "prod-eng-01",
    title: "Production Engineer",
    location: "Palembang",
    type: "Full-time",
    description: "Bertanggung jawab atas optimalisasi proses produksi crumb rubber, pengawasan mutu, dan efisiensi operasional pabrik.",
    requirements: [
      "S1 Teknik Kimia / Teknik Mesin / Teknik Industri",
      "Min. 3 tahun pengalaman di industri manufaktur",
      "Memahami sistem manajemen mutu ISO 9001",
      "Bersedia ditempatkan di Palembang",
    ],
  },
  {
    id: "qc-02",
    title: "Quality Control Supervisor",
    location: "Palembang",
    type: "Full-time",
    description: "Mengawasi seluruh proses quality control dari bahan baku hingga produk akhir sesuai standar SIR internasional.",
    requirements: [
      "S1 Kimia / Teknik Kimia",
      "Pengalaman 2+ tahun di QC manufaktur",
      "Memahami standar SIR dan ISO",
      "Teliti dan berorientasi pada detail",
    ],
  },
  {
    id: "log-03",
    title: "Logistics & Supply Chain Manager",
    location: "Jakarta",
    type: "Full-time",
    description: "Mengelola rantai pasok dan distribusi ekspor ke berbagai negara tujuan dengan efisiensi tinggi.",
    requirements: [
      "S1 Manajemen Logistik / Teknik Industri",
      "Min. 5 tahun pengalaman di logistik ekspor",
      "Mahir berbahasa Inggris aktif",
      "Pengalaman di industri karet/agrikultur lebih disukai",
    ],
  },
  {
    id: "finance-04",
    title: "Finance & Accounting Staff",
    location: "Jakarta",
    type: "Full-time",
    description: "Mendukung operasional keuangan perusahaan termasuk pembukuan, pelaporan pajak, dan audit internal.",
    requirements: [
      "S1 Akuntansi / Manajemen Keuangan",
      "Pengalaman 1-2 tahun (fresh graduate dipersilakan)",
      "Menguasai software akuntansi",
      "Memahami perpajakan PPh dan PPN",
    ],
  },
  {
    id: "hr-05",
    title: "HR Development Specialist",
    location: "Jakarta",
    type: "Full-time",
    description: "Merancang dan mengimplementasikan program pengembangan sumber daya manusia untuk meningkatkan kompetensi karyawan.",
    requirements: [
      "S1 Psikologi / Manajemen SDM",
      "Pengalaman 2+ tahun di HR Development",
      "Memiliki sertifikasi pelatihan SDM",
      "Kemampuan komunikasi dan presentasi yang baik",
    ],
  },
]

// --- COMPANY INFO ---

export const companyInfo = {
  name: "PT Sunan Rubber",
  tagline: "Quality is Our Way of Life",
  description:
    "Didirikan pada tahun 1949, PT Sunan Rubber telah menjadi salah satu produsen crumb rubber (SIR 20) terkemuka di Indonesia. Dengan kapasitas produksi 35.000 ton per tahun dan didukung oleh 403 tenaga kerja ahli, kami berkomitmen untuk menghasilkan produk karet berkualitas tinggi yang memenuhi standar internasional.",
  aboutShort:
    "Sebagai perusahaan manufaktur karet remah dengan sejarah panjang sejak 1949, PT Sunan Rubber telah membangun reputasi global melalui dedikasi tanpa kompromi terhadap kualitas. Filosofi kami, 'Quality is Our Way of Life', tercermin dalam setiap aspek operasional — dari pemilihan bahan baku hingga pengiriman produk jadi ke pelanggan di berbagai penjuru dunia.",
  vision:
    "Menjadi produsen crumb rubber terdepan di Asia Tenggara yang dikenal akan kualitas, inovasi, dan keberlanjutan.",
  mission: [
    "Menghasilkan produk crumb rubber dengan standar kualitas internasional secara konsisten",
    "Mengembangkan kompetensi karyawan melalui pelatihan dan pengembangan berkelanjutan",
    "Menjalin kemitraan strategis dengan pelanggan global dan petani karet lokal",
    "Menerapkan praktik industri yang ramah lingkungan dan berkelanjutan",
  ],
  phone: "+62 711 356442",
  email: "sunan@mdp.net.id",
  headOffice: {
    title: "Kantor Pusat",
    address: "Jl. Depaten Baru No.25-27",
    city: "Jakarta",
    country: "Indonesia",
  },
  factory: {
    title: "Lokasi Pabrik",
    address: "Jl. Abiskusno Cokrosuyoso",
    city: "Palembang",
    province: "Sumatera Selatan",
    country: "Indonesia",
  },
}

// --- CERTIFICATIONS ---

export interface Certification {
  title: string
  issuer: string
  description: string
  logo: string
  year: number
  category: string
}

export const certifications: Certification[] = [
  {
    title: "ISO 9001:2024",
    issuer: "Sertifikasi Sistem Manajemen Mutu",
    description:
      "Sertifikasi sistem manajemen mutu internasional yang menegaskan komitmen PT Sunan Rubber terhadap standar kualitas global di seluruh lini produksi.",
    logo: "https://placehold.co/600x420/1B3A2D/F5E6C8?text=ISO+9001:2024&font=inter",
    year: 2024,
    category: "Sertifikasi Mutu",
  },
  {
    title: "Standar SIR",
    issuer: "Standard Indonesian Rubber",
    description:
      "Produk crumb rubber PT Sunan Rubber telah tersertifikasi SIR (Standard Indonesian Rubber) — jaminan mutu yang diakui di pasar internasional.",
    logo: "https://placehold.co/600x420/2D5A3E/F5E6C8?text=Standar+SIR&font=inter",
    year: 1973,
    category: "Sertifikasi Mutu",
  },
  {
    title: "Kinerja Ekspor Terbaik",
    issuer: "Pemerintah Provinsi Sumatera Selatan",
    description:
      "Penghargaan atas kontribusi signifikan terhadap pertumbuhan ekspor dan perekonomian daerah melalui kinerja ekspor yang konsisten.",
    logo: "https://placehold.co/600x420/3D3D3D/F5E6C8?text=Kinerja+Ekspor+Terbaik&font=inter",
    year: 2025,
    category: "Penghargaan",
  },
]

// --- GALLERY ---

export interface GalleryItem {
  title: string
  image: string
  category: string
}

export const galleryItems: GalleryItem[] = [
  { title: "Pabrik PT Sunan Rubber — Tampak Depan", image: "https://picsum.photos/seed/gallery-factory-front/800/600", category: "Pabrik" },
  { title: "Area Produksi Crumb Rubber", image: "https://picsum.photos/seed/gallery-production/800/600", category: "Produksi" },
  { title: "Mesin Pengolahan Karet Modern", image: "https://picsum.photos/seed/gallery-machinery/800/600", category: "Produksi" },
  { title: "Tim Manajemen & Karyawan", image: "https://picsum.photos/seed/gallery-team/800/600", category: "Tim" },
  { title: "Kegiatan Pelatihan Keselamatan Kerja", image: "https://picsum.photos/seed/gallery-training/800/600", category: "CSR" },
  { title: "Seminar Industri Karet Nasional 2025", image: "https://picsum.photos/seed/gallery-seminar/800/600", category: "Acara" },
  { title: "Gudang Penyimpanan Produk Jadi", image: "https://picsum.photos/seed/gallery-warehouse/800/600", category: "Pabrik" },
  { title: "Pengujian Mutu Laboratorium", image: "https://picsum.photos/seed/gallery-lab/800/600", category: "Produksi" },
  { title: "Program Kemitraan Petani Karet", image: "https://picsum.photos/seed/gallery-farmers/800/600", category: "CSR" },
]
