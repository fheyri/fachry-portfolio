import { FiGithub, FiLinkedin, FiInstagram, FiArrowUp } from 'react-icons/fi'
import { Link } from 'react-scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line py-6 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <span className="font-extrabold text-sm tracking-[-0.02em] text-fg">
            fachry<span className="text-mint">.</span>
          </span>

          {/* Copyright */}
          <p className="font-mono text-[11px] text-dimmer text-center">
            © {year} Fachry Ahmad.
          </p>

          {/* Socials + Back to top */}
          <div className="flex items-center gap-4">
            {[
              { icon: FiGithub, href: 'https://github.com/fheyri', label: 'GitHub' },
              { icon: FiLinkedin, href: 'https://www.linkedin.com/in/fachry-ahmad-bb79b03bb/', label: 'LinkedIn' },
              { icon: FiInstagram, href: 'https://instagram.com/ryfha.d', label: 'Instagram' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-dimmer hover:text-mint transition-colors duration-200"
              >
                <Icon size={14} />
              </a>
            ))}

            <span className="w-px h-3.5 bg-line" />

            <Link
              to="hero"
              smooth={true}
              duration={600}
              aria-label="Kembali ke atas"
              className="cursor-pointer text-dimmer hover:text-mint transition-colors duration-200"
            >
              <FiArrowUp size={14} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
