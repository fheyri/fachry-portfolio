import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-scroll'

const navLinks = [
  { label: 'Beranda', to: 'hero' },
  { label: 'Tentang', to: 'about' },
  { label: 'Pengalaman', to: 'experience' },
  { label: 'Keahlian', to: 'skills' },
  { label: 'Proyek', to: 'projects' },
  { label: 'Kontak', to: 'contact' },
]

export default function Navbar({ lang = 'ID', setLang = () => {} }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const [indicator, setIndicator] = useState({ x: 0, w: 0, ready: false })
  const listRef = useRef(null)
  const itemRefs = useRef({})

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const updateIndicator = useCallback(() => {
    const container = listRef.current
    const activeEl = itemRefs.current[active]
    if (!container || !activeEl) return
    const cRect = container.getBoundingClientRect()
    const aRect = activeEl.getBoundingClientRect()
    const padX = 12
    const w = Math.max(12, aRect.width - padX * 2)
    const x = aRect.left - cRect.left + padX
    setIndicator({ x, w, ready: true })
  }, [active])

  useEffect(() => {
    updateIndicator()
    window.addEventListener('resize', updateIndicator, { passive: true })
    return () => window.removeEventListener('resize', updateIndicator)
  }, [updateIndicator])

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="max-w-5xl mx-auto">
        <nav
          aria-label="Navigasi utama"
          style={{
            transform: scrolled ? 'scale(0.97)' : 'scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1), background-color 0.35s ease, border-color 0.35s ease',
          }}
          className={`flex items-center justify-between px-4 md:px-5 py-2.5 rounded-full border backdrop-blur-xl ${
            scrolled || menuOpen
              ? 'bg-[#0c0c12]/92 border-white/20 shadow-[0_14px_44px_rgba(0,0,0,0.62)]'
              : 'bg-[#0e0e14]/65 border-line shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            className="font-display font-extrabold text-xl tracking-[-0.03em] text-fg pl-1 select-none"
          >
            fachry<span className="text-mint">.</span>
          </a>

          {/* Desktop Links with sliding underline */}
          <div ref={listRef} className="hidden md:flex items-center gap-1 relative">
            {navLinks.map((link) => (
              <span
                key={link.to}
                ref={(el) => {
                  itemRefs.current[link.to] = el
                }}
                className="inline-flex"
              >
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  duration={600}
                  offset={-96}
                  onSetActive={() => setActive(link.to)}
                  onClick={() => setActive(link.to)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors duration-200 ${
                    active === link.to
                      ? 'bg-white/[0.08] text-fg'
                      : 'text-dim hover:text-fg hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </Link>
              </span>
            ))}

            {/* Sliding active underline (transform-only) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-[1px] bg-mint rounded-full origin-left"
              style={{
                opacity: indicator.ready ? 1 : 0,
                transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.w})`,
                transition: 'transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.25s ease',
              }}
            />
          </div>

          {/* Right: ID/EN pill + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Bahasa"
              className="flex items-center p-0.5 rounded-full border border-line bg-white/[0.03] font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLang('ID')}
                className={`px-2 py-1 rounded-full transition-colors ${
                  lang === 'ID' ? 'bg-white/15 text-fg' : 'text-dimmer hover:text-fg'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('EN')}
                className={`px-2 py-1 rounded-full transition-colors ${
                  lang === 'EN' ? 'bg-white/15 text-fg' : 'text-dimmer hover:text-fg'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="md:hidden w-9 h-9 rounded-full border border-line flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span
                className={`block w-4 h-0.5 bg-fg transition-transform duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[4px]' : ''
                }`}
              />
              <span
                className={`block w-4 h-0.5 bg-fg transition-transform duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[4px]' : ''
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-80 opacity-100 mt-2' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="rounded-2xl border border-line bg-[#0e0e14]/95 backdrop-blur-xl p-3 flex flex-col gap-1 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                spy={true}
                smooth={true}
                duration={600}
                offset={-96}
                onSetActive={() => setActive(link.to)}
                onClick={() => {
                  setActive(link.to)
                  setMenuOpen(false)
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                  active === link.to
                    ? 'bg-white/[0.08] text-fg'
                    : 'text-dim hover:text-fg hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
