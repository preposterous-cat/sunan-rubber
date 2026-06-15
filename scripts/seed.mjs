/**
 * Seed script — populate Sanity dataset with content from data.ts
 *
 * Usage:
 *   1. Generate a Sanity API token at https://manage.sanity.io (project dseeg3uy)
 *   2. Add to .env.local:  SANITY_TOKEN="skYOURTOKEN"
 *   3. Run: node scripts/seed.mjs
 */

import { createClient } from "@sanity/client"
import { readFileSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))

// Load .env.local manually
const envPath = resolve(__dirname, "..", ".env.local")
try {
  const envContent = readFileSync(envPath, "utf-8")
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim()
    if (trimmed && !trimmed.startsWith("#")) {
      const eqIdx = trimmed.indexOf("=")
      if (eqIdx > 0) {
        process.env[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim()
      }
    }
  }
} catch {}

const client = createClient({
  projectId: "dseeg3uy",
  dataset: "production",
  token: process.env.SANITY_TOKEN,
  useCdn: false,
})

async function uploadImage(url, filename) {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const buffer = Buffer.from(await res.arrayBuffer())
    const asset = await client.assets.upload("image", buffer, { filename })
    return asset._id
  } catch {
    return null
  }
}

async function seed() {
  if (!process.env.SANITY_TOKEN) {
    console.error("Missing SANITY_TOKEN in .env.local")
    process.exit(1)
  }

  console.log("Deleting existing documents...")
  const existing = await client.fetch('*[_type in ["companyInfo","timelineEvent","product","newsArticle","jobListing","advantage","certification","gallery"]]._id')
  if (existing.length) {
    await client.delete({ query: '*[_type in ["companyInfo","timelineEvent","product","newsArticle","jobListing","advantage","certification","gallery"]]' })
    console.log(`Deleted ${existing.length} documents`)
  }

  // ── Company Info ──────────────────────────────────
  console.log("Creating Company Info...")
  const companyDoc = await client.create({
    _type: "companyInfo",
    name: "PT Sunan Rubber",
    tagline: "Quality is Our Way of Life",
    description: "Didirikan pada tahun 1949, PT Sunan Rubber telah menjadi salah satu produsen crumb rubber (SIR 20) terkemuka di Indonesia. Dengan kapasitas produksi 35.000 ton per tahun dan didukung oleh 403 tenaga kerja ahli, kami berkomitmen untuk menghasilkan produk karet berkualitas tinggi yang memenuhi standar internasional.",
    aboutShort: "Sebagai perusahaan manufaktur karet remah dengan sejarah panjang sejak 1949, PT Sunan Rubber telah membangun reputasi global melalui dedikasi tanpa kompromi terhadap kualitas. Filosofi kami, 'Quality is Our Way of Life', tercermin dalam setiap aspek operasional — dari pemilihan bahan baku hingga pengiriman produk jadi ke pelanggan di berbagai penjuru dunia.",
    vision: "Menjadi produsen crumb rubber terdepan di Asia Tenggara yang dikenal akan kualitas, inovasi, dan keberlanjutan.",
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
    stats: [
      { value: "35.000", unit: "Ton/Tahun", label: "Kapasitas Produksi", description: "Volume produksi crumb rubber tahunan yang menjadikan kami pemain utama di industri ini." },
      { value: "403", unit: "Pekerja", label: "Tenaga Ahli", description: "Tenaga kerja terampil dan profesional yang berdedikasi menjaga kualitas terbaik." },
      { value: "3", unit: "Shift", label: "Operasional 24 Jam", description: "Produksi berjalan non-stop setiap hari untuk memenuhi permintaan pasar global." },
    ],
  })
  console.log("  ✓ Company Info:", companyDoc._id)

  // ── Timeline Events ──────────────────────────────
  console.log("Creating Timeline Events...")
  const timelineData = [
    { year: 1949, title: "Pendirian oleh Investor Singapura", description: "PT Sunan Rubber didirikan oleh investor asal Singapura, menandai awal perjalanan sebagai pelopor industri pengolahan karet di Indonesia. Pabrik pertama dibangun di Palembang dengan kapasitas awal 5.000 ton per tahun.", order: 1, image: "https://placehold.co/800x500/1B3A2D/C4A35A?text=1949+Pendirian&font=inter" },
    { year: 1968, title: "Kembali ke Tangan Indonesia", description: "Melalui proses nasionalisasi, kepemilikan perusahaan kembali sepenuhnya ke pihak Indonesia. Langkah ini memperkuat semangat kemandirian dan membuka era baru pertumbuhan bagi industri karet nasional.", order: 2, image: "https://placehold.co/800x500/2D5A3E/C4A35A?text=1968+Nasionalisasi&font=inter" },
    { year: 1973, title: "Fokus Crumb Rubber (SIR 20)", description: "Perusahaan resmi mengkhususkan diri pada produksi Crumb Rubber standar SIR 20. Keputusan strategis ini menjadikan PT Sunan Rubber sebagai salah satu pemain utama di pasar karet global dengan standar kualitas internasional.", order: 3, image: "https://placehold.co/800x500/3D3D3D/C4A35A?text=1973+Crumb+Rubber+SIR20&font=inter" },
    { year: 1990, title: "Ekspansi Kapasitas Produksi", description: "Investasi besar-besaran dilakukan untuk meningkatkan kapasitas produksi hingga 20.000 ton per tahun. Pengembangan infrastruktur pabrik dan teknologi pengolahan menjadi fokus utama.", order: 4, image: "https://placehold.co/800x500/1B3A2D/C4A35A?text=1990+Ekspansi&font=inter" },
    { year: 2005, title: "Sertifikasi & Standar Internasional", description: "PT Sunan Rubber meraih berbagai sertifikasi mutu internasional termasuk ISO 9001 dan standar SIR untuk memperkuat posisi di pasar global dan menjamin konsistensi kualitas produk.", order: 5, image: "https://placehold.co/800x500/2D5A3E/C4A35A?text=2005+Sertifikasi+ISO&font=inter" },
    { year: 2020, title: "Pencapaian 35.000 Ton/Tahun", description: "Dengan kapasitas produksi mencapai 35.000 ton per tahun dan didukung 403 tenaga kerja ahli dalam 3 shift operasional, PT Sunan Rubber terus berkomitmen menjadi yang terdepan di industri crumb rubber nasional.", order: 6, image: "https://placehold.co/800x500/3D3D3D/C4A35A?text=2020+Kapasitas+35.000+Ton&font=inter" },
  ]
  for (const event of timelineData) {
    const assetId = await uploadImage(event.image, `timeline-${event.year}.jpg`)
    const doc = await client.create({
      _type: "timelineEvent",
      year: event.year,
      title: event.title,
      description: event.description,
      order: event.order,
      image: assetId ? { _type: "image", asset: { _type: "reference", _ref: assetId } } : undefined,
    })
    console.log(`  ✓ ${event.year} — ${doc._id}`)
  }

  // ── Products ─────────────────────────────────────
  console.log("Creating Products...")
  const productData = [
    { name: "SIR 20", slug: "sir-20", description: "Standard Indonesian Rubber 20 — crumb rubber premium dengan spesifikasi teknis kelas dunia, produk unggulan utama kami.", specs: ["Kadar Kotoran: ≤ 0.20%", "Kadar Abu: ≤ 1.00%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 40"], order: 1, image: "https://picsum.photos/seed/sir20-rubber/600/400" },
    { name: "SIR 3L", slug: "sir-3l", description: "Lateks beku berkualitas tinggi dengan tingkat kebersihan superior untuk aplikasi industri presisi.", specs: ["Kadar Kotoran: ≤ 0.03%", "Kadar Abu: ≤ 0.50%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 60"], order: 2, image: "https://picsum.photos/seed/sir3l-rubber/600/400" },
    { name: "SIR 5", slug: "sir-5", description: "Crumb rubber premium dengan spesifikasi ketat untuk kebutuhan manufaktur ban dan produk karet teknik.", specs: ["Kadar Kotoran: ≤ 0.05%", "Kadar Abu: ≤ 0.60%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 50"], order: 3, image: "https://picsum.photos/seed/sir5-rubber/600/400" },
    { name: "SIR 10", slug: "sir-10", description: "Crumb rubber serbaguna yang banyak digunakan dalam industri karet umum dan kompon.", specs: ["Kadar Kotoran: ≤ 0.10%", "Kadar Abu: ≤ 0.75%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 45"], order: 4, image: "https://picsum.photos/seed/sir10-rubber/600/400" },
    { name: "SIR 50", slug: "sir-50", description: "Solusi ekonomis untuk aplikasi industri yang tidak memerlukan spesifikasi teknis tinggi.", specs: ["Kadar Kotoran: ≤ 0.50%", "Kadar Abu: ≤ 1.50%", "Kadar Zat Menguap: ≤ 0.80%", "PRI: ≥ 30"], order: 5, image: "https://picsum.photos/seed/sir50-rubber/600/400" },
  ]
  for (const p of productData) {
    const assetId = await uploadImage(p.image, `product-${p.slug}.jpg`)
    const doc = await client.create({
      _type: "product",
      name: p.name,
      slug: { _type: "slug", current: p.slug },
      description: p.description,
      specs: p.specs,
      order: p.order,
      image: assetId ? { _type: "image", asset: { _type: "reference", _ref: assetId } } : undefined,
    })
    console.log(`  ✓ ${p.name} — ${doc._id}`)
  }

  // ── Advantages ───────────────────────────────────
  console.log("Creating Advantages...")
  const advantageData = [
    { title: "Warisan Kualitas", description: "Lebih dari 7 dekade pengalaman dalam industri crumb rubber dengan standar kualitas yang teruji dan diakui global.", order: 1 },
    { title: "Kapasitas Produksi Masif", description: "35.000 ton per tahun dengan 3 shift operasional memastikan pasokan konsisten dan tepat waktu.", order: 2 },
    { title: "Tenaga Ahli Berpengalaman", description: "403 tenaga kerja profesional dengan keahlian teknis mendalam di setiap lini produksi.", order: 3 },
    { title: "Standar Internasional", description: "Produk bersertifikasi SIR dengan kontrol mutu ketat di setiap tahap pengolahan.", order: 4 },
    { title: "Integrasi Vertikal", description: "Pengelolaan penuh dari bahan baku hingga produk jadi menjamin konsistensi dan traceability.", order: 5 },
    { title: "Jaringan Global", description: "Ekspor ke berbagai negara dengan logistik terintegrasi dan layanan pelanggan responsif.", order: 6 },
  ]
  for (const a of advantageData) {
    const doc = await client.create({ _type: "advantage", ...a })
    console.log(`  ✓ ${a.title} — ${doc._id}`)
  }

  // ── Job Listings ─────────────────────────────────
  console.log("Creating Job Listings...")
  const jobData = [
    { title: "Production Engineer", location: "Palembang", type: "Full-time", description: "Bertanggung jawab atas optimalisasi proses produksi crumb rubber, pengawasan mutu, dan efisiensi operasional pabrik.", requirements: ["S1 Teknik Kimia / Teknik Mesin / Teknik Industri", "Min. 3 tahun pengalaman di industri manufaktur", "Memahami sistem manajemen mutu ISO 9001", "Bersedia ditempatkan di Palembang"], order: 1 },
    { title: "Quality Control Supervisor", location: "Palembang", type: "Full-time", description: "Mengawasi seluruh proses quality control dari bahan baku hingga produk akhir sesuai standar SIR internasional.", requirements: ["S1 Kimia / Teknik Kimia", "Pengalaman 2+ tahun di QC manufaktur", "Memahami standar SIR dan ISO", "Teliti dan berorientasi pada detail"], order: 2 },
    { title: "Logistics & Supply Chain Manager", location: "Jakarta", type: "Full-time", description: "Mengelola rantai pasok dan distribusi ekspor ke berbagai negara tujuan dengan efisiensi tinggi.", requirements: ["S1 Manajemen Logistik / Teknik Industri", "Min. 5 tahun pengalaman di logistik ekspor", "Mahir berbahasa Inggris aktif", "Pengalaman di industri karet/agrikultur lebih disukai"], order: 3 },
    { title: "Finance & Accounting Staff", location: "Jakarta", type: "Full-time", description: "Mendukung operasional keuangan perusahaan termasuk pembukuan, pelaporan pajak, dan audit internal.", requirements: ["S1 Akuntansi / Manajemen Keuangan", "Pengalaman 1-2 tahun (fresh graduate dipersilakan)", "Menguasai software akuntansi", "Memahami perpajakan PPh dan PPN"], order: 4 },
    { title: "HR Development Specialist", location: "Jakarta", type: "Full-time", description: "Merancang dan mengimplementasikan program pengembangan sumber daya manusia untuk meningkatkan kompetensi karyawan.", requirements: ["S1 Psikologi / Manajemen SDM", "Pengalaman 2+ tahun di HR Development", "Memiliki sertifikasi pelatihan SDM", "Kemampuan komunikasi dan presentasi yang baik"], order: 5 },
  ]
  for (const j of jobData) {
    const doc = await client.create({ _type: "jobListing", ...j, isActive: true })
    console.log(`  ✓ ${j.title} — ${doc._id}`)
  }

  // ── News Articles ────────────────────────────────
  console.log("Creating News Articles...")
  const newsData = [
    {
      title: "PT Sunan Rubber Raih Sertifikasi ISO 9001:2024",
      slug: "pt-sunan-rubber-raih-sertifikasi-iso-9001-2024",
      date: "2026-03-15",
      excerpt: "Pencapaian terbaru dalam sistem manajemen mutu yang menegaskan komitmen kami terhadap standar kualitas global.",
      content: [
        { _type: "block", style: "normal", children: [{ _type: "span", text: "PT Sunan Rubber dengan bangga mengumumkan pencapaian sertifikasi ISO 9001:2024 untuk sistem manajemen mutu. Sertifikasi ini merupakan bukti komitmen perusahaan dalam menjaga dan meningkatkan standar kualitas di setiap lini produksi." }] },
        { _type: "block", style: "normal", children: [{ _type: "span", text: "Proses sertifikasi melibatkan audit ketat oleh lembaga sertifikasi internasional yang mencakup seluruh aspek operasional, mulai dari penerimaan bahan baku, proses produksi, pengujian mutu, hingga pengiriman produk akhir." }] },
        { _type: "block", style: "normal", children: [{ _type: "span", text: "\"Sertifikasi ini bukan sekadar pengakuan, melainkan motivasi untuk terus meningkatkan kualitas di semua aspek bisnis kami,\" ujar Direktur Utama PT Sunan Rubber." }] },
        { _type: "block", style: "normal", children: [{ _type: "span", text: "Dengan sertifikasi ini, PT Sunan Rubber semakin memperkuat posisinya sebagai produsen crumb rubber terpercaya di pasar global yang siap bersaing dengan standar internasional." }] },
      ],
      category: "Penghargaan",
      image: "https://picsum.photos/seed/news-iso/1200/600",
    },
    {
      title: "Ekspor Perdana ke Pasar Eropa Tahun 2026",
      slug: "ekspor-perdana-ke-pasar-eropa-tahun-2026",
      date: "2026-02-02",
      excerpt: "Langkah strategis memperluas jangkauan pasar ke benua Eropa dengan kontrak ekspor senilai Rp 150 miliar.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber mencatat sejarah baru dengan melakukan ekspor perdana ke pasar Eropa pada awal tahun 2026. Kontrak senilai Rp 150 miliar ini menandai babak baru dalam ekspansi global perusahaan." }] },
        { _type: "block", children: [{ _type: "span", text: "Pengiriman perdana mencakup 5.000 ton crumb rubber SIR 20 yang akan digunakan sebagai bahan baku industri ban dan produk karet di beberapa negara Eropa." }] },
        { _type: "block", children: [{ _type: "span", text: "\"Pasar Eropa memiliki standar kualitas yang sangat ketat. Keberhasilan ini membuktikan bahwa produk kami mampu bersaing di level tertinggi,\" ungkap Direktur Ekspor PT Sunan Rubber." }] },
        { _type: "block", children: [{ _type: "span", text: "Keberhasilan ini tidak terlepas dari peningkatan kapasitas produksi dan investasi teknologi pengolahan yang memastikan konsistensi kualitas sesuai standar Uni Eropa. Perusahaan menargetkan peningkatan volume ekspor ke Eropa sebesar 25% pada tahun depan." }] },
      ],
      category: "Ekspor",
      image: "https://picsum.photos/seed/news-export/1200/600",
    },
    {
      title: "Program Pelatihan Keselamatan Kerja 2026",
      slug: "program-pelatihan-keselamatan-kerja-2026",
      date: "2026-01-10",
      excerpt: "Meningkatkan budaya keselamatan kerja melalui program pelatihan komprehensif bagi seluruh karyawan.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "Memasuki tahun 2026, PT Sunan Rubber meluncurkan program pelatihan keselamatan kerja yang lebih komprehensif bagi seluruh karyawan. Program ini merupakan bagian dari komitmen perusahaan untuk menciptakan lingkungan kerja yang aman dan sehat." }] },
        { _type: "block", children: [{ _type: "span", text: "Pelatihan mencakup berbagai aspek keselamatan, termasuk penanganan bahan kimia, prosedur darurat kebakaran, penggunaan alat pelindung diri (APD), dan tanggap darurat medis." }] },
        { _type: "block", children: [{ _type: "span", text: "\"Keselamatan karyawan adalah prioritas utama kami. Program ini dirancang untuk memastikan setiap karyawan memiliki pengetahuan dan keterampilan yang diperlukan untuk bekerja dengan aman,\" kata Kepala Divisi K3 Perusahaan." }] },
        { _type: "block", children: [{ _type: "span", text: "Program pelatihan ini akan dilaksanakan secara bertahap sepanjang tahun 2026 dengan target partisipasi 100% seluruh karyawan, termasuk staf administrasi dan manajemen." }] },
      ],
      category: "CSR",
      image: "https://picsum.photos/seed/news-safety/1200/600",
    },
    {
      title: "Kolaborasi Riset dengan Institut Teknologi Bandung",
      slug: "kolaborasi-riset-dengan-institut-teknologi-bandung",
      date: "2025-12-05",
      excerpt: "Kerja sama penelitian pengembangan karet alam berkualitas tinggi untuk aplikasi industri masa depan.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber menjalin kemitraan strategis dengan Institut Teknologi Bandung (ITB) dalam program riset pengembangan karet alam berkualitas tinggi." }] },
        { _type: "block", children: [{ _type: "span", text: "Riset akan difokuskan pada pengembangan teknologi pengolahan yang dapat meningkatkan kualitas SIR 20 serta mengeksplorasi aplikasi baru untuk crumb rubber di industri masa depan." }] },
        { _type: "block", children: [{ _type: "span", text: "\"Kami percaya bahwa inovasi adalah kunci untuk mempertahankan daya saing. Melalui kolaborasi dengan akademisi, kami berharap dapat menghadirkan terobosan baru dalam industri karet nasional,\" ujar Direktur Teknis PT Sunan Rubber." }] },
      ],
      category: "Kolaborasi",
      image: "https://picsum.photos/seed/news-research/1200/600",
    },
    {
      title: "PT Sunan Rubber Targetkan Produksi 40.000 Ton di 2027",
      slug: "pt-sunan-rubber-targetkan-produksi-40000-ton-di-2027",
      date: "2025-11-20",
      excerpt: "Rencana ekspansi kapasitas produksi sebesar 15% dalam dua tahun ke depan melalui investasi teknologi baru.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber mengumumkan rencana ambisius untuk meningkatkan kapasitas produksi dari 35.000 ton menjadi 40.000 ton per tahun pada tahun 2027." }] },
        { _type: "block", children: [{ _type: "span", text: "Investasi mencakup pengadaan mesin pengolahan berteknologi tinggi, perluasan area pabrik, dan optimalisasi sistem produksi." }] },
        { _type: "block", children: [{ _type: "span", text: "\"Permintaan pasar global terus meningkat. Dengan kapasitas tambahan ini, kami siap memenuhi pertumbuhan permintaan,\" jelas Direktur Operasional PT Sunan Rubber." }] },
        { _type: "block", children: [{ _type: "span", text: "Rencana ekspansi ini juga akan menciptakan lapangan kerja baru bagi sekitar 50 tenaga kerja tambahan." }] },
      ],
      category: "Bisnis",
      image: "https://picsum.photos/seed/news-expansion/1200/600",
    },
    {
      title: "Penghargaan Perusahaan dengan Kinerja Ekspor Terbaik",
      slug: "penghargaan-perusahaan-dengan-kinerja-ekspor-terbaik",
      date: "2025-10-08",
      excerpt: "Apresiasi dari Pemerintah Provinsi Sumatera Selatan atas kontribusi ekspor dan pertumbuhan ekonomi daerah.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber menerima penghargaan sebagai Perusahaan dengan Kinerja Ekspor Terbaik dari Pemerintah Provinsi Sumatera Selatan." }] },
        { _type: "block", children: [{ _type: "span", text: "Penghargaan diserahkan langsung oleh Gubernur Sumatera Selatan dalam acara Summit Ekspor Daerah 2025 yang digelar di Palembang." }] },
        { _type: "block", children: [{ _type: "span", text: "Sepanjang tahun 2025, PT Sunan Rubber mencatat pertumbuhan ekspor sebesar 18% dibandingkan tahun sebelumnya." }] },
      ],
      category: "Penghargaan",
      image: "https://picsum.photos/seed/news-award/1200/600",
    },
    {
      title: "Seminar Industri Karet Nasional 2025",
      slug: "seminar-industri-karet-nasional-2025",
      date: "2025-09-15",
      excerpt: "PT Sunan Rubber menjadi tuan rumah seminar industri karet yang dihadiri oleh pemangku kepentingan dari seluruh Indonesia.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber berperan sebagai tuan rumah Seminar Industri Karet Nasional 2025 yang diselenggarakan di Palembang." }] },
        { _type: "block", children: [{ _type: "span", text: "Seminar mengangkat tema \"Inovasi dan Keberlanjutan Industri Karet Menuju Pasar Global\" dan dihadiri lebih dari 200 peserta." }] },
        { _type: "block", children: [{ _type: "span", text: "Acara ini menjadi ajang diskusi dan pertukaran ide yang konstruktif untuk memajukan industri karet nasional." }] },
      ],
      category: "Event",
      image: "https://picsum.photos/seed/news-seminar/1200/600",
    },
    {
      title: "Program Kemitraan dengan Petani Karet Lokal",
      slug: "program-kemitraan-dengan-petani-karet-lokal",
      date: "2025-08-20",
      excerpt: "Inisiatif pemberdayaan petani karet lokal melalui program kemitraan berkelanjutan dan transfer teknologi.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber meluncurkan program kemitraan dengan petani karet lokal di Sumatera Selatan." }] },
        { _type: "block", children: [{ _type: "span", text: "Melalui program ini, perusahaan menyediakan pelatihan teknik budidaya karet yang baik, bantuan bibit unggul, serta pendampingan teknis secara berkala." }] },
        { _type: "block", children: [{ _type: "span", text: "Program kemitraan ini telah menjangkau lebih dari 500 petani di beberapa kabupaten di Sumatera Selatan." }] },
      ],
      category: "CSR",
      image: "https://picsum.photos/seed/news-farmers/1200/600",
    },
    {
      title: "Perayaan 76 Tahun PT Sunan Rubber",
      slug: "perayaan-76-tahun-pt-sunan-rubber",
      date: "2025-06-17",
      excerpt: "Peringatan hari jadi ke-76 perusahaan yang dirayakan bersama seluruh karyawan dan mitra bisnis.",
      content: [
        { _type: "block", children: [{ _type: "span", text: "PT Sunan Rubber merayakan hari jadinya yang ke-76 tahun dengan serangkaian acara yang melibatkan seluruh karyawan dan mitra bisnis." }] },
        { _type: "block", children: [{ _type: "span", text: "Acara dimulai dengan upacara perusahaan yang diikuti oleh seluruh karyawan, dilanjutkan dengan pemotongan tumpeng, pentas seni, dan berbagai lomba antar departemen." }] },
        { _type: "block", children: [{ _type: "span", text: "\"76 tahun adalah perjalanan panjang yang penuh dengan tantangan dan pencapaian. Kami berterima kasih kepada seluruh karyawan, mitra bisnis, dan masyarakat yang telah mendukung pertumbuhan perusahaan,\" ucap Direktur Utama." }] },
      ],
      category: "Event",
      image: "https://picsum.photos/seed/news-anniversary/1200/600",
    },
  ]
  for (const article of newsData) {
    const assetId = await uploadImage(article.image, `news-${article.slug}.jpg`)
    const doc = await client.create({
      _type: "newsArticle",
      title: article.title,
      slug: { _type: "slug", current: article.slug },
      date: article.date,
      excerpt: article.excerpt,
      content: article.content,
      category: article.category,
      image: assetId ? { _type: "image", asset: { _type: "reference", _ref: assetId } } : undefined,
    })
    console.log(`  ✓ ${article.title} — ${doc._id}`)
  }

  // ── Certifications ──────────────────────────────
  console.log("Creating Certifications...")
  const certData = [
    { title: "ISO 9001:2024", issuer: "Sertifikasi Sistem Manajemen Mutu", description: "Sertifikasi sistem manajemen mutu internasional yang menegaskan komitmen PT Sunan Rubber terhadap standar kualitas global di seluruh lini produksi.", year: 2024, category: "Sertifikasi Mutu", order: 1, image: "https://placehold.co/200x200/1B3A2D/C4A35A?text=ISO&font=inter" },
    { title: "Standar SIR", issuer: "Standard Indonesian Rubber", description: "Produk crumb rubber PT Sunan Rubber telah tersertifikasi SIR (Standard Indonesian Rubber) — jaminan mutu yang diakui di pasar internasional.", year: 1973, category: "Sertifikasi Mutu", order: 2, image: "https://placehold.co/200x200/2D5A3E/C4A35A?text=SIR&font=inter" },
    { title: "Kinerja Ekspor Terbaik", issuer: "Pemerintah Provinsi Sumatera Selatan", description: "Penghargaan atas kontribusi signifikan terhadap pertumbuhan ekspor dan perekonomian daerah melalui kinerja ekspor yang konsisten.", year: 2025, category: "Penghargaan", order: 3, image: "https://placehold.co/200x200/3D3D3D/C4A35A?text=Ekspor&font=inter" },
  ]
  for (const c of certData) {
    const assetId = await uploadImage(c.image, `cert-${c.title.replace(/\s+/g, "-")}.jpg`)
    const doc = await client.create({
      _type: "certification",
      title: c.title,
      issuer: c.issuer,
      description: c.description,
      year: c.year,
      category: c.category,
      order: c.order,
      logo: assetId ? { _type: "image", asset: { _type: "reference", _ref: assetId } } : undefined,
    })
    console.log(`  ✓ ${c.title} — ${doc._id}`)
  }

  // ── Gallery ────────────────────────────────────
  console.log("Creating Gallery...")
  const galleryData = [
    { title: "Pabrik PT Sunan Rubber — Tampak Depan", image: "https://picsum.photos/seed/gallery-factory-front/800/600", category: "Pabrik", order: 1 },
    { title: "Area Produksi Crumb Rubber", image: "https://picsum.photos/seed/gallery-production/800/600", category: "Produksi", order: 2 },
    { title: "Mesin Pengolahan Karet Modern", image: "https://picsum.photos/seed/gallery-machinery/800/600", category: "Produksi", order: 3 },
    { title: "Tim Manajemen & Karyawan", image: "https://picsum.photos/seed/gallery-team/800/600", category: "Tim", order: 4 },
    { title: "Kegiatan Pelatihan Keselamatan Kerja", image: "https://picsum.photos/seed/gallery-training/800/600", category: "CSR", order: 5 },
    { title: "Seminar Industri Karet Nasional 2025", image: "https://picsum.photos/seed/gallery-seminar/800/600", category: "Acara", order: 6 },
    { title: "Gudang Penyimpanan Produk Jadi", image: "https://picsum.photos/seed/gallery-warehouse/800/600", category: "Pabrik", order: 7 },
    { title: "Pengujian Mutu Laboratorium", image: "https://picsum.photos/seed/gallery-lab/800/600", category: "Produksi", order: 8 },
    { title: "Program Kemitraan Petani Karet", image: "https://picsum.photos/seed/gallery-farmers/800/600", category: "CSR", order: 9 },
  ]
  for (const g of galleryData) {
    const assetId = await uploadImage(g.image, `gallery-${g.title.replace(/\s+/g, "-").toLowerCase()}.jpg`)
    const doc = await client.create({
      _type: "gallery",
      title: g.title,
      category: g.category,
      order: g.order,
      image: assetId ? { _type: "image", asset: { _type: "reference", _ref: assetId } } : undefined,
    })
    console.log(`  ✓ ${g.title} — ${doc._id}`)
  }

  console.log("\n✅ Seed complete!")
}

seed().catch((err) => {
  console.error("Seed failed:", err)
  process.exit(1)
})
