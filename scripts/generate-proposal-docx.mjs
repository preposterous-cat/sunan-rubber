import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, PageBreak,
  Header, Footer, PageNumber, SectionType, ShadingType,
  convertInchesToTwip,
} from "docx"
import * as fs from "fs"

const GREEN = "1B3A2D"
const GOLD = "C4A35A"
const GRAPHITE = "2C2C2C"
const GRAPHITE_LIGHT = "6B6B6B"
const CREAM = "F0ECE2"

function heading1(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 26, color: GREEN, font: "Space Grotesk", bold: true })],
    spacing: { before: 280, after: 120 },
    border: { bottom: { color: CREAM, size: 6, style: BorderStyle.SINGLE, space: 4 } },
  })
}
function heading2(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, color: GRAPHITE, font: "Space Grotesk", bold: true })],
    spacing: { before: 200, after: 80 },
  })
}

function para(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  const runs = parts.map(p => {
    if (p.startsWith("**") && p.endsWith("**")) return new TextRun({ text: p.slice(2, -2), bold: true, size: 21 })
    return new TextRun({ text: p, size: 21 })
  })
  return new Paragraph({ children: runs, spacing: { after: 100 } })
}

function bullet(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  const runs = []
  for (const p of parts) {
    if (p.startsWith("**") && p.endsWith("**")) runs.push(new TextRun({ text: p.slice(2, -2), bold: true, size: 21 }))
    else runs.push(new TextRun({ text: p, size: 21 }))
  }
  return new Paragraph({
    children: [new TextRun({ text: "•  ", size: 21, color: GOLD }), ...runs],
    spacing: { after: 40 },
    indent: { left: convertInchesToTwip(0.3) },
  })
}

function numbered(num, text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  const runs = []
  for (const p of parts) {
    if (p.startsWith("**") && p.endsWith("**")) runs.push(new TextRun({ text: p.slice(2, -2), bold: true, size: 21 }))
    else runs.push(new TextRun({ text: p, size: 21 }))
  }
  return new Paragraph({
    children: [new TextRun({ text: `${num}. `, bold: true, size: 21, color: GOLD }), ...runs],
    spacing: { after: 40 },
    indent: { left: convertInchesToTwip(0.3) },
  })
}

function costTable(headers, rows) {
  const hdrRow = new TableRow({
    children: headers.map(h => new TableCell({
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, color: "FFFFFF" })], spacing: { after: 0 } })],
      shading: { type: ShadingType.CLEAR, fill: GREEN },
    })),
  })
  const dataRows = rows.map((r, i) => {
    const isTotal = r[2] && r[2].startsWith("Rp") && i === rows.length - 1
    return new TableRow({
      children: r.map((c, j) => new TableCell({
        children: [new Paragraph({
          children: [new TextRun({ text: c, size: 19, bold: isTotal, color: isTotal ? GREEN : GRAPHITE })],
          spacing: { after: 0 },
        })],
        shading: isTotal ? { type: ShadingType.CLEAR, fill: "F0ECE2" } : undefined,
      })),
    })
  })
  return new Table({ rows: [hdrRow, ...dataRows] })
}

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { size: 21, font: "Inter" },
        paragraph: { spacing: { after: 100 } },
      },
    },
  },
  sections: [
    // ===== COVER =====
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: convertInchesToTwip(8.27), height: convertInchesToTwip(11.69) },
          margin: { top: 0, bottom: 0, left: 0, right: 0 },
        },
      },
      children: [
        new Table({
          rows: [new TableRow({
            children: [new TableCell({
              shading: { type: ShadingType.CLEAR, fill: GREEN },
              verticalAlign: "center",
              children: [
                new Paragraph({ spacing: { before: 4000 } }),
                new Paragraph({
                  children: [new TextRun({ text: "PROPOSAL WEBSITE", size: 18, color: GOLD, font: "Space Grotesk", bold: true, characterSpacing: 300 })],
                  alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ spacing: { before: 200 } }),
                new Paragraph({
                  children: [new TextRun({ text: "PT Sunan Rubber", size: 48, color: "FFFFFF", font: "Space Grotesk", bold: true })],
                  alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ spacing: { before: 100 } }),
                new Paragraph({
                  children: [new TextRun({ text: "Company Profile Website", size: 24, color: "BFCBC3" })],
                  alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                  children: [new TextRun({ text: "Modern  ·  Professional  ·  Manageable", size: 20, color: "8FA89A" })],
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 300 },
                }),
                new Paragraph({
                  children: [new TextRun({ text: "━━━━━━━━━━━━━━━━━━━━━━", size: 18, color: GOLD })],
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 300 },
                }),
                new Paragraph({
                  children: [new TextRun({ text: "Disusun oleh:  Arizli Romadhon", size: 20, color: "FFFFFF" })],
                  alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                  children: [new TextRun({ text: "Juni 2026  |  Versi 1.0  |  Masa berlaku: 7 hari", size: 18, color: "8FA89A" })],
                  alignment: AlignmentType.CENTER,
                  spacing: { after: 4000 },
                }),
              ],
            })],
          })],
        }),
      ],
    },
    // ===== CONTENT =====
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: convertInchesToTwip(8.27), height: convertInchesToTwip(11.69) },
          margin: { top: convertInchesToTwip(0.9), bottom: convertInchesToTwip(0.7), left: convertInchesToTwip(1), right: convertInchesToTwip(1) },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              children: [new TextRun({ text: "PT Sunan Rubber  —  Proposal Website", size: 16, color: GRAPHITE_LIGHT })],
              alignment: AlignmentType.RIGHT,
              border: { bottom: { color: CREAM, size: 4, style: BorderStyle.SINGLE, space: 4 } },
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: "Halaman ", size: 18, color: GRAPHITE_LIGHT }),
                new TextRun({ children: [PageNumber.CURRENT], size: 18, color: GRAPHITE_LIGHT }),
              ],
              alignment: AlignmentType.CENTER,
              border: { top: { color: CREAM, size: 4, style: BorderStyle.SINGLE, space: 4 } },
            }),
          ],
        }),
      },
      children: [
        // ===== 1. Pendahuluan =====
        heading1("1. Pendahuluan"),
        para("PT Sunan Rubber adalah perusahaan crumb rubber nasional yang telah berdiri sejak 1949. Sebagai produsen SIR 20 dengan kapasitas 35.000 ton per tahun dan lebih dari 400 tenaga kerja, perusahaan memerlukan kehadiran digital yang mencerminkan kredibilitas, pengalaman, dan kualitas yang telah dibangun selama lebih dari tujuh dekade."),
        para("Proposal ini mengajukan pembangunan **Company Profile Website** yang modern, responsif, dan mudah dikelola secara mandiri melalui **Sanity CMS**. Website dirancang untuk menjadi pusat informasi perusahaan, portofolio produk, serta media komunikasi dengan mitra bisnis dan calon pelanggan."),
        new Paragraph({
          children: [
            new TextRun({ text: "⚠️ PERHATIAN: ", bold: true, size: 21, color: "C0392B" }),
            new TextRun({ text: "Website demo ini sudah aktif dan bisa diakses sekarang. Namun bersifat sementara — akan ditakedown dalam 7 hari jika tidak ada konfirmasi penerimaan penawaran. Hubungi kami sebelum batas waktu untuk mengamankan website ini.", size: 21 }),
          ],
          spacing: { before: 120, after: 120 },
          indent: { left: convertInchesToTwip(0.3) },
          border: { left: { color: "C0392B", size: 12, style: BorderStyle.SINGLE, space: 6 } },
        }),

        // ===== 2. Tentang Proyek =====
        heading1("2. Tentang Proyek"),
        heading2("Tujuan"),
        bullet("Menghadirkan identitas digital profesional PT Sunan Rubber di era digital"),
        bullet("Menyediakan informasi lengkap mengenai perusahaan, produk, sertifikasi, dan pencapaian"),
        bullet("Memudahkan mitra bisnis untuk menghubungi dan mengajukan kerja sama"),
        bullet("Memperkuat kredibilitas melalui penyajian sertifikasi, galeri aktivitas, dan berita terkini"),
        heading2("Target Audiens"),
        bullet("Mitra bisnis nasional dan internasional (importir karet)"),
        bullet("Calon pelanggan yang membutuhkan informasi produk crumb rubber"),
        bullet("Pencari kerja yang ingin bergabung dengan perusahaan"),
        bullet("Masyarakat umum dan stakeholder industri karet"),

        // ===== 3. Fitur & Halaman Website =====
        heading1("3. Fitur & Halaman Website"),
        heading2("Halaman Website"),
        bullet("**Beranda** — Hero, Statistik, Produk, Keunggulan, Berita"),
        bullet("**Tentang** — Profil, Visi-Misi, Timeline Sejarah 1949–2020"),
        bullet("**Sertifikasi** — Sertifikasi Mutu & Penghargaan + tampilan lightbox"),
        bullet("**Galeri** — Filter kategori + lightbox foto"),
        bullet("**News** — Daftar berita + filter kategori"),
        bullet("**News Detail** — Konten + Social Share + Berita Terkait"),
        bullet("**Produk** — 5 halaman landing produk (SIR 20, 3L, 5, 10, 50)"),
        bullet("**Karir** — Budaya perusahaan + Lowongan kerja + Lamaran"),
        bullet("**Kontak** — Info kantor + Form kontak otomatis"),
        bullet("**404** — Halaman tidak ditemukan kustom"),

        heading2("Fitur Unggulan"),
        bullet("**Tampil Rapi di Semua Layar** — Website menyesuaikan otomatis, nyaman di HP, tablet, atau komputer. Tidak perlu zoom atau geser ke samping."),
        bullet("**Akses Super Cepat** — Halaman sudah siap sebelum dikunjungi, langsung terbuka tanpa loading. Pengunjung tidak akan menunggu."),
        bullet("**Mudah Ditemukan di Google** — Setiap halaman punya judul dan deskripsi khusus untuk mesin pencari. Dilengkapi peta situs otomatis."),
        bullet("**Tampil Kaya di Hasil Pencarian** — Google bisa menampilkan info perusahaan, produk, dan berita langsung di hasil pencarian tanpa perlu buka website."),
        bullet("**Konten Bisa Diubah Sendiri** — Tim PT Sunan Rubber bisa menambah/mengedit berita, produk, galeri, dan lowongan tanpa perlu programmer."),
        bullet("**Pesan Otomatis ke Email** — Setiap pengiriman form kontak langsung masuk ke email perusahaan. Tidak perlu cek panel admin."),
        bullet("**Chat Langsung WhatsApp** — Tombol WhatsApp tetap terlihat di semua halaman. Memudahkan calon mitra menghubungi."),
        bullet("**Bagikan ke Media Sosial** — Setiap berita bisa langsung dibagikan ke Facebook, Twitter, atau LinkedIn."),
        bullet("**Navigasi Jejak Halaman** — Pengunjung tahu persis posisinya di website, memudahkan eksplorasi."),
        bullet("**Tampilan Gambar Fullscreen** — Klik sertifikat atau foto galeri untuk melihat dalam ukuran besar dan jelas."),
        bullet("**Panel CMS Terproteksi** — Hanya tim yang diundang yang bisa masuk ke panel pengaturan konten."),

        // ===== 4. Desain & Tema Visual =====
        heading1("4. Desain & Tema Visual"),
        para('Tema **"Modern Industrial & Elegan"** — memadukan kesan kokoh industri karet dengan tampilan profesional yang bersih dan modern. Warna hijau tua sebagai warna utama mencerminkan alam dan ketahanan, dipadukan dengan aksen emas yang memberikan kesan premium. Latar putih krem memberikan kesan hangat dan nyaman dipandang.'),
        para("Pemilihan warna ini tidak hanya estetis tetapi juga fungsional: hijau tua meningkatkan kepercayaan dan kredibilitas, emas memberikan kesan eksklusif, dan latar krem membuat teks mudah dibaca dalam waktu lama."),
        heading2("Palet Warna"),
        new Paragraph({
          children: [
            new TextRun({ text: "Green Deep (#1B3A2D)", bold: true, size: 20 }),
            new TextRun({ text: "  —  Warna utama, melambangkan alam, pertumbuhan, dan ketahanan", size: 20 }),
          ],
          spacing: { after: 30 },
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Gold (#C4A35A)", bold: true, size: 20 }),
            new TextRun({ text: "  —  Warna aksen, memberi kesan premium, elegan, dan terpercaya", size: 20 }),
          ],
          spacing: { after: 30 },
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Graphite (#2C2C2C)", bold: true, size: 20 }),
            new TextRun({ text: "  —  Warna teks utama, netral dan profesional", size: 20 }),
          ],
          spacing: { after: 30 },
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "Off White (#F8F6F0) & Cream (#F0ECE2)", bold: true, size: 20 }),
            new TextRun({ text: "  —  Warna latar, hangat dan nyaman dipandang mata", size: 20 }),
          ],
          spacing: { after: 80 },
        }),
        heading2("Tipografi"),
        bullet("**Space Grotesk** — Untuk judul dan headline. Font ini memberikan kesan modern, bold, dan industrial yang sesuai dengan karakter perusahaan."),
        bullet("**Inter** — Untuk teks bacaan. Font ini dirancang khusus untuk layar digital, sangat terbaca bahkan dalam ukuran kecil."),

        heading2("Gaya Visual"),
        bullet("Gradient hijau tua pada gambar latar untuk kesan profesional dan depth"),
        bullet("Tombol dengan efek hover dan bayangan halus — interaktif dan responsif"),
        bullet("Kartu dengan border cream dan efek hover — memudahkan scanning informasi"),
        bullet("Animasi transisi yang smooth pada semua elemen interaktif"),
        bullet("Penggunaan negative space yang cukup agar konten mudah dicerna"),
        bullet("Konsistensi visual di semua halaman — pengunjung merasa \"satu kesatuan\""),

        // ===== 5. Teknologi =====
        heading1("5. Teknologi & Cara Kerja"),
        para("Website ini dibangun di atas fondasi teknologi modern dan saling terintegrasi untuk memberikan hasil terbaik:"),
        bullet("**Framework website modern** — Menjamin kecepatan loading, keamanan data, dan kemudahan pengembangan ke depannya"),
        bullet("**Kode terstruktur dengan baik** — Minim error, mudah dikembangkan jika ada penambahan fitur"),
        bullet("**Panel pengelola konten (CMS)** — Tim PT Sunan Rubber bisa update konten sendiri tanpa coding"),
        bullet("**Hosting online 24 jam** — Berbasis cloud, di platform terpercaya dengan jaminan uptime"),
        bullet("**Pengirim email otomatis** — Form kontak langsung terkirim ke email perusahaan"),

        heading2("Cara Kerja Website"),
        para("Seluruh halaman website — berita, produk, profil, galeri, dan sertifikasi — sudah disiapkan sebelumnya saat pertama kali diunggah ke server. Ketika pengunjung membuka website, halaman langsung tampil tanpa perlu menunggu proses loading. Inilah yang membuat website terasa sangat cepat dan responsif."),
        para("Konten dikelola melalui Sanity CMS (panel admin khusus). Tim PT Sunan Rubber bisa mengubah teks, gambar, atau menambah berita kapan saja melalui antarmuka yang mudah digunakan."),

        heading2("Optimasi & Performa"),
        bullet("**Gambar otomatis diperkecil** — Foto yang diunggah otomatis diubah ke ukuran dan format paling efisien. Halaman tetap cepat tanpa mengurangi kualitas visual."),
        bullet("**Gambar dimuat saat diperlukan** — Gambar di luar layar tidak dimuat sampai pengunjung scroll ke posisinya. Menghemat kuota data hingga 50%."),
        bullet("**Ramah mesin pencari** — Setiap halaman punya judul dan deskripsi unik. Peta situs otomatis memudahkan Google mengindeks semua konten."),
        bullet("**Info perusahaan tampil di hasil pencarian** — Google bisa menampilkan nama, produk, berita, dan lowongan langsung di hasil pencarian tanpa perlu buka website."),

        // ===== 6. Sanity CMS =====
        heading1("6. Sanity CMS — Panduan Penggunaan"),
        para("Sanity CMS adalah platform pengelola konten modern yang memungkinkan tim PT Sunan Rubber untuk mengupdate konten website secara mandiri **tanpa perlu menyentuh kode**."),
        new Paragraph({
          children: [
            new TextRun({ text: "Akses Studio: ", bold: true, size: 21 }),
            new TextRun({ text: "https://sunan-rubber.vercel.app/studio", size: 21, color: "0563C1" }),
            new TextRun({ text: "  (login dengan email yang diundang)", size: 21 }),
          ],
          spacing: { before: 100, after: 120 },
        }),

        heading2("8 Tipe Konten yang Bisa Dikelola"),
        numbered(1, "**Company Info** — Mengatur teks hero, deskripsi perusahaan, visi-misi, alamat kantor pusat & pabrik, nomor telepon, dan email. Data ini muncul di halaman Beranda, Tentang, dan Kontak."),
        numbered(2, "**Timeline Event** — Menambah atau mengedit momen sejarah perusahaan. Setiap momen memiliki tahun, judul, deskripsi, dan gambar. Muncul di halaman Tentang sebagai garis waktu."),
        numbered(3, "**Product** — Mengelola data produk crumb rubber. Setiap produk memiliki nama, tautan halaman sendiri, deskripsi, spesifikasi, dan gambar."),
        numbered(4, "**News Article** — Menulis dan mempublikasikan berita. Setiap artikel punya judul, kategori, tanggal, gambar, ringkasan, dan konten lengkap."),
        numbered(5, "**Job Listing** — Memasukkan lowongan baru. Mencakup judul, lokasi, tipe pekerjaan, deskripsi, dan persyaratan."),
        numbered(6, "**Advantage** — Mengelola 6 poin keunggulan perusahaan yang ditampilkan di halaman Beranda."),
        numbered(7, "**Certification** — Menambahkan sertifikasi mutu dan penghargaan. Muncul di halaman Sertifikasi dengan tampilan lightbox."),
        numbered(8, "**Gallery** — Mengelola foto-foto kegiatan perusahaan. Muncul di halaman Galeri dengan filter kategori."),

        heading2("Cara Mengupdate Konten"),
        numbered(1, "Login ke Sanity Studio di **/studio** menggunakan email yang sudah diundang"),
        numbered(2, "Pilih tipe konten yang ingin diubah (misal: **News Article**)"),
        numbered(3, "Klik **Create new** untuk membuat baru, atau klik judul yang ada untuk mengedit"),
        numbered(4, "Isi field yang tersedia — teks, gambar, kategori, tanggal, dll"),
        numbered(5, "Klik **Publish** untuk menyimpan dan menayangkan perubahan"),
        numbered(6, "Website akan otomatis diperbarui dalam 1–2 menit"),

        // ===== 7. Deployment =====
        heading1("7. Deployment & Hosting"),
        heading2("Tempat Hosting"),
        para("Website di-hosting di **Vercel** — platform yang dirancang khusus agar website cepat dan stabil. Paket gratis sudah lebih dari cukup untuk website profil perusahaan:"),
        bullet("Sebagian besar halaman sudah siap sebelum dikunjungi — tidak perlu diproses ulang"),
        bullet("Hanya form kontak yang perlu diproses saat itu juga — pemakaian sangat ringan"),
        bullet("Gambar dioptimalkan dari sistem penyimpanan — tidak perlu diproses server lagi"),
        bullet("Kapasitas 100 GB per bulan — sangat cukup untuk profil perusahaan"),

        heading2("Domain"),
        para("Vercel menyediakan subdomain gratis (*.vercel.app) yang bisa langsung digunakan. Untuk domain kustom seperti **sunanrubber.com**, Vercel menyediakan DNS management gratis. Cukup beli domain dan arahkan ke Vercel — kami siap bantu prosesnya."),

        heading2("Update Otomatis"),
        para("Setelah terhubung dengan repositori kode, setiap perubahan konten di CMS akan otomatis membangun ulang dan memperbarui website. Tidak perlu campur tangan manual atau teknisi."),

        // ===== 8. Biaya =====
        heading1("8. Rincian Biaya"),
        heading2("Biaya Pengembangan (Satu Kali)"),
        costTable(
          ["Item", "Keterangan", "Biaya"],
          [
            ["Desain & Pengembangan Website", "10 halaman + halaman detail produk & berita", "Rp 700.000"],
            ["Integrasi Sanity CMS", "8 tipe konten, panel admin, data cadangan", "Rp 300.000"],
            ["Formulir Kontak Otomatis", "Pengiriman pesan ke email perusahaan", "Rp 200.000"],
            ["SEO & Optimasi", "Judul/deskripsi per halaman, peta situs", "Rp 200.000"],
            ["Konfigurasi & Upload", "Setup hosting, domain, email, peluncuran", "Rp 100.000"],
            ["TOTAL PENGEMBANGAN", "", "Rp 1.500.000"],
          ],
        ),
        heading2("Biaya Bulanan (Berulang)"),
        costTable(
          ["Item", "Keterangan", "Biaya"],
          [
            ["Vercel Hosting", "Paket gratis (100 GB bandwidth)", "Gratis"],
            ["Sanity CMS", "Paket gratis (100k requests/bulan)", "Gratis"],
            ["Domain (.com)", "Rata-rata Rp150.000–300.000/tahun", "±Rp20.000/bln"],
            ["SMTP Email", "Bisa pakai Gmail atau SMTP hosting", "Gratis–Rp50.000"],
            ["Pemeliharaan & Support", "Backup, monitoring, bantuan teknis (opsional)", "Rp 200.000/bln"],
          ],
        ),
        para("**Catatan:** Biaya pengembangan dan pemeliharaan dapat disesuaikan dengan kebutuhan. Harga sudah termasuk konsultasi dan pendampingan awal."),

        // ===== 9. Dukungan =====
        heading1("9. Dukungan & Pemeliharaan"),
        para("Setelah website selesai dan di-deploy, berikut layanan dukungan yang disediakan:"),
        bullet("**Dokumentasi** — Panduan tertulis cara menggunakan CMS, lengkap dengan tangkapan layar dan penjelasan langkah demi langkah"),
        bullet("**Garansi Perbaikan** — Perbaikan bug atau issues dalam 30 hari pertama setelah deploy, tanpa biaya tambahan"),
        bullet("**Support via WhatsApp/Email** — Konsultasi ringan terkait website, respon cepat"),

        heading2("Opsi Pemeliharaan Berlangganan (Opsional)"),
        bullet("**Basic (Rp 200.000/bln)** — Backup konten, monitoring uptime, support email"),
        bullet("**Standard** — Basic + update konten berkala, penambahan halaman minor"),
        bullet("**Premium** — Standard + prioritas response, maintenance rutin, optimasi performa"),

        // ===== 10. Penutup =====
        heading1("10. Penutup"),
        para("Website ini dibangun dengan pendekatan **modern, profesional, dan berkelanjutan**. Dengan Sanity CMS, tim PT Sunan Rubber memiliki kendali penuh atas konten website tanpa ketergantungan pada pengembang. Teknologi yang digunakan memastikan performa cepat, ramah mesin pencari, dan biaya operasional minimal."),
        para("Demo website sudah aktif dan bisa diakses langsung. Kami siap melakukan penyerahan penuh begitu ada konfirmasi dari pihak PT Sunan Rubber."),

        // ===== SIGN-OFF =====
        new Paragraph({ spacing: { before: 400 } }),
        new Paragraph({
          children: [new TextRun({ text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", size: 16, color: CREAM })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({ spacing: { before: 160 } }),
        new Paragraph({
          children: [new TextRun({ text: "Hormat kami,", size: 20, color: GRAPHITE_LIGHT })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200 },
        }),
        new Paragraph({ spacing: { before: 160 } }),
        new Paragraph({
          children: [new TextRun({ text: "Arizli Romadhon", size: 22, color: GRAPHITE, bold: true })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({ text: "089526794973  |  arielromadhon07@gmail.com", size: 20, color: GRAPHITE_LIGHT })],
          alignment: AlignmentType.CENTER,
        }),
      ],
    },
  ],
})

const buffer = await Packer.toBuffer(doc)
fs.writeFileSync("Proposal_PT_Sunan_Rubber.docx", buffer)
console.log("✅ Proposal_PT_Sunan_Rubber.docx generated")
