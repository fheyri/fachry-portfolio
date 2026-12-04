import { useEffect, useState } from 'react'
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi'

const projectsData = [
  {
    id: 13,
    title: "Dahana VMS",
    desc: "Visitor Management System (Frontend & Backend).",
    type: "project",
    image: "/dahana-vms.jpg",
    width: 1024,
    height: 468,
    role: "Fullstack",
    tags: ["Vue", "Golang", "PostgreSQL"],
    action: "modal",
  },
  {
    id: 14,
    title: "Dashboard Dahana",
    desc: "Dashboard pemilihan gedung Dahana VMS.",
    type: "project",
    image: "/dahana-dashboard.png",
    width: 1024,
    height: 461,
    role: "Frontend",
    tags: ["Vue", "VMS"],
    action: "modal",
  },
  {
    id: 15,
    title: "Reservation Dahana",
    desc: "Sistem registrasi & reservasi kunjungan Dahana.",
    type: "project",
    image: "/dahana-reservation.png",
    width: 1024,
    height: 461,
    role: "Fullstack",
    tags: ["Vue", "API"],
    action: "modal",
  },
  {
    id: 12,
    title: "G4S SmartPatrol",
    desc: "Pengembangan fitur frontend & backend Smart Patrol.",
    type: "project",
    image: "/smartpatrol.png",
    width: 1024,
    height: 462,
    role: "Fullstack",
    tags: ["Vue", "PHP"],
    action: "modal",
  },
  {
    id: 18,
    title: "Saras",
    desc: "Pengembangan fitur frontend & backend Saras 2.0.",
    type: "project",
    image: "/saras.jpg",
    width: 1024,
    height: 460,
    role: "Fullstack",
    tags: ["Next.js", "Backend"],
    action: "modal",
  },
  {
    id: 16,
    title: "Gracia",
    desc: "Pengembangan sisi frontend aplikasi Gracia.",
    type: "project",
    image: "/gracia.png",
    width: 1024,
    height: 460,
    role: "Frontend",
    tags: ["Frontend", "Web"],
    action: "modal",
  },
  {
    id: 17,
    title: "Lipmance",
    desc: "Pengembangan sisi frontend Lipmance by Lion Parcel.",
    type: "project",
    image: "/lipmance.jpg",
    width: 1024,
    height: 456,
    role: "Frontend",
    tags: ["Frontend", "UI"],
    action: "modal",
  },
  {
    id: 1,
    title: "CODING LARAVEL",
    desc: "Aplikasi fullstack Laravel.",
    type: "project",
    image: "/project1.png",
    width: 1919,
    height: 955,
    role: "Fullstack",
    tags: ["PHP", "Laravel"],
    github: "https://github.com/fheyri/laravel-mexi.git",
    action: "github",
    blurZones: [{ top: '0%', right: '0%', width: '8%', height: '7%' }],
  },
  {
    id: 8,
    title: "PKK Project",
    desc: "Pemasangan CCTV dan Instalasi Jaringan.",
    type: "project",
    image: "/pkk2.png",
    width: 1080,
    height: 1350,
    role: "Network",
    tags: ["CCTV", "LAN / FO"],
    action: "modal",
    portrait: true,
  },
  {
    id: 9,
    title: "CODING LARAVEL",
    desc: "Aplikasi fullstack Laravel.",
    type: "project",
    image: "/hotek.png",
    width: 1919,
    height: 879,
    role: "Fullstack",
    tags: ["PHP", "Laravel"],
    action: "modal",
  },
  {
    id: 19,
    title: "Fiber Optic (FTTH)",
    desc: "Penyambungan dan terminasi kabel fiber optik pada ODP.",
    type: "project",
    image: "/fiber-optic.jpg",
    width: 576,
    height: 1024,
    role: "Network",
    tags: ["Fiber Optic", "FTTH", "ODP"],
    action: "modal",
    portrait: true,
  },
  {
    id: 20,
    title: "UI/UX Design (Figma)",
    desc: "Desain UI & prototipe aplikasi di Figma (Mobsen, Dahana, Smart Patrol, dll).",
    type: "project",
    image: "/figma-ui.jpg",
    width: 1024,
    height: 463,
    role: "UI / UX",
    tags: ["Figma", "UI Design", "Prototype"],
    action: "modal",
  },
  {
    id: 10,
    title: "Game Developer",
    desc: "Pengembangan Educational Games (PT Solu Filantropi Teknologi).",
    type: "certificate",
    image: "/solu-game.jpg",
    width: 1024,
    height: 687,
    role: "Sertifikat",
    tags: ["2025", "Game Dev"],
    action: "modal",
  },
  {
    id: 11,
    title: "Overview of AI",
    desc: "Huawei ICT Academy (2026).",
    type: "certificate",
    image: "/huawei-ai.jpg",
    width: 447,
    height: 632,
    role: "Sertifikat",
    tags: ["2026", "AI"],
    action: "modal",
    portrait: true,
    blurZones: [
      { bottom: '4%', left: '34%', width: '28%', height: '5%' },
      { bottom: '5%', right: '6%', width: '16%', height: '12%' },
    ],
  },
  {
    id: 2,
    title: "Cybersecurity Certificate",
    desc: "Fundamental cybersecurity.",
    type: "certificate",
    image: "/sertifikat8.jpeg",
    width: 1536,
    height: 1024,
    role: "Sertifikat",
    tags: ["2024", "Security"],
    action: "modal",
    blurZones: [
      { top: '20%', left: '37%', width: '26%', height: '5%' },
      { bottom: '20%', left: '37%', width: '8%', height: '14%' },
    ],
  },
  {
    id: 3,
    title: "Kelas Engineering",
    desc: "Program IDN Mengajar.",
    type: "certificate",
    image: "/idn.png",
    width: 1170,
    height: 827,
    role: "Sertifikat",
    tags: ["2023", "Network"],
    action: "modal",
  },
  {
    id: 4,
    title: "Sistem Operasi Dasar",
    desc: "Linux & OS basic.",
    type: "certificate",
    image: "/os.png",
    width: 1536,
    height: 1024,
    role: "Sertifikat",
    tags: ["2025", "Linux"],
    action: "modal",
  },
  {
    id: 5,
    title: "Digital Officer With AI ",
    desc: "Pengembangan Proyek AI pada Data Dan Document.",
    type: "certificate",
    image: "/digiup.jpeg",
    width: 461,
    height: 671,
    role: "Sertifikat",
    tags: ["2025", "AI"],
    action: "modal",
    portrait: true,
  },
  {
    id: 6,
    title: "Frontend Deployment",
    desc: "NextJS basic.",
    type: "certificate",
    image: "/itho.png",
    width: 1170,
    height: 834,
    role: "Sertifikat",
    tags: ["2025", "Next.js"],
    action: "modal",
  },
  {
    id: 7,
    title: "Cabling",
    desc: "FO & LAN maintenance.",
    type: "certificate",
    image: "/cabling.png",
    width: 1600,
    height: 1144,
    role: "Sertifikat",
    tags: ["2025", "Fiber Optic"],
    action: "modal",
  },
]

export default function Projects() {
  const [activeTab, setActiveTab] = useState('project')
  const [selectedItem, setSelectedItem] = useState(null)

  const filtered = projectsData.filter((p) => p.type === activeTab)

  // Close lightbox on Esc key
  useEffect(() => {
    if (!selectedItem) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedItem])

  return (
    <section id="projects" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Toggle */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="sec-label">04 — Proyek</p>
            <h2 className="sec-title">
              My <span className="accent-word">Portfolio</span>
            </h2>
            <p className="text-dim text-sm md:text-base mt-3">
              Project &amp; sertifikat yang pernah saya kerjakan
            </p>
          </div>

          <div className="inline-flex self-start md:self-auto bg-white/[0.03] border border-line rounded-full p-1">
            <button
              type="button"
              onClick={() => setActiveTab('project')}
              className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                activeTab === 'project'
                  ? 'bg-fg text-bg font-bold'
                  : 'text-dim hover:text-fg'
              }`}
            >
              Project
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('certificate')}
              className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                activeTab === 'certificate'
                  ? 'bg-fg text-bg font-bold'
                  : 'text-dim hover:text-fg'
              }`}
            >
              Certificate
            </button>
          </div>
        </div>

        {/* 6-col Bento Grid (desktop), 2-col (tablet), 1-col (mobile) */}
        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 auto-rows-[250px] lg:auto-rows-[235px]">
          {filtered.map((item, idx) => {
            const isFeatured = activeTab === 'project' && idx === 0
            return (
              <Card
                key={item.id}
                item={item}
                index={idx}
                featured={isFeatured}
                openImage={setSelectedItem}
              />
            )
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-[60] p-4 sm:p-6 animate-fadeIn"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className={`relative animate-zoomIn rounded-[18px] border border-line bg-[#101016] p-3 sm:p-4 shadow-[0_30px_90px_rgba(0,0,0,0.8)] ${
              selectedItem.portrait
                ? 'w-[400px] max-w-full'
                : 'w-[960px] max-w-full'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-xl overflow-hidden bg-black">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                width={selectedItem.width}
                height={selectedItem.height}
                className="w-full h-auto max-h-[75vh] object-contain mx-auto"
              />
              {selectedItem.blurZones?.map((zone, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="absolute backdrop-blur-md bg-black/25 pointer-events-none rounded"
                  style={zone}
                />
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 pt-3 px-1">
              <div>
                <p className="text-fg font-bold text-sm sm:text-base">{selectedItem.title}</p>
                <p className="text-dim text-xs sm:text-sm mt-0.5">{selectedItem.desc}</p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-dimmer shrink-0 hidden sm:inline">
                ESC untuk tutup
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup lightbox"
              className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-fg text-bg hover:bg-mint transition-colors flex items-center justify-center shadow-lg"
            >
              <FiX size={17} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function Card({ item, index, featured, openImage }) {
  const handleClick = () => {
    if (item.action === 'github') window.open(item.github, '_blank', 'noopener,noreferrer')
    else if (item.action === 'figma') window.open(item.figma, '_blank', 'noopener,noreferrer')
    else if (item.action === 'modal' && item.image) openImage(item)
  }

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--py', `${e.clientY - rect.top}px`)
  }

  const spanClass = featured
    ? 'sm:col-span-2 lg:col-span-4 lg:row-span-2 min-h-[300px] lg:min-h-0'
    : 'lg:col-span-2'

  // Typography card fallback for projects without screenshots
  if (!item.image) {
    return (
      <article
        onClick={handleClick}
        style={{ '--i': Math.min(index, 8) }}
        className={`proj-card reveal-item relative rounded-[18px] overflow-hidden border border-line bg-[#0e0e14] p-6 flex flex-col justify-between cursor-pointer ${spanClass}`}
      >
        <div
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(75,227,181,0.22) 0%, transparent 70%)',
          }}
        />
        <div className="flex items-center justify-between gap-3 relative z-10">
          <span className="font-mono text-sm font-bold text-mint">
            {String(index + 1).padStart(2, '0')}
          </span>
          {item.role && (
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-line bg-white/[0.04] text-fg/85">
              {item.role}
            </span>
          )}
        </div>
        <div className="relative z-10">
          <h3 className={`font-extrabold text-fg tracking-[-0.02em] leading-tight ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {item.title}
          </h3>
          <p className="text-dim text-xs sm:text-sm mt-2 leading-relaxed">{item.desc}</p>
          {item.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-line text-dim"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    )
  }

  return (
    <article
      onClick={handleClick}
      onMouseMove={handleMove}
      style={{ '--i': Math.min(index, 8) }}
      className={`proj-card reveal-item group relative rounded-[18px] overflow-hidden cursor-pointer border border-line bg-[#0e0e14] ${spanClass}`}
    >
      <div aria-hidden="true" className="proj-spotlight" />
      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        width={item.width}
        height={item.height}
        loading="lazy"
        className={`proj-img w-full h-full ${
          item.portrait ? 'object-cover object-top' : 'object-cover object-top'
        }`}
      />

      {/* Sensitive region blur overlays */}
      {item.blurZones?.map((zone, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute backdrop-blur-md bg-black/25 pointer-events-none z-10 rounded"
          style={zone}
        />
      ))}

      {/* Role Pill Badge — Top Right */}
      {item.role && (
        <span className="absolute top-3.5 right-3.5 z-20 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-fg/90">
          {item.role}
        </span>
      )}

      {/* Always-readable dark bottom gradient caption */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 p-5 flex flex-col justify-end"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.58) 60%, transparent 100%)',
          minHeight: featured ? '52%' : '62%',
        }}
      >
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3
              className={`font-display font-extrabold text-fg tracking-[-0.02em] leading-tight ${
                featured ? 'text-2xl md:text-3xl' : 'text-base md:text-lg'
              }`}
            >
              {item.title}
            </h3>
            <p className="text-white/75 text-xs sm:text-sm mt-1 line-clamp-2">
              {item.desc}
            </p>
          </div>
          <span className="text-white/70 group-hover:text-mint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mb-0.5">
            {item.action === 'github' ? <FiGithub size={16} /> : <FiExternalLink size={16} />}
          </span>
        </div>

        {item.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="font-sans font-medium text-[11px] px-2.5 py-0.5 rounded-full border border-white/20 text-white/85 bg-black/35"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
