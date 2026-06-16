import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, PageBreak,
  Header, Footer, PageNumber, SectionType,
  ShadingType, TabStopType, convertInchesToTwip,
} from "docx"
import * as fs from "fs"

const GREEN_DEEP = "1B3A2D"
const GREEN_MOSS = "2D5A3E"
const GOLD = "C4A35A"
const GOLD_DARK = "A8893E"
const GRAPHITE = "2C2C2C"
const GRAPHITE_LIGHT = "6B6B6B"
const OFF_WHITE = "F8F6F0"
const CREAM = "F0ECE2"
const WHITE = "FFFFFF"

function hdr(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({
    text,
    heading: level,
    spacing: { before: 360, after: 200 },
  })
}

function para(text, opts = {}) {
  const runs = []
  // handle bold segments with **text**
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  for (const p of parts) {
    if (p.startsWith("**") && p.endsWith("**")) {
      runs.push(new TextRun({ text: p.slice(2, -2), bold: true, size: 22, ...opts.runOpts }))
    } else {
      runs.push(new TextRun({ text: p, size: 22, ...opts.runOpts }))
    }
  }
  return new Paragraph({
    children: runs,
    spacing: { after: 120 },
    ...opts.paraOpts,
  })
}

function bullet(text, opts = {}) {
  const runs = []
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  for (const p of parts) {
    if (p.startsWith("**") && p.endsWith("**")) {
      runs.push(new TextRun({ text: p.slice(2, -2), bold: true, size: 22, ...opts.runOpts }))
    } else {
      runs.push(new TextRun({ text: p, size: 22, ...opts.runOpts }))
    }
  }
  return new Paragraph({
    children: [new TextRun({ text: "•  ", size: 22, color: GOLD }), ...runs],
    spacing: { after: 60 },
    indent: { left: convertInchesToTwip(0.3) },
  })
}

function numberedItem(num, text) {
  const runs = []
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  for (const p of parts) {
    if (p.startsWith("**") && p.endsWith("**")) {
      runs.push(new TextRun({ text: p.slice(2, -2), bold: true, size: 22 }))
    } else {
      runs.push(new TextRun({ text: p, size: 22 }))
    }
  }
  return new Paragraph({
    children: [new TextRun({ text: `${num}. `, bold: true, size: 22, color: GOLD }), ...runs],
    spacing: { after: 60 },
    indent: { left: convertInchesToTwip(0.3) },
  })
}

// Section number label
function sectionLabel(num, title) {
  return [
    new Paragraph({
      children: [new TextRun({ text: `B A B  ${num}`, size: 18, color: GOLD_DARK, font: { name: "Space Grotesk" }, bold: true, characterSpacing: 300 })],
      spacing: { before: 400, after: 60 },
    }),
    new Paragraph({
      children: [new TextRun({ text: title, size: 32, color: GREEN_DEEP, font: { name: "Space Grotesk" }, bold: true })],
      spacing: { after: 120 },
      border: { bottom: { color: CREAM, size: 6, style: BorderStyle.SINGLE, space: 8 } },
    }),
  ]
}

// ====== STEP CARD ======
function stepCard(num, title, desc) {
  return new Paragraph({
    children: [
      new TextRun({ text: `0${num}  `, bold: true, size: 28, color: GOLD, font: { name: "Space Grotesk" } }),
      new TextRun({ text: `${title}  —  `, bold: true, size: 22, color: GRAPHITE }),
      new TextRun({ text: desc, size: 21, color: GRAPHITE_LIGHT }),
    ],
    spacing: { before: 100, after: 100 },
    indent: { left: convertInchesToTwip(0.2) },
    shading: { type: ShadingType.CLEAR, fill: WHITE, color: "auto" },
    border: {
      top: { color: CREAM, size: 4, style: BorderStyle.SINGLE },
      bottom: { color: CREAM, size: 4, style: BorderStyle.SINGLE },
      left: { color: CREAM, size: 4, style: BorderStyle.SINGLE },
      right: { color: CREAM, size: 4, style: BorderStyle.SINGLE },
    },
  })
}

// ====== COLORS ======
const colorRow = (label, hex) =>
  new TableRow({
    children: [
      new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: label, size: 20, bold: true })], alignment: AlignmentType.CENTER })], width: { size: 3000, type: WidthType.DXA } }),
      new TableCell({
        children: [new Paragraph({ alignment: AlignmentType.CENTER })],
        width: { size: 1000, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, fill: hex },
      }),
      new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: `#${hex}`, size: 20 })], alignment: AlignmentType.CENTER })], width: { size: 2000, type: WidthType.DXA } }),
    ],
  })

const colorTable = new Table({
  rows: [
    new TableRow({
      children: [
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Warna", bold: true, size: 20, color: WHITE })], alignment: AlignmentType.CENTER })], shading: { type: ShadingType.CLEAR, fill: GREEN_DEEP } }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Preview", bold: true, size: 20, color: WHITE })], alignment: AlignmentType.CENTER })], shading: { type: ShadingType.CLEAR, fill: GREEN_DEEP } }),
        new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Hex", bold: true, size: 20, color: WHITE })], alignment: AlignmentType.CENTER })], shading: { type: ShadingType.CLEAR, fill: GREEN_DEEP } }),
      ],
    }),
    colorRow("Green Deep", GREEN_DEEP),
    colorRow("Green Moss", GREEN_MOSS),
    colorRow("Gold", GOLD),
    colorRow("Gold Dark", GOLD_DARK),
    colorRow("Graphite", GRAPHITE),
    colorRow("Off White", OFF_WHITE),
    colorRow("Cream", CREAM),
  ],
})

// ====== COST TABLE ======
function costTable(headers, rows, totalLabel = null) {
  const hdrRow = new TableRow({
    children: headers.map((h) =>
      new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, color: WHITE })], spacing: { after: 0 } })],
        shading: { type: ShadingType.CLEAR, fill: GREEN_DEEP },
      })
    ),
  })
  const dataRows = rows.map((r, i) =>
    new TableRow({
      children: r.map((c) =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: c, size: 20, bold: i === rows.length - 1 && totalLabel ? true : false, color: i === rows.length - 1 && totalLabel ? GREEN_DEEP : GRAPHITE })], spacing: { after: 0 } })],
          shading: i === rows.length - 1 && totalLabel ? { type: ShadingType.CLEAR, fill: "F0ECE2" } : undefined,
        })
      ),
    })
  )
  return new Table({ rows: [hdrRow, ...dataRows] })
}

// ====== DOCUMENT ======
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { size: 22, font: "Inter" },
        paragraph: { spacing: { after: 120 } },
      },
    },
  },
  sections: [
    // ====== COVER PAGE ======
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: convertInchesToTwip(8.27), height: convertInchesToTwip(11.69) },
          margin: { top: 0, bottom: 0, left: 0, right: 0 },
        },
      },
      children: [
        // Full-page green background using a large table
        new Table({
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  shading: { type: ShadingType.CLEAR, fill: GREEN_DEEP },
                  verticalAlign: "center",
                  children: [
                    new Paragraph({ spacing: { before: 4000 } }),
                    new Paragraph({
                      children: [new TextRun({ text: "PROPOSAL WEBSITE", size: 18, color: GOLD, font: { name: "Space Grotesk" }, bold: true, characterSpacing: 300 })],
                      alignment: AlignmentType.CENTER,
                    }),
                    new Paragraph({ spacing: { before: 200 } }),
                    new Paragraph({
                      children: [new TextRun({ text: "PT Sunan", size: 56, color: WHITE, font: { name: "Space Grotesk" }, bold: true })],
                      alignment: AlignmentType.CENTER,
                    }),
                    new Paragraph({
                      children: [new TextRun({ text: "Rubber", size: 56, color: GOLD, font: { name: "Space Grotesk" }, bold: true })],
                      alignment: AlignmentType.CENTER,
                    }),
                    new Paragraph({ spacing: { before: 100 } }),
                    new Paragraph({
                      children: [new TextRun({ text: "Company Profile Website", size: 26, color: "BFCBC3", font: { name: "Inter" } })],
                      alignment: AlignmentType.CENTER,
                    }),
                    new Paragraph({
                      children: [new TextRun({ text: "Modern · Professional · Manageable", size: 22, color: "8FA89A", font: { name: "Inter" } })],
                      alignment: AlignmentType.CENTER,
                      spacing: { after: 400 },
                    }),
                    // Gold divider
                    new Paragraph({
                      children: [new TextRun({ text: "━━━━━━━━━━━━━━━━━━━━━━", size: 18, color: GOLD })],
                      alignment: AlignmentType.CENTER,
                      spacing: { after: 400 },
                    }),
                    new Paragraph({
                      children: [new TextRun({ text: "Disusun oleh:", size: 20, color: "8FA89A" })],
                      alignment: AlignmentType.CENTER,
                    }),
                    new Paragraph({
                      children: [new TextRun({ text: "[Nama Anda]", size: 22, color: WHITE, bold: true })],
                      alignment: AlignmentType.CENTER,
                    }),
                    new Paragraph({
                      children: [new TextRun({ text: "Juni 2026  |  Versi 1.0", size: 20, color: "8FA89A" })],
                      alignment: AlignmentType.CENTER,
                      spacing: { after: 4000 },
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    },

    // ====== CONTENT SECTIONS ======
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: convertInchesToTwip(8.27), height: convertInchesToTwip(11.69) },
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(0.9), left: convertInchesToTwip(1), right: convertInchesToTwip(1) },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              children: [new TextRun({ text: "PT Sunan Rubber  —  Proposal Website", size: 16, color: GRAPHITE_LIGHT, font: { name: "Inter" } })],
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
        // TABLE OF CONTENTS
        new Paragraph({
          children: [new TextRun({ text: "DAFTAR ISI", size: 28, color: GREEN_DEEP, font: { name: "Space Grotesk" }, bold: true })],
          spacing: { after: 200 },
          border: { bottom: { color: CREAM, size: 6, style: BorderStyle.SINGLE, space: 8 } },
        }),
        ...[1,2,3,4,5,6,7,8,9,10].map((i) => {
          const titles = ["Pendahuluan", "Tentang Proyek", "Fitur & Halaman Website", "Desain & Tema Visual", "Teknologi yang Digunakan", "Sanity CMS — Panduan Penggunaan", "Deployment & Hosting", "Rincian Biaya", "Dukungan & Pemeliharaan", "Penutup"]
          return new Paragraph({
            children: [
              new TextRun({ text: `${i.toString().padStart(2, "0")}`, bold: true, size: 22, color: GOLD, font: { name: "Space Grotesk" } }),
              new TextRun({ text: `    ${titles[i-1]}`, size: 22, color: GRAPHITE }),
            ],
            spacing: { after: 100 },
            tabStops: [{ type: TabStopType.RIGHT, position: convertInchesToTwip(6.5) }],
          })
        }),

        // PAGE BREAK after TOC
        new Paragraph({ children: [new PageBreak()] }),

        // BAB 1
        ...sectionLabel("1", "Pendahuluan"),
        para("PT Sunan Rubber adalah perusahaan crumb rubber nasional yang telah berdiri sejak 1949. Sebagai produsen SIR 20 dengan kapasitas 35.000 ton per tahun dan lebih dari 400 tenaga kerja, perusahaan memerlukan kehadiran digital yang mencerminkan kredibilitas, pengalaman, dan kualitas yang telah dibangun selama lebih dari tujuh dekade."),
        para("Proposal ini mengajukan pembangunan **Company Profile Website** yang modern, responsif, dan mudah dikelola secara mandiri melalui **Sanity CMS**. Website dirancang untuk menjadi pusat informasi perusahaan, portofolio produk, serta media komunikasi dengan mitra bisnis dan calon pelanggan."),

        // BAB 2
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("2", "Tentang Proyek"),
        hdr("Tujuan", HeadingLevel.HEADING_2),
        bullet("Menghadirkan identitas digital profesional PT Sunan Rubber"),
        bullet("Menyediakan informasi lengkap mengenai perusahaan, produk, sertifikasi, dan pencapaian"),
        bullet("Memudahkan mitra bisnis untuk menghubungi dan mengajukan kerja sama"),
        bullet("Memperkuat kredibilitas melalui penyajian sertifikasi, galeri aktivitas, dan berita terkini"),
        hdr("Target Audiens", HeadingLevel.HEADING_2),
        bullet("Mitra bisnis nasional dan internasional (importir karet)"),
        bullet("Calon pelanggan yang membutuhkan informasi produk crumb rubber"),
        bullet("Pencari kerja yang ingin bergabung dengan perusahaan"),
        bullet("Masyarakat umum dan stakeholder industri karet"),

        // BAB 3
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("3", "Fitur & Halaman Website"),
        hdr("Halaman Website", HeadingLevel.HEADING_2),
        bullet("**Beranda** — Hero, Statistik, Produk, Keunggulan, Berita"),
        bullet("**Tentang** — Profil, Visi-Misi, Timeline Sejarah 1949–2020"),
        bullet("**Sertifikasi** — Sertifikasi Mutu & Penghargaan + Lightbox"),
        bullet("**Galeri** — Filter kategori + Lightbox foto"),
        bullet("**News** — Daftar berita + filter kategori"),
        bullet("**News Detail** — Konten + Social Share + Berita Terkait"),
        bullet("**Produk** — 5 landing page (SIR 20, 3L, 5, 10, 50)"),
        bullet("**Karir** — Budaya perusahaan + Lowongan + Lamaran"),
        bullet("**Kontak** — Info kantor + Form kontak via API"),
        bullet("**404** — Halaman tidak ditemukan kustom"),
        hdr("Fitur Unggulan", HeadingLevel.HEADING_2),
        bullet("**Fully Responsive** — Tampil sempurna di desktop, tablet, dan mobile"),
        bullet("**Static Site Generation** — 25 dari 27 halaman di-generate saat build"),
        bullet("**SEO Teroptimasi** — Meta tags, Open Graph, sitemap.xml, robots.txt"),
        bullet("**JSON-LD Structured Data** — Organization, Product, NewsArticle, JobPosting"),
        bullet("**Sanity CMS** — Kelola semua konten secara mandiri tanpa coding"),
        bullet("**Contact Form API** — Formulir kontak terkirim via email (SMTP)"),
        bullet("**WhatsApp Integration** — Tombol floating chat langsung"),
        bullet("**Back to Top** — Navigasi cepat kembali ke atas halaman"),
        bullet("**Social Share** — Bagikan berita ke Facebook, Twitter, LinkedIn"),
        bullet("**Breadcrumbs** — Navigasi hierarki di setiap halaman"),
        bullet("**Lightbox Gallery** — Perbesar gambar sertifikat & foto galeri"),
        bullet("**Sanity Studio** — Dashboard CMS terproteksi di rute /studio"),

        // BAB 4
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("4", "Desain & Tema Visual"),
        para('Tema **"Modern Industrial & Elegan"** — memadukan kesan kokoh industri karet dengan tampilan profesional yang bersih dan modern.'),
        hdr("Palet Warna", HeadingLevel.HEADING_2),
        colorTable,
        hdr("Tipografi", HeadingLevel.HEADING_2),
        bullet("**Space Grotesk** — Headline & judul (modern, bold, industrial vibe)"),
        bullet("**Inter** — Body text (sangat terbaca di layar, optimal untuk teks panjang)"),
        hdr("Gaya Visual", HeadingLevel.HEADING_2),
        bullet("Gradient overlay hijau tua pada gambar latar"),
        bullet("Pattern grid/dot halus pada section background"),
        bullet("Tombol dengan efek hover: translate + shadow"),
        bullet("Kartu dengan border cream, hover shadow, dan efek scale"),
        bullet("Animasi smooth pada transisi (duration 300–700ms)"),

        // BAB 5
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("5", "Teknologi yang Digunakan"),
        bullet("**Next.js 16** — React Framework (App Router)"),
        bullet("**TypeScript** — Type safety & maintainability"),
        bullet("**Tailwind CSS v4** — Utility-first styling"),
        bullet("**Sanity CMS** — Headless content management"),
        bullet("**Vercel** — Hosting & deployment"),
        bullet("**Nodemailer** — Email service untuk contact form"),
        hdr("Arsitektur", HeadingLevel.HEADING_2),
        para("Website dibangun dengan **App Router** Next.js dan menggunakan **Static Site Generation (SSG)** untuk 25 dari 27 halaman. Hanya halaman Contact API dan Sanity Studio yang bersifat dinamis."),
        para("Semua konten — berita, produk, lowongan kerja, galeri, sertifikasi — dikelola melalui **Sanity CMS** dan di-fetch saat build time. Jika data Sanity kosong, website otomatis menggunakan data cadangan (fallback) sehingga tetap berjalan normal."),
        hdr("Optimasi", HeadingLevel.HEADING_2),
        bullet("**Image Optimization** — via Sanity CDN (WebP, quality 80%, responsive srcset)"),
        bullet("**Lazy Loading** — semua gambar loading=\"lazy\" kecuali hero"),
        bullet("**SEO** — Meta tags per halaman, Open Graph, sitemap.xml, robots.txt"),
        bullet("**Structured Data** — JSON-LD untuk Organization, Product, NewsArticle, JobPosting"),

        // BAB 6
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("6", "Sanity CMS — Panduan Penggunaan"),
        para("Sanity CMS adalah platform **headless content management** yang memungkinkan tim PT Sunan Rubber untuk mengupdate konten website secara mandiri **tanpa perlu menyentuh kode**."),
        hdr("Struktur Konten", HeadingLevel.HEADING_2),
        para("Terdapat 8 tipe konten yang bisa dikelola:"),
        stepCard(1, "Company Info", "Mengatur teks hero, deskripsi perusahaan, visi-misi, alamat, telepon, dan email. Muncul di Beranda, Tentang, dan Kontak."),
        stepCard(2, "Timeline Event", "Menambahkan momen sejarah perusahaan. Setiap event memiliki tahun, judul, deskripsi, dan gambar. Muncul di halaman Tentang."),
        stepCard(3, "Product", "Mengelola produk crumb rubber. Setiap produk memiliki nama, slug (URL), deskripsi, spesifikasi, dan gambar. Muncul di Beranda dan halaman detail produk."),
        stepCard(4, "News Article", "Menulis dan mempublikasikan berita. Setiap artikel memiliki judul, slug, kategori, tanggal, gambar, ringkasan, dan konten lengkap. Muncul di halaman News."),
        stepCard(5, "Job Listing", "Memasukkan lowongan pekerjaan baru. Setiap lowongan memiliki judul, lokasi, tipe, deskripsi, dan persyaratan. Muncul di halaman Karir."),
        stepCard(6, "Advantage", "Mengelola 6 poin keunggulan perusahaan. Setiap advantage memiliki judul, deskripsi, dan urutan tampilan. Muncul di halaman Beranda."),
        stepCard(7, "Certification", "Menambahkan sertifikasi mutu dan penghargaan. Setiap item memiliki judul, kategori, tahun, penerbit, deskripsi, dan gambar. Muncul di Sertifikasi dengan lightbox."),
        stepCard(8, "Gallery", "Mengelola foto kegiatan perusahaan. Setiap item memiliki judul, kategori, dan gambar. Muncul di Galeri dengan filter kategori."),
        hdr("Cara Mengupdate Konten", HeadingLevel.HEADING_2),
        numberedItem(1, "Login ke Sanity Studio di **/studio**"),
        numberedItem(2, "Pilih tipe konten yang ingin diubah (misal: **News Article**)"),
        numberedItem(3, "Klik **Create new** untuk membuat baru, atau klik judul yang ada untuk mengedit"),
        numberedItem(4, "Isi field yang tersedia — teks, gambar, kategori, dsb."),
        numberedItem(5, "Klik **Publish** untuk menyimpan dan menayangkan perubahan"),
        numberedItem(6, "Website akan otomatis terupdate setelah build ulang (trigger di Vercel)"),
        para("**Catatan:** Setelah publish di Sanity, perubahan akan terlihat di website setelah Vercel melakukan build ulang (biasanya 1–2 menit). Untuk trigger manual, bisa lakukan re-deploy dari dashboard Vercel."),

        // BAB 7
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("7", "Deployment & Hosting"),
        hdr("Platform Hosting", HeadingLevel.HEADING_2),
        para("Website di-hosting di **Vercel** (platform yang sama dengan Next.js — jaminan performa optimal). Paket Hobby (gratis) sudah cukup karena:"),
        bullet("25 dari 27 halaman bersifat **static** — tidak perlu server runtime"),
        bullet("Hanya 1 fungsi serverless (**/api/contact**) dengan pemakaian minimal"),
        bullet("Image optimization via Sanity CDN (bukan Vercel Image Optimization API)"),
        bullet("Bandwidth 100 GB/bulan — lebih dari cukup untuk profil perusahaan"),
        hdr("Domain", HeadingLevel.HEADING_2),
        para("Vercel menyediakan subdomain gratis ***.vercel.app**. Untuk domain kustom (misal: **sunanrubber.com**), Vercel menyediakan fitur DNS management gratis. Cukup beli domain dan arahkan nameserver ke Vercel."),
        hdr("Auto-Deployment", HeadingLevel.HEADING_2),
        para("Setelah terhubung dengan GitHub/GitLab, setiap push ke branch **main** akan otomatis menjalankan build dan deploy. Tidak perlu campur tangan manual."),

        // BAB 8
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("8", "Rincian Biaya"),
        hdr("Biaya Pengembangan (Satu Kali)", HeadingLevel.HEADING_2),
        costTable(
          ["Item", "Keterangan", "Biaya"],
          [
            ["Desain & Pengembangan Website", "10 halaman + 2 dynamic routes, responsive", "[Rp ...]"],
            ["Sanity CMS Integration", "8 content types, Studio, seed data, fallback", "[Rp ...]"],
            ["Contact Form API", "SMTP email integration", "[Rp ...]"],
            ["SEO & Performance", "Meta tags, JSON-LD, sitemap, image optimization", "[Rp ...]"],
            ["Deployment & Configuration", "Vercel setup, domain config, SMTP setup", "[Rp ...]"],
            ["TOTAL PENGEMBANGAN", "", "[Rp ...]"],
          ]
        ),
        hdr("Biaya Bulanan (Berulang)", HeadingLevel.HEADING_2),
        costTable(
          ["Item", "Keterangan", "Biaya"],
          [
            ["Vercel Hosting", "Paket Hobby (100 GB bandwidth, 600 min build)", "Gratis"],
            ["Sanity CMS", "Paket Free (100k requests, 1 GB assets)", "Gratis"],
            ["Domain (.com)", "Rata-rata Rp150.000–300.000/tahun", "±Rp20.000/bln"],
            ["SMTP Email", "Bisa pakai Gmail gratis atau SMTP hosting", "Gratis–Rp50.000"],
            ["Pemeliharaan & Support", "Update konten, backup, monitoring (opsional)", "[Rp .../bln]"],
          ]
        ),

        // BAB 9
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("9", "Dukungan & Pemeliharaan"),
        para("Setelah website selesai dan di-deploy, berikut layanan dukungan yang disediakan:"),
        bullet("**Pelatihan CMS** — Sesi 1-on-1 menjelaskan cara menggunakan Sanity Studio"),
        bullet("**Dokumentasi** — Panduan tertulis penggunaan CMS"),
        bullet("**Garansi Perbaikan** — Perbaikan bug dalam 30 hari pertama setelah deploy"),
        bullet("**Support via WhatsApp/Email** — Konsultasi ringan terkait website"),
        hdr("Opsi Pemeliharaan Berlangganan", HeadingLevel.HEADING_2),
        bullet("**Basic** — Monitoring uptime, backup konten, support email (1x8 jam)"),
        bullet("**Standard** — Basic + update konten berkala, penambahan halaman minor, support 2x8 jam"),
        bullet("**Premium** — Standard + prioritas response, maintenance rutin, optimasi performa"),

        // BAB 10
        new Paragraph({ children: [new PageBreak()] }),
        ...sectionLabel("10", "Penutup"),
        para("Website ini dibangun dengan pendekatan **modern, profesional, dan berkelanjutan**. Dengan Sanity CMS, tim PT Sunan Rubber memiliki kendali penuh atas konten website tanpa ketergantungan pada pengembang. Teknologi Next.js dan Vercel memastikan performa cepat, SEO optimal, dan biaya operasional minimal."),
        para("Kami percaya website ini akan menjadi aset digital yang berharga bagi PT Sunan Rubber dalam memperkuat citra perusahaan, menjangkau mitra bisnis baru, dan menyajikan informasi secara profesional kepada seluruh pemangku kepentingan."),

        // SIGN-OFF
        new Paragraph({ spacing: { before: 800 } }),
        new Paragraph({
          children: [new TextRun({ text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", size: 18, color: CREAM })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({ spacing: { before: 200 } }),
        new Paragraph({
          children: [new TextRun({ text: "PT Sunan Rubber  —  Proposal Website", size: 18, color: GREEN_DEEP, font: { name: "Space Grotesk" }, bold: true })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({ text: "Hormat kami,", size: 20, color: GRAPHITE_LIGHT })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 400 },
        }),
        new Paragraph({ spacing: { before: 300 } }),
        new Paragraph({
          children: [new TextRun({ text: "[Nama Anda]", size: 22, color: GRAPHITE, bold: true })],
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [new TextRun({ text: "[Nomor Telepon]  |  [Email]", size: 20, color: GRAPHITE_LIGHT })],
          alignment: AlignmentType.CENTER,
        }),
      ],
    },
  ],
})

// ====== GENERATE ======
const buffer = await Packer.toBuffer(doc)
fs.writeFileSync("Proposal_PT_Sunan_Rubber.docx", buffer)
console.log("✅ Proposal_PT_Sunan_Rubber.docx generated successfully")
