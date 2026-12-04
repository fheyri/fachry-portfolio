import { useEffect, useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [lang, setLang] = useState('ID')

  // Reveal on scroll (once per element) using data-revealed so React re-renders/HMR never strip visibility.
  // Fallback: if IntersectionObserver is unavailable, reveal-ready is never added so content stays visible.
  useEffect(() => {
    const root = document.documentElement
    if (!('IntersectionObserver' in window)) return

    root.classList.add('reveal-ready')

    const observed = new WeakSet()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const isRepeat = entry.target.getAttribute('data-repeat') === 'true'
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true')
            if (!isRepeat) observer.unobserve(entry.target)
          } else if (isRepeat) {
            entry.target.removeAttribute('data-revealed')
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
    )

    const scan = () => {
      document.querySelectorAll('.reveal:not([data-revealed="true"])').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.setAttribute('data-revealed', 'true')
          return
        }
        if (!observed.has(el)) {
          observed.add(el)
          observer.observe(el)
        }
      })
    }

    scan()

    const mutationObserver = new MutationObserver(() => scan())
    const appRoot = document.getElementById('root')
    if (appRoot) {
      mutationObserver.observe(appRoot, { childList: true, subtree: true })
    }

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [lang])

  return (
    <>
      {/* Drifting Background Blobs */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-purple" />
        <div className="aurora-blob aurora-blob-teal" />
      </div>
      <div className="noise"></div>

      <div className="relative z-10 text-fg font-sans overflow-x-hidden">
        <Navbar lang={lang} setLang={setLang} />
        <Hero lang={lang} />
        <About lang={lang} />
        <Experience />
        <Skills lang={lang} />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App
