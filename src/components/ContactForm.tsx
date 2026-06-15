"use client"

import { useState, FormEvent } from "react"

export default function ContactForm({ companyEmail }: { companyEmail: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")
    setErrorMsg("")

    const form = e.currentTarget
    const name = (form.elements.namedItem("name") as HTMLInputElement).value
    const email = (form.elements.namedItem("email") as HTMLInputElement).value
    const subject = (form.elements.namedItem("subject") as HTMLInputElement).value
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Gagal mengirim pesan")
      }

      setStatus("success")
      form.reset()
    } catch (err) {
      setStatus("error")
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan. Silakan coba lagi.")
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-green-deep/10 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-lg font-bold text-graphite mb-2">Pesan Terkirim!</h3>
        <p className="text-sm text-graphite/70 mb-6">
          Terima kasih, {companyEmail} akan membalas pesan Anda segera.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-green-deep font-medium hover:underline underline-offset-4"
        >
          Kirim Pesan Lain
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-graphite-light mb-1.5 tracking-wider uppercase">
            Nama Lengkap
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            disabled={status === "loading"}
            placeholder="Masukkan nama Anda"
            className="w-full px-4 py-3 rounded-xl border border-cream bg-off-white text-sm text-graphite placeholder:text-graphite-lighter focus:outline-none focus:ring-2 focus:ring-green-deep/20 focus:border-green-deep transition-all disabled:opacity-50"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-graphite-light mb-1.5 tracking-wider uppercase">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={status === "loading"}
            placeholder="Masukkan email Anda"
            className="w-full px-4 py-3 rounded-xl border border-cream bg-off-white text-sm text-graphite placeholder:text-graphite-lighter focus:outline-none focus:ring-2 focus:ring-green-deep/20 focus:border-green-deep transition-all disabled:opacity-50"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="block text-xs font-medium text-graphite-light mb-1.5 tracking-wider uppercase">
          Subjek
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          disabled={status === "loading"}
          placeholder="Subjek pesan"
          className="w-full px-4 py-3 rounded-xl border border-cream bg-off-white text-sm text-graphite placeholder:text-graphite-lighter focus:outline-none focus:ring-2 focus:ring-green-deep/20 focus:border-green-deep transition-all disabled:opacity-50"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs font-medium text-graphite-light mb-1.5 tracking-wider uppercase">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          disabled={status === "loading"}
          placeholder="Tulis pesan Anda di sini..."
          className="w-full px-4 py-3 rounded-xl border border-cream bg-off-white text-sm text-graphite placeholder:text-graphite-lighter focus:outline-none focus:ring-2 focus:ring-green-deep/20 focus:border-green-deep transition-all disabled:opacity-50 resize-none"
        />
      </div>

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-green-deep text-off-white py-3.5 rounded-xl font-heading font-semibold text-sm tracking-wide hover:bg-green-moss transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === "loading" ? (
          <>
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Mengirim...
          </>
        ) : (
          "Kirim Pesan"
        )}
      </button>
    </form>
  )
}
