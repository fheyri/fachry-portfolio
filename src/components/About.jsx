import { useEffect, useRef, useState } from 'react'
import { FiDownload } from 'react-icons/fi'

// Local official brand icons
import antigravityIcon from '../assets/icons/antigravity.png'
import photoshopIcon from '../assets/icons/photoshop.png'
import capcutIcon from '../assets/icons/capcut.png'
import excelIcon from '../assets/icons/excel.png'
import vscodeIcon from '../assets/icons/vscode.png'

const stats = [
  { target: 9, suffix: '+', label: 'proyek industri & sekolah' },
  { target: 3, suffix: '+', label: 'pengalaman kerja' },
  { target: 9, suffix: '+', label: 'sertifikat & penghargaan' },
]

const softwareList = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    fullName: 'Antigravity',
    icon: antigravityIcon,
    bg: '#121317',
    brandColor: '#7480ff',
    shadow: 'rgba(116, 128, 255, 0.52)',
    imgClass: 'w-full h-full object-cover sig-antigravity',
    floatDur: '4.2s',
    floatDelay: '-1.1s',
  },
  {
    id: 'figma',
    name: 'Figma',
    fullName: 'Figma',
    bg: '#1e1e1e',
    brandColor: '#a259ff',
    shadow: 'rgba(162, 89, 255, 0.5)',
    floatDur: '5s',
    floatDelay: '-2.8s',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    fullName: 'Adobe Photoshop',
    icon: photoshopIcon,
    bg: '#02203a',
    brandColor: '#31a8ff',
    shadow: 'rgba(49, 168, 255, 0.55)',
    imgClass: 'w-full h-full object-cover sig-photoshop',
    floatDur: '4.6s',
    floatDelay: '-0.7s',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    fullName: 'CapCut',
    icon: capcutIcon,
    bg: '#000000',
    brandColor: '#ffffff',
    shadow: 'rgba(255, 255, 255, 0.34)',
    imgClass: 'w-11 h-11 object-contain invert sig-capcut',
    floatDur: '5.4s',
    floatDelay: '-3.6s',
  },
  {
    id: 'excel',
    name: 'Excel',
    fullName: 'Microsoft Excel',
    icon: excelIcon,
    bg: '#ffffff',
    brandColor: '#1d6f42',
    shadow: 'rgba(29, 111, 66, 0.65)',
    imgClass: 'w-11 h-11 object-contain sig-excel',
    floatDur: '4.8s',
    floatDelay: '-1.9s',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    fullName: 'Visual Studio Code',
    icon: vscodeIcon,
    bg: '#ffffff',
    brandColor: '#0078d4',
    shadow: 'rgba(0, 120, 212, 0.58)',
    imgClass: 'w-10 h-10 object-contain sig-vscode',
    floatDur: '5.2s',
    floatDelay: '-4.2s',
  },
]

function FigmaLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 57" width="24" height="36" fill="none" aria-hidden="true">
      <path className="figma-p3" d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path className="figma-p5" d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
      <path className="figma-p2" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path className="figma-p1" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path className="figma-p4" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  )
}

const labelsByLang = {
  ID: {
    hello: 'HALO, SAYA',
    section: '01 — TENTANG',
    software: 'SOFTWARE YANG DIPAKAI',
    education: 'PENDIDIKAN',
    experience: 'PENGALAMAN',
    language: 'BAHASA',
    eduPeriod: '2023 – lulus 2027',
    langText: 'Indonesia (aktif), Inggris (pasif)',
    expRows: [
      { place: 'PT Solu Filantropi', detail: 'Software Developer · Agustus 2026–sekarang' },
      { place: 'PT Solu Filantropi', detail: 'IoT Software · Mei–Juli 2026' },
      { place: 'Cafe Terasia', detail: 'Staf Administrasi Payroll (paruh waktu) · Maret 2026–sekarang' },
    ],
    tabListLabel: 'Bidang keahlian',
    tabs: [
      {
        id: 'development',
        label: 'Development',
        desc: 'Saya membangun aplikasi web, mobile, dan IoT, dari antarmuka sampai API dan database.',
        items: [
          'Terlibat di enam proyek PT Solu Filantropi: Dahana VMS, Smart Patrol, Saras, Gracia, Lipmance, dan Mobsen.',
          'Memegang Dahana VMS sendiri, termasuk menangani perbaikan bug langsung dari pengguna.',
          'Stack: Vue, Next.js, PHP, Golang, Flutter (Dart), dan PostgreSQL.',
          'Membuat widget sensor (suhu, air, getaran) dan rule chain di ThingsBoard.',
        ],
      },
      {
        id: 'server',
        label: 'Server',
        desc: 'Saya terbiasa menyiapkan dan mengelola server Ubuntu, dari instalasi dan layanan web sampai menjalankan aplikasi dengan Docker.',
        items: [
          'Instalasi Ubuntu Server, manajemen user dan permission, serta akses jarak jauh lewat SSH.',
          'Web server Apache dan Nginx (HTTP/HTTPS) dan file server Samba.',
          'Virtualisasi dengan VirtualBox dan Proxmox, serta aplikasi dalam container Docker.',
          'Database server MySQL dan PostgreSQL.',
        ],
      },
      {
        id: 'jaringan',
        label: 'Jaringan',
        desc: 'Latar belakang saya di Sistem Informasi Jaringan dan Aplikasi, dengan praktik langsung mengonfigurasi router MikroTik, layanan jaringan, dan fiber optik.',
        items: [
          'Router MikroTik lewat Winbox: IP address, DHCP server, routing statis, NAT, dan firewall filter.',
          'Hotspot, manajemen bandwidth (simple queue dan queue tree), VLAN, dan VPN.',
          'Load balancing dan failover dua ISP.',
          'DNS server (Bind9) dan firewall UFW/iptables di Ubuntu.',
          'Juara 2 Network Cabling, NEVCAMP 1.0 (2025), dan mengikuti kelas fiber optik.',
        ],
      },
      {
        id: 'finance',
        label: 'Finance',
        desc: 'Saya terbiasa mengolah data kehadiran menjadi perhitungan gaji dan lembur yang rapi.',
        items: [
          'Di Cafe Terasia, setiap malam menghitung gaji dan lembur karyawan dari data absen dan izin memakai Excel.',
          'Mengerjakan fitur cuti dan pencarian payroll pada aplikasi Mobsen.',
        ],
      },
    ],
  },
  EN: {
    hello: 'HELLO, I AM',
    section: '01 — ABOUT',
    software: 'SOFTWARE I USE',
    education: 'EDUCATION',
    experience: 'EXPERIENCE',
    language: 'LANGUAGES',
    eduPeriod: '2023 – graduating 2027',
    langText: 'Indonesian (active), English (passive)',
    expRows: [
      { place: 'PT Solu Filantropi', detail: 'Software Developer · Aug 2026–present' },
      { place: 'PT Solu Filantropi', detail: 'IoT Software · May–Jul 2026' },
      { place: 'Cafe Terasia', detail: 'Payroll Admin Staff (part-time) · Mar 2026–present' },
    ],
    tabListLabel: 'Focus areas',
    tabs: [
      {
        id: 'development',
        label: 'Development',
        desc: 'I build web, mobile, and IoT applications, from user interfaces to APIs and databases.',
        items: [
          'Contributed to six projects at PT Solu Filantropi: Dahana VMS, Smart Patrol, Saras, Gracia, Lipmance, and Mobsen.',
          'Maintained Dahana VMS independently, including handling bug fixes directly from users.',
          'Stack: Vue, Next.js, PHP, Golang, Flutter (Dart), and PostgreSQL.',
          'Built sensor widgets (temperature, water, vibration) and rule chains in ThingsBoard.',
        ],
      },
      {
        id: 'server',
        label: 'Server',
        desc: 'I am experienced in setting up and managing Ubuntu servers, from OS installation and web services to running apps with Docker.',
        items: [
          'Ubuntu Server installation, user and permission management, and remote administration over SSH.',
          'Apache and Nginx web servers (HTTP/HTTPS) and Samba file sharing.',
          'Virtualization with VirtualBox and Proxmox, plus containerized apps in Docker.',
          'MySQL and PostgreSQL database server administration.',
        ],
      },
      {
        id: 'jaringan',
        label: 'Networking',
        desc: 'My academic background is in Network Information Systems and Applications, with hands-on practice configuring MikroTik routers, network services, and fiber optics.',
        items: [
          'MikroTik configuration via Winbox: IP addressing, DHCP server, static routing, NAT, and firewall filtering.',
          'Hotspot setup, bandwidth management (simple queue and queue tree), VLANs, and VPNs.',
          'Dual-ISP load balancing and failover.',
          'DNS server (Bind9) and UFW/iptables firewall rules on Ubuntu.',
          '2nd Place in Network Cabling at NEVCAMP 1.0 (2025), and completed fiber optic training.',
        ],
      },
      {
        id: 'finance',
        label: 'Finance',
        desc: 'I routinely process attendance records into structured payroll and overtime calculations.',
        items: [
          'At Cafe Terasia, I calculate employee wages and overtime every evening from attendance and leave records using Excel.',
          'Built leave management and payroll search features in the Mobsen application.',
        ],
      },
    ],
  },
}

export default function About({ lang = 'ID' }) {
  const t = labelsByLang[lang] || labelsByLang.ID
  const statsRef = useRef(null)
  const [counts, setCounts] = useState(stats.map((s) => s.target))
  const [squishIdx, setSquishIdx] = useState(null)
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [activeTab, setActiveTab] = useState('development')
  const [displayedTab, setDisplayedTab] = useState('development')
  const [tabDir, setTabDir] = useState(1)
  const [panelPhase, setPanelPhase] = useState('idle') // 'idle' | 'exiting' | 'prep' | 'entering'
  const [hasSwitched, setHasSwitched] = useState(false)
  const [pillStyle, setPillStyle] = useState({ x: 0, w: 0, ready: false })
  const tabListRef = useRef(null)
  const tabRefs = useRef({})
  const tabTimerRef = useRef(null)
  const tabRafRef = useRef(null)
  const animatedRef = useRef(false)
  const tiltAllowedRef = useRef(false)

  const clearTabTimers = () => {
    if (tabTimerRef.current) {
      clearTimeout(tabTimerRef.current)
      tabTimerRef.current = null
    }
    if (tabRafRef.current) {
      cancelAnimationFrame(tabRafRef.current)
      tabRafRef.current = null
    }
  }

  useEffect(() => () => clearTabTimers(), [])

  const selectTab = (nextId) => {
    if (nextId === activeTab) return
    clearTabTimers()
    const prevIdx = t.tabs.findIndex((tb) => tb.id === activeTab)
    const nextIdx = t.tabs.findIndex((tb) => tb.id === nextId)
    if (prevIdx !== -1 && nextIdx !== -1) {
      setTabDir(nextIdx > prevIdx ? 1 : -1)
    }
    setHasSwitched(true)
    setActiveTab(nextId)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplayedTab(nextId)
      setPanelPhase('prep')
      tabRafRef.current = requestAnimationFrame(() => {
        tabRafRef.current = requestAnimationFrame(() => {
          setPanelPhase('entering')
        })
      })
      return
    }

    // Phase 1: visible directional exit (150ms)
    setPanelPhase('exiting')
    tabTimerRef.current = setTimeout(() => {
      setDisplayedTab(nextId)
      setPanelPhase('prep')
      tabRafRef.current = requestAnimationFrame(() => {
        tabRafRef.current = requestAnimationFrame(() => {
          setPanelPhase('entering')
        })
      })
    }, 150)
  }

  useEffect(() => {
    const updatePill = () => {
      const list = tabListRef.current
      const btn = tabRefs.current[activeTab]
      if (!list || !btn) return
      setPillStyle({
        x: btn.offsetLeft,
        w: btn.offsetWidth,
        ready: true,
      })
    }
    updatePill()
    window.addEventListener('resize', updatePill, { passive: true })
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updatePill)
    }
    return () => window.removeEventListener('resize', updatePill)
  }, [activeTab, lang])

  const handleTabKeyDown = (e, idx) => {
    const tabs = t.tabs
    let nextIdx = null
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = tabs.length - 1
    if (nextIdx === null) return
    e.preventDefault()
    const nextTab = tabs[nextIdx]
    selectTab(nextTab.id)
    tabRefs.current[nextTab.id]?.focus()
  }

  const currentTabData = t.tabs.find((tb) => tb.id === displayedTab) || t.tabs[0]

  useEffect(() => {
    const noHover = window.matchMedia('(hover: none), (pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    tiltAllowedRef.current = !noHover && !reduced
  }, [])

  const handleIconMove = (e) => {
    if (!tiltAllowedRef.current) return
    const box = e.currentTarget.querySelector('.soft-icon-box')
    if (!box) return
    const rect = box.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    const rx = (-y * 24).toFixed(2)
    const ry = (x * 24).toFixed(2)
    box.style.setProperty('--rx', `${rx}deg`)
    box.style.setProperty('--ry', `${ry}deg`)
  }

  const handleIconLeave = (e) => {
    const box = e.currentTarget.querySelector('.soft-icon-box')
    if (!box) return
    box.style.setProperty('--rx', '0deg')
    box.style.setProperty('--ry', '0deg')
  }

  const triggerSquish = (idx) => {
    setSquishIdx(null)
    requestAnimationFrame(() => setSquishIdx(idx))
  }

  useEffect(() => {
    const el = statsRef.current
    if (!el || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animatedRef.current) return
        animatedRef.current = true
        observer.unobserve(el)

        const duration = 1200
        const start = performance.now()

        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCounts(stats.map((s) => Math.round(s.target * eased)))
          if (progress < 1) {
            requestAnimationFrame(tick)
          } else {
            setCounts(stats.map((s) => s.target))
          }
        }

        setCounts(stats.map(() => 0))
        requestAnimationFrame(tick)
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Left — Straight Full-Height Profile Photo with Pulsing Glow */}
          <div className="reveal flex flex-col items-center">
            <div className="text-center mb-6">
              <p className="font-mono text-xs tracking-[0.26em] uppercase text-dimmer">
                {t.hello}
              </p>
              <p className="font-display font-extrabold uppercase tracking-[0.18em] text-fg text-lg sm:text-xl mt-1.5">
                FACHRY AHMAD
              </p>
            </div>

            <div className="relative w-full max-w-[440px] flex justify-center">
              {/* Large pulsing radial glow behind portrait */}
              <div
                aria-hidden="true"
                className="about-glow absolute inset-6 rounded-full pointer-events-none"
              />

              {/* Straight borderless photo with bottom fade mask */}
              <div className="about-portrait relative z-10 w-full h-[58vh] max-h-[70vh] lg:h-[620px] lg:max-h-none overflow-hidden">
                <img
                  src="/fachry-about.jpg"
                  alt="Fachry Ahmad"
                  width="576"
                  height="1024"
                  loading="lazy"
                  className="w-full h-full object-cover object-top block"
                />
              </div>
            </div>

            {/* Software I Use — 6 brand icons right below About photo */}
            <div data-repeat="true" className="reveal w-full max-w-[440px] border-t border-line pt-6 mt-8">
              <p className="mono-label text-center mb-10">{t.software}</p>

              <div className="grid grid-cols-3 gap-x-4 gap-y-5 justify-items-center">
                {softwareList.map((app, idx) => {
                  const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1
                  return (
                  <div
                    key={app.name}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseMove={handleIconMove}
                    onMouseLeave={(e) => {
                      setHoveredIdx(null)
                      handleIconLeave(e)
                    }}
                    onClick={() => triggerSquish(idx)}
                    className={`soft-icon-wrap relative flex flex-col items-center gap-2 group cursor-pointer select-none ${
                      isNeighbor ? 'is-neighbor' : ''
                    }`}
                    style={{ '--i': idx, '--brand-shadow': app.shadow, '--brand-color': app.brandColor }}
                  >
                    {/* Hover tooltip */}
                    <span
                      role="tooltip"
                      className="soft-tooltip absolute -top-9 left-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#12121a] border border-line font-mono text-[10px] text-fg z-20 shadow-lg"
                    >
                      {app.fullName}
                    </span>

                    <div className="soft-icon-enter">
                      <div
                        className="soft-icon-float"
                        style={{
                          '--float-dur': app.floatDur,
                          '--float-delay': app.floatDelay,
                        }}
                      >
                        <div
                          onAnimationEnd={() => {
                            if (squishIdx === idx) setSquishIdx(null)
                          }}
                          className={`soft-icon-squish ${squishIdx === idx ? 'is-squishing' : ''}`}
                        >
                          <div aria-hidden="true" className="soft-icon-halo" />
                          <div aria-hidden="true" className="soft-icon-ripple" />
                          <div
                            className="soft-icon-box"
                            style={{ backgroundColor: app.bg }}
                            title={app.fullName}
                          >
                            {app.id === 'figma' ? (
                              <FigmaLogo />
                            ) : (
                              <img
                                src={app.icon}
                                alt={app.fullName}
                                width="44"
                                height="44"
                                loading="lazy"
                                className={app.imgClass}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <span className="soft-icon-name font-mono text-[10px] text-dimmer group-hover:text-fg transition-colors text-center">
                      {app.name}
                    </span>
                  </div>
                )})}
              </div>
            </div>
          </div>

          {/* Right — Editorial Profile Content */}
          <div className="min-w-0">
            <div className="reveal mb-8">
              <p className="sec-label">{t.section}</p>
              <h2 className="sec-title">
                Membangun Solusi Web, Mobile, IoT &amp;{' '}
                <span className="accent-word">DevOps</span>
              </h2>
            </div>

            <div className="reveal mb-9">
              <p className="text-lg md:text-xl text-fg font-medium leading-relaxed mb-5">
                Software Developer dengan keahlian frontend, backend, mobile, IoT, hingga server dan DevOps.
              </p>

              <p className="text-dim text-[15px] md:text-base leading-relaxed mb-6">
                Saya adalah Software Developer yang mengerjakan aplikasi web, mobile, dan IoT menggunakan
                Vue, Next.js, PHP, Golang, Flutter (Dart), PostgreSQL, ThingsBoard, serta Linux, Docker, DNS, dan SSH untuk sisi server.
                Saat ini saya menempuh pendidikan di SMK Negeri 1 Cibinong jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA).
              </p>

              {/* Interactive 4-Tab Panel */}
              <div>
                <div
                  ref={tabListRef}
                  role="tablist"
                  aria-label={t.tabListLabel}
                  className="relative inline-flex max-w-full items-center gap-1 overflow-x-auto p-1 rounded-full border border-line bg-white/[0.02] mb-4"
                >
                  {/* Single sliding pill indicator (300ms ease-out; static on initial load) */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-fg motion-reduce:!transition-none ${
                      hasSwitched ? 'transition-[transform,width] duration-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)]' : 'transition-none'
                    }`}
                    style={{
                      opacity: pillStyle.ready ? 1 : 0,
                      width: `${pillStyle.w}px`,
                      transform: `translate3d(${pillStyle.x}px, 0, 0)`,
                    }}
                  />

                  {t.tabs.map((tab, idx) => {
                    const isSelected = activeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        ref={(el) => {
                          tabRefs.current[tab.id] = el
                        }}
                        type="button"
                        role="tab"
                        id={`about-tab-${tab.id}`}
                        aria-selected={isSelected}
                        aria-controls={`about-panel-${activeTab}`}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => selectTab(tab.id)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                        className={`relative z-10 px-4 py-1.5 rounded-full text-xs whitespace-nowrap shrink-0 transition-colors duration-[260ms] ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
                          isSelected
                            ? 'text-bg font-semibold'
                            : 'text-dim font-medium hover:text-fg'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                {/* Stacked Grid: invisible sizers lock height to tallest tab, single live panel animates cleanly */}
                <div className="overflow-hidden grid border border-line rounded-2xl bg-white/[0.02] p-5 sm:p-6">
                  {t.tabs.map((tab) => (
                    <div
                      key={`sizer-${tab.id}`}
                      aria-hidden="true"
                      className="col-start-1 row-start-1 invisible pointer-events-none select-none"
                    >
                      <p className="text-fg text-[15px] leading-relaxed font-medium mb-4">
                        {tab.desc}
                      </p>
                      <ul className="space-y-2.5 text-dim text-sm leading-relaxed">
                        {tab.items.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="w-3 h-[1.5px] bg-mint mt-2.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div
                    role="tabpanel"
                    id={`about-panel-${activeTab}`}
                    aria-labelledby={`about-tab-${activeTab}`}
                    tabIndex={0}
                    className="col-start-1 row-start-1 focus-visible:outline-none"
                  >
                    <p
                      className={`text-fg text-[15px] leading-relaxed font-medium mb-4 ${
                        panelPhase === 'exiting'
                          ? `opacity-0 ${tabDir >= 0 ? '-translate-x-4' : 'translate-x-4'} -translate-y-1.5 transition-[opacity,transform] duration-[150ms] ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:transition-opacity`
                          : panelPhase === 'prep'
                          ? `opacity-0 ${tabDir >= 0 ? 'translate-x-5' : '-translate-x-5'} translate-y-2 transition-none motion-reduce:translate-x-0 motion-reduce:translate-y-0`
                          : panelPhase === 'entering'
                          ? 'opacity-100 translate-x-0 translate-y-0 transition-[opacity,transform] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity motion-reduce:duration-[150ms]'
                          : 'opacity-100 translate-x-0 translate-y-0'
                      }`}
                    >
                      {currentTabData.desc}
                    </p>

                    <ul className="space-y-2.5 text-dim text-sm leading-relaxed">
                      {currentTabData.items.map((item, itemIdx) => (
                        <li
                          key={item}
                          style={{
                            transitionDelay: panelPhase === 'entering' ? `${(itemIdx + 1) * 60}ms` : '0ms',
                          }}
                          className={`flex items-start gap-3 motion-reduce:!delay-0 ${
                            panelPhase === 'exiting'
                              ? `opacity-0 ${tabDir >= 0 ? '-translate-x-4' : 'translate-x-4'} -translate-y-1 transition-[opacity,transform] duration-[150ms] ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:transition-opacity`
                              : panelPhase === 'prep'
                              ? `opacity-0 ${tabDir >= 0 ? 'translate-x-6' : '-translate-x-6'} transition-none motion-reduce:translate-x-0`
                              : panelPhase === 'entering'
                              ? 'opacity-100 translate-x-0 transition-[opacity,transform] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity motion-reduce:duration-[150ms]'
                              : 'opacity-100 translate-x-0'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              transitionDelay: panelPhase === 'entering' ? `${(itemIdx + 1) * 60 + 80}ms` : '0ms',
                            }}
                            className={`w-3 h-[1.5px] bg-mint mt-2.5 shrink-0 origin-left transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
                              panelPhase === 'prep' || panelPhase === 'exiting' ? 'scale-x-0' : 'scale-x-100'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Education & Experience — 2 columns, thin top border, no heavy cards */}
            <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
              <div className="reveal-item border-t border-line pt-4" style={{ '--i': 0 }}>
                <p className="mono-label mb-3">{t.education}</p>
                <p className="text-sm font-bold text-fg">SMK Negeri 1 Cibinong</p>
                <p className="text-xs text-dim mt-1 leading-relaxed">
                  Sistem Informasi Jaringan dan Aplikasi (SIJA)
                </p>
                <p className="font-mono text-[11px] text-dimmer mt-1.5">{t.eduPeriod}</p>
              </div>

              <div className="reveal-item border-t border-line pt-4" style={{ '--i': 1 }}>
                <p className="mono-label mb-3">{t.experience}</p>
                <ul className="space-y-3">
                  {t.expRows.map((row) => (
                    <li key={`${row.place}-${row.detail}`}>
                      <p className="text-sm font-bold text-fg leading-snug">{row.place}</p>
                      <p className="text-xs text-dim mt-0.5 leading-snug">{row.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Languages — below Education & Experience */}
            <div className="reveal border-t border-line pt-4 pb-8">
              <p className="mono-label mb-2">{t.language}</p>
              <p className="text-sm text-fg font-medium">{t.langText}</p>
            </div>

            {/* Stats — single row, count-up over 1.2s, tabular-nums */}
            <div
              ref={statsRef}
              className="reveal grid grid-cols-3 border-y border-line divide-x divide-line py-6 mb-8"
            >
              {stats.map(({ suffix, label }, idx) => (
                <div key={label} className="px-3 first:pl-0 last:pr-0">
                  <p className="font-display font-extrabold tabular-nums text-[2rem] sm:text-[2.4rem] leading-none text-iris tracking-[-0.03em]">
                    {counts[idx]}
                    {suffix}
                  </p>
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-dimmer mt-2.5 leading-snug">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Download CV — outline pill */}
            <div className="reveal">
              <a
                href="/CV_Fachry_Ahmad.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Fachry_Ahmad.pdf"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-line text-fg text-sm font-medium hover:border-mint hover:text-mint transition-colors duration-250"
              >
                <FiDownload
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-y-[2px]"
                />
                <span>Unduh CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
