import { useState } from 'react'
import { FiArrowUpRight, FiCheck } from 'react-icons/fi'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) return

    setStatus('loading')

    const phoneNumber = "628997440330" // nomor WA kamu

    const text = encodeURIComponent(
      `Halo, saya ${form.name}\nEmail: ${form.email}\n\nPesan:\n${form.message}`
    )

    const url = `https://wa.me/${phoneNumber}?text=${text}`

    // buka WhatsApp
    window.open(url, '_blank')

    // kasih feedback UI
    setStatus('success')
    setForm({ name: '', email: '', message: '' })

    setTimeout(() => setStatus(null), 3000)
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="reveal mb-12">
          <p className="sec-label">05 — Kontak</p>
          <h2 className="sec-title">
            Mari <span className="accent-word accent-word-rosy">Terhubung</span>
          </h2>
          <p className="text-dim text-sm md:text-base mt-3 max-w-md">
            Kirim pesan langsung ke WhatsApp saya
          </p>
        </div>

        {/* Terminal-style Panel */}
        <div
          className="reveal rounded-[16px] overflow-hidden bg-[#0c0c12]/90 backdrop-blur-md"
          style={{
            border: '1px solid rgba(255, 78, 107, 0.28)',
            boxShadow: '0 0 70px rgba(255, 78, 107, 0.11), 0 24px 64px rgba(0, 0, 0, 0.55)',
          }}
        >
          {/* Terminal Top Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-line bg-white/[0.02]">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-rosy">
              <span className="live-beacon text-rosy w-2 h-2 rounded-full bg-rosy" />
              <span>STATUS: ONLINE</span>
            </div>
          </div>

          {/* 2 Columns Inside Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line">
            {/* Left — Contact List */}
            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-fg mb-6">Hubungi Saya</h3>

                <div className="border-t border-line divide-y divide-line">
                  <a
                    href="mailto:fachriahmadayi321@gmail.com"
                    className="group block py-5"
                  >
                    <span className="mono-label block mb-1.5">Email</span>
                    <span className="text-sm sm:text-base font-bold text-fg group-hover:text-mint transition-colors break-all">
                      fachriahmadayi321@gmail.com
                    </span>
                  </a>

                  <a
                    href="https://wa.me/628997440330"
                    target="_blank"
                    rel="noreferrer"
                    className="group block py-5"
                  >
                    <span className="mono-label block mb-1.5">WhatsApp</span>
                    <span className="text-sm sm:text-base font-bold text-fg group-hover:text-mint transition-colors">
                      +62 899 7440 330
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mono-label block mb-2">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nama"
                    className="term-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mono-label block mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="term-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="mono-label block mb-2">
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Pesan..."
                    className="term-input resize-none"
                  />
                </div>

                {status === 'success' && (
                  <div className="flex items-center gap-2 text-mint font-mono text-xs">
                    <FiCheck size={14} /> Membuka WhatsApp...
                  </div>
                )}

                <button
                  type="submit"
                  className="cta-shine group w-full py-3.5 px-5 rounded-[10px] bg-rosy text-white font-mono text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>Kirim ke WhatsApp</span>
                  <FiArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
