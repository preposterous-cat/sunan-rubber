import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

function getTransporter() {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT) || 587
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const from = process.env.SMTP_FROM || user

  if (!host || !user || !pass) return null

  return {
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
    from,
  }
}

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nama, email, dan pesan wajib diisi" },
        { status: 400 }
      )
    }

    const smtp = getTransporter()
    const targetEmail = process.env.CONTACT_TARGET || process.env.SMTP_USER || "sunan@mdp.net.id"

    if (smtp) {
      await smtp.transporter.sendMail({
        from: smtp.from,
        to: targetEmail,
        replyTo: email,
        subject: subject || `Pesan dari ${name} — via Website PT Sunan Rubber`,
        text: `Nama: ${name}\nEmail: ${email}\nSubjek: ${subject || "-"}\n\nPesan:\n${message}`,
        html: `
          <h3>Pesan Baru dari Website</h3>
          <table style="border-collapse:collapse;width:100%">
            <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Nama</td><td style="padding:8px">${name}</td></tr>
            <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Email</td><td style="padding:8px">${email}</td></tr>
            <tr><td style="padding:8px;background:#f5f5f5;font-weight:bold">Subjek</td><td style="padding:8px">${subject || "-"}</td></tr>
          </table>
          <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
          <p style="white-space:pre-wrap">${message}</p>
        `,
      })
    } else {
      console.log("SMTP not configured, logging contact form submission:")
      console.log({ name, email, subject, message })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Gagal mengirim pesan. Silakan coba lagi atau hubungi kami langsung." },
      { status: 500 }
    )
  }
}
