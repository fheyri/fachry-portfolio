import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiInstagram, FiArrowUpRight } from 'react-icons/fi'

const rolesByLang = {
  ID: [
    'Fullstack Web & Mobile',
    'DevOps & Server',
    'Jaringan & Fiber Optic',
    'Finance & Payroll',
    'Design & Editing',
  ],
  EN: [
    'Fullstack Web & Mobile',
    'DevOps & Server',
    'Networking & Fiber Optic',
    'Finance & Payroll',
    'Design & Editing',
  ],
}

const descByLang = {
  ID: 'Saya Fachry dari SMK Negeri 1 Cibinong jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA), aktif di organisasi Nevtik. Saya memiliki dasar di server dan jaringan, mencakup administrasi server, konfigurasi jaringan komputer, dan fiber optik, serta pengalaman di pengembangan perangkat lunak. Saat PKL di PT Solu Filantropi, saya mulai dari IoT (widget sensor di ThingsBoard), lalu mengembangkan aplikasi web dan mobile dengan Vue, Next.js, PHP, Golang, dan Flutter, termasuk memegang Dahana VMS sendiri. Saya juga bekerja paruh waktu di Cafe Terasia menghitung gaji dan lembur karyawan dari data absen dan izin dengan Excel, dan freelance sebagai wedding helper. Terbuka untuk berbagai bidang pekerjaan dan siap terus belajar.',
  EN: 'I am Fachry from SMK Negeri 1 Cibinong majoring in Network Information Systems and Applications (SIJA), active in the Nevtik organization. I have a foundation in servers and networking, covering server administration, computer network configuration, and fiber optics, along with experience in software development. During my internship at PT Solu Filantropi, I started with IoT (sensor widgets on ThingsBoard), then built web and mobile apps with Vue, Next.js, PHP, Golang, and Flutter, including maintaining Dahana VMS independently. I also work part-time at Cafe Terasia calculating employee salaries and overtime from attendance and leave records in Excel, and freelance as a wedding helper. Open to various fields and eager to keep learning.',
}

const socials = [
  { icon: FiGithub, href: 'https://github.com/fheyri', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/fachry-ahmad-bb79b03bb/', label: 'LinkedIn' },
  { icon: FiInstagram, href: 'https://instagram.com/ryfha.d', label: 'Instagram' },
]

export default function Hero({ lang = 'ID' }) {
  const roles = rolesByLang[lang] || rolesByLang.ID
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [underlineWidth, setUnderlineWidth] = useState(0)
  const roleTextRef = useRef(null)
  const cardRef = useRef(null)
  const tiltEnabled = useRef(false)

  // Reset typewriter cleanly if language changes
  useEffect(() => {
    setRoleIndex(0)
    setDeleting(false)
    setDisplayed('')
  }, [lang])

  // Disable only 3D tilt on touch devices or reduced-motion
  useEffect(() => {
    const noHover = window.matchMedia('(hover: none), (pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    tiltEnabled.current = !noHover && !reduced
  }, [])

  // Typewriter runs always (70ms type, 35ms delete, 1800ms pause)
  useEffect(() => {
    const current = roles[roleIndex % roles.length]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex, roles])

  // Measure typed role text accurately (including after webfont loads & resizes)
  useEffect(() => {
    const measure = () => {
      if (roleTextRef.current) {
        setUnderlineWidth(roleTextRef.current.getBoundingClientRect().width)
      }
    }
    measure()

    let ro
    if ('ResizeObserver' in window && roleTextRef.current) {
      ro = new ResizeObserver(measure)
      ro.observe(roleTextRef.current)
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure)
    }

    return () => {
      if (ro) ro.disconnect()
    }
  }, [displayed, lang])

  const handleCardMove = (e) => {
    if (!tiltEnabled.current || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    const x = px / rect.width - 0.5
    const y = py / rect.height - 0.5
    const rotateX = (-y * 10).toFixed(2)
    const rotateY = (x * 10).toFixed(2)
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(2.5deg)`
    cardRef.current.style.setProperty('--gx', `${px}px`)
    cardRef.current.style.setProperty('--gy', `${py}px`)
  }

  const handleCardLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(2.5deg)'
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-[112px] pb-16 lg:pt-[128px] lg:pb-24"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-10 items-center">
          {/* Left Column — Pure CSS Staggered Entrance (100ms intervals) */}
          <div>
            <p
              className="hero-enter font-mono text-xs tracking-[0.26em] uppercase text-dimmer mb-5"
              style={{ animationDelay: '0ms' }}
            >
              HALO, SAYA
            </p>

            <h1
              className="font-display font-extrabold tracking-[-0.035em] leading-[0.98] text-fg"
              style={{ fontSize: 'clamp(3rem, 7.2vw, 6rem)' }}
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-mask-line block" style={{ animationDelay: '100ms' }}>
                  Fachry
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-mask-line block" style={{ animationDelay: '200ms' }}>
                  Ahmad
                </span>
              </span>
            </h1>

            {/* Typewriter role with smooth width-tracking mint underline */}
            <div
              className="hero-enter mt-5 h-10 flex items-center"
              style={{ animationDelay: '300ms' }}
            >
              <div className="relative inline-flex items-center pb-1.5">
                <span
                  ref={roleTextRef}
                  className="text-lg md:text-xl font-semibold text-fg whitespace-nowrap"
                >
                  {displayed}
                </span>
                <span className="text-mint text-lg md:text-xl font-semibold ml-0.5 blink">|</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 h-[2px] w-[1px] bg-mint origin-left"
                  style={{
                    transform: `scaleX(${Math.max(12, underlineWidth)})`,
                    transition: 'transform 0.16s cubic-bezier(0.2, 0.7, 0.2, 1)',
                  }}
                />
              </div>
            </div>

            <p
              className="hero-enter text-dim text-base md:text-lg leading-relaxed max-w-xl mt-6"
              style={{ animationDelay: '400ms' }}
            >
              {descByLang[lang] || descByLang.ID}
            </p>

            {/* Social Icons */}
            <div
              className="hero-enter flex items-center gap-3 mt-8"
              style={{ animationDelay: '500ms' }}
            >
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="social-box"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Action Buttons — identical height */}
            <div
              className="hero-enter flex flex-wrap items-center gap-3.5 mt-8"
              style={{ animationDelay: '600ms' }}
            >
              <Link
                to="projects"
                smooth={true}
                duration={600}
                offset={-96}
                className="cta-shine group cursor-pointer inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-full border border-transparent bg-fg text-bg text-sm font-semibold hover:bg-mint transition-colors duration-250"
              >
                <span>Lihat Proyek</span>
                <FiArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </Link>
              <Link
                to="contact"
                smooth={true}
                duration={600}
                offset={-96}
                className="cursor-pointer inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-full border border-line text-fg text-sm font-medium hover:border-white/30 hover:bg-white/[0.04] transition-colors duration-250"
              >
                Kontak Saya
              </Link>
            </div>
          </div>

          {/* Right Column — Clean Tilted Photo Card (enters 8deg -> 2.5deg) */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="hero-card-enter relative w-full max-w-[350px] py-4"
              style={{ animationDelay: '200ms' }}
            >
              {/* Floating Chip 1 */}
              <div
                className="float-chip hidden sm:flex items-center gap-2 absolute -top-1 -left-6 z-20 px-3.5 py-2 rounded-full border border-line bg-[#111118]/90 backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-mint" />
                <span className="font-mono text-[11px] text-fg/85">Vue · Next.js · Golang</span>
              </div>

              {/* Photo Card (clean portrait without embedded text) */}
              <div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{
                  transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(2.5deg)',
                  transition: 'transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1)',
                  willChange: 'transform',
                }}
                className="hero-card-surface relative aspect-[4/5] w-full rounded-[22px] overflow-hidden border border-line bg-[#121218] shadow-[0_30px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04)]"
              >
                <img
                  src="/about.jpeg"
                  alt="Fachry Ahmad"
                  width="896"
                  height="1195"
                  className="w-full h-full object-cover object-center"
                />
                <div aria-hidden="true" className="hero-card-glare" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-fg font-bold text-lg leading-tight">Fachry Ahmad</p>
                  <p className="font-mono text-xs text-mint mt-1">Software Developer</p>
                </div>
              </div>

              {/* Floating Chip 2 */}
              <div
                className="float-chip hidden sm:flex items-center gap-2 absolute -bottom-1 -right-4 z-20 px-3.5 py-2 rounded-full border border-line bg-[#111118]/90 backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                style={{ animationDelay: '2.2s' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-iris" />
                <span className="font-mono text-[11px] text-fg/85">Flutter · ThingsBoard · Docker</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator (Desktop only) */}
      <div className="hidden lg:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-dimmer">
          scroll
        </span>
        <span className="w-px h-7 bg-gradient-to-b from-mint/70 to-transparent" />
      </div>
    </section>
  )
}
