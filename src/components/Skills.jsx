const contentByLang = {
  ID: {
    sectionLabel: "03 — Keahlian",
    titlePrefix: "Tech ",
    titleAccent: "Stack",
    cards: [
      {
        num: "01",
        title: "Fullstack Developer",
        accent: "#4be3b5",
        glow: "rgba(75, 227, 181, 0.2)",
        desc: "Mengerjakan aplikasi dari antarmuka, server, sampai mobile, dan merawatnya setelah rilis.",
        span: "md:col-span-2 lg:col-span-4",
        subgroups: [
          {
            label: "FRONTEND",
            desc: "Antarmuka web dengan Vue.js dan Next.js. PHP untuk halaman berbasis server.",
            chips: ["Vue.js", "Next.js", "PHP", "JavaScript"],
          },
          {
            label: "BACKEND",
            desc: "API dan logika bisnis dengan Golang dan PHP, data disimpan di PostgreSQL.",
            chips: ["Golang", "PHP", "PostgreSQL", "REST API"],
          },
          {
            label: "MOBILE",
            desc: "Aplikasi mobile lintas platform dengan Flutter.",
            chips: ["Flutter"],
          },
          {
            label: "IOT",
            desc: "Widget dan rule chain di ThingsBoard untuk memantau data sensor.",
            chips: ["ThingsBoard", "JavaScript", "JSON"],
          },
        ],
      },
      {
        num: "02",
        title: "DevOps",
        accent: "#8f8fff",
        glow: "rgba(143, 143, 255, 0.22)",
        desc: "Menyiapkan, menjalankan, dan merawat lingkungan aplikasi.",
        body: "Linux untuk administrasi server, Docker untuk membungkus aplikasi agar jalan sama di mana pun, GitHub untuk version control dan kolaborasi kode.",
        chips: ["Linux", "Docker", "Git", "GitHub"],
        span: "lg:col-span-2",
      },
      {
        num: "03",
        title: "Jaringan",
        accent: "#ffa23d",
        glow: "rgba(255, 162, 61, 0.2)",
        desc: "Latar belakang jurusan SIJA: merancang, memasang, dan memperbaiki jaringan.",
        body: "Instalasi dan crimping kabel LAN, penyambungan fiber optic (Juara 2 lomba fiber optik 2026), konfigurasi perangkat Cisco, dan troubleshooting jaringan.",
        chips: ["LAN", "Fiber Optic", "Cisco", "Winbox", "Troubleshooting"],
        span: "lg:col-span-2",
      },
      {
        num: "04",
        title: "Finance & Payroll (Excel)",
        accent: "#3fc27a",
        glow: "rgba(63, 194, 122, 0.2)",
        desc: "Mengolah data absen dan izin menjadi gaji dan lembur karyawan.",
        body: "Di Cafe Terasia (paruh waktu, sejak Maret 2026) saya menghitung gaji dan lembur setiap karyawan berdasarkan data absen dan izin menggunakan Excel. Alurnya: rekap absen dan izin, hitung jam kerja dan lembur, lalu susun total gaji per karyawan.",
        chips: ["Microsoft Excel", "Spreadsheet"],
        span: "lg:col-span-2",
      },
      {
        num: "05",
        title: "Design & Editing",
        accent: "#ff6b81",
        glow: "rgba(255, 107, 129, 0.2)",
        desc: "Merancang tampilan dan mengolah konten visual.",
        body: "Figma untuk desain UI dan prototipe, Canva untuk materi visual cepat, Photoshop untuk edit gambar, CapCut untuk edit video.",
        chips: ["Figma", "Canva", "Photoshop", "CapCut"],
        span: "lg:col-span-2",
      },
    ],
  },
  EN: {
    sectionLabel: "03 — Skills",
    titlePrefix: "Tech ",
    titleAccent: "Stack",
    cards: [
      {
        num: "01",
        title: "Fullstack Developer",
        accent: "#4be3b5",
        glow: "rgba(75, 227, 181, 0.2)",
        desc: "Building applications from interface and server to mobile, and maintaining them after release.",
        span: "md:col-span-2 lg:col-span-4",
        subgroups: [
          {
            label: "FRONTEND",
            desc: "Web interfaces with Vue.js and Next.js. PHP for server-rendered pages.",
            chips: ["Vue.js", "Next.js", "PHP", "JavaScript"],
          },
          {
            label: "BACKEND",
            desc: "APIs and business logic with Golang and PHP, storing data in PostgreSQL.",
            chips: ["Golang", "PHP", "PostgreSQL", "REST API"],
          },
          {
            label: "MOBILE",
            desc: "Cross-platform mobile apps built with Flutter.",
            chips: ["Flutter"],
          },
          {
            label: "IOT",
            desc: "Widgets and rule chains in ThingsBoard for monitoring sensor data.",
            chips: ["ThingsBoard", "JavaScript", "JSON"],
          },
        ],
      },
      {
        num: "02",
        title: "DevOps",
        accent: "#8f8fff",
        glow: "rgba(143, 143, 255, 0.22)",
        desc: "Setting up, running, and maintaining application environments.",
        body: "Linux for server administration, Docker to package apps so they run consistently anywhere, and GitHub for version control and code collaboration.",
        chips: ["Linux", "Docker", "Git", "GitHub"],
        span: "lg:col-span-2",
      },
      {
        num: "03",
        title: "Networking",
        accent: "#ffa23d",
        glow: "rgba(255, 162, 61, 0.2)",
        desc: "SIJA background: designing, installing, and troubleshooting networks.",
        body: "LAN cable installation and crimping, fiber optic splicing (2nd Place Fiber Optic Competition 2026), Cisco device configuration, and network troubleshooting.",
        chips: ["LAN", "Fiber Optic", "Cisco", "Winbox", "Troubleshooting"],
        span: "lg:col-span-2",
      },
      {
        num: "04",
        title: "Finance & Payroll (Excel)",
        accent: "#3fc27a",
        glow: "rgba(63, 194, 122, 0.2)",
        desc: "Processing attendance and leave records into employee wages and overtime.",
        body: "At Cafe Terasia (part-time, since March 2026), I calculate every employee's salary and overtime based on attendance and leave records using Excel. Workflow: recap attendance and leave, calculate working hours and overtime, then compile total pay per employee.",
        chips: ["Microsoft Excel", "Spreadsheet"],
        span: "lg:col-span-2",
      },
      {
        num: "05",
        title: "Design & Editing",
        accent: "#ff6b81",
        glow: "rgba(255, 107, 129, 0.2)",
        desc: "Designing interfaces and producing visual content.",
        body: "Figma for UI design and prototypes, Canva for quick visual assets, Photoshop for image editing, and CapCut for video editing.",
        chips: ["Figma", "Canva", "Photoshop", "CapCut"],
        span: "lg:col-span-2",
      },
    ],
  },
};

function TechChip({ name, accent, idx = 0 }) {
  return (
    <span
      className="skill-chip inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-white/[0.02] font-sans text-xs font-medium text-fg/85"
      style={{ "--ci": idx }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: accent }}
      />
      <span>{name}</span>
    </span>
  );
}

export default function Skills({ lang = "ID" }) {
  const data = contentByLang[lang] || contentByLang.ID;

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleCardMouseLeave = (e) => {
    e.currentTarget.style.removeProperty("--mx");
    e.currentTarget.style.removeProperty("--my");
  };

  return (
    <section id="skills" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-12">
          <p className="sec-label">{data.sectionLabel}</p>
          <h2 className="sec-title">
            {data.titlePrefix}
            <span className="accent-word">{data.titleAccent}</span>
          </h2>
        </div>

        {/* 6-col desktop, 2-col tablet, 1-col mobile, gap 14px */}
        <div className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-[14px]">
          {data.cards.map((card, idx) => (
            <article
              key={card.num}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className={`skill-card reveal-item flex flex-col justify-between ${card.span}`}
              style={{
                "--c": card.accent,
                "--c-glow": card.glow,
                "--i": idx,
              }}
            >
              {/* Cursor-tracking radial accent glow */}
              <div aria-hidden="true" className="skill-card-glow" />

              <div className="relative z-10">
                <p
                  className="font-mono text-xs font-bold tracking-[0.14em] mb-3"
                  style={{ color: card.accent }}
                >
                  {card.num}
                </p>

                <h3 className="font-display text-[1.45rem] font-extrabold tracking-[-0.02em] leading-tight text-fg">
                  {card.title}
                </h3>

                <p className="text-dim text-sm leading-relaxed mt-2">
                  {card.desc}
                </p>

                {card.subgroups ? (
                  <div className="mt-6 pt-6 border-t border-line">
                    <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line">
                      {card.subgroups.slice(0, 3).map((sub, subIdx) => (
                        <div
                          key={sub.label}
                          className={`py-4 first:pt-0 lg:py-0 ${
                            subIdx === 0
                              ? "lg:pr-5"
                              : subIdx === 1
                              ? "lg:px-5"
                              : "lg:pl-5"
                          }`}
                        >
                          <p className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-fg/90 mb-2">
                            {sub.label}
                          </p>
                          <p className="text-dim text-xs sm:text-[13px] leading-relaxed mb-3.5">
                            {sub.desc}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {sub.chips.map((chip, chipIdx) => (
                              <TechChip
                                key={chip}
                                name={chip}
                                accent={card.accent}
                                idx={chipIdx}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {card.subgroups[3] && (
                      <div className="mt-5 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
                        <div>
                          <p className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-fg/90 mb-1.5">
                            {card.subgroups[3].label}
                          </p>
                          <p className="text-dim text-xs sm:text-[13px] leading-relaxed">
                            {card.subgroups[3].desc}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 shrink-0">
                          {card.subgroups[3].chips.map((chip, chipIdx) => (
                            <TechChip
                              key={chip}
                              name={chip}
                              accent={card.accent}
                              idx={chipIdx}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-dim/90 text-[13px] sm:text-sm leading-relaxed mt-5 pt-5 border-t border-line">
                    {card.body}
                  </p>
                )}
              </div>

              {card.chips && (
                <div className="relative z-10 flex flex-wrap gap-1.5 mt-6">
                  {card.chips.map((chip, chipIdx) => (
                    <TechChip key={chip} name={chip} accent={card.accent} idx={chipIdx} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
