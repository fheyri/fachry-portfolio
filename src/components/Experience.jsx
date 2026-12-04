const experiences = [
  {
    company: "PT Solu Filantropi",
    role: "Software Developer (Frontend, Backend, Mobile)",
    period: "Agustus 2026 - Sekarang",
    points: [
      "Mengambil alih pengembangan dan pemeliharaan Dahana VMS secara mandiri (frontend & backend), serta menjadi penanggung jawab tunggal untuk perbaikan bug dan permintaan perubahan dari pengguna.",
      "Mengembangkan fitur frontend dan backend pada Smart Patrol dan Saras.",
      "Mengerjakan sisi frontend pada Gracia dan Lipmance.",
      "Membangun aplikasi mobile dengan Flutter dan backend untuk Mobsen.",
    ],
    tech: ["Vue", "Next.js", "PHP", "Golang", "Flutter (Dart)"],
  },
  {
    company: "PT Solu Filantropi",
    role: "IoT Software",
    period: "Mei 2026 - Juli 2026",
    points: [
      "Membuat widget custom di ThingsBoard dengan JavaScript dan JSON untuk memantau data sensor suhu, air, dan getaran.",
      "Menyusun rule chain untuk mengolah data dari perangkat IoT.",
    ],
    tech: ["ThingsBoard", "JavaScript", "JSON", "IoT Rule Chain"],
  },
  {
    company: "Cafe Terasia",
    role: "Staf Administrasi Payroll (Paruh Waktu)",
    period: "Maret 2026 - Sekarang",
    points: [
      "Menghitung gaji dan lembur karyawan setiap malam berdasarkan data absen dan izin menggunakan Microsoft Excel.",
    ],
    tech: ["Microsoft Excel", "Payroll", "Data Processing"],
  },
];

const education = {
  school: "SMK Negeri 1 Cibinong",
  major: "Sistem Informasi Jaringan dan Aplikasi (SIJA)",
  period: "2023 - Sekarang (Lulus 2027)",
  points: [
    "Mempelajari jaringan komputer: merancang, mengonfigurasi, dan merawat jaringan, termasuk jaringan fiber optik.",
    "Mempelajari administrasi server dan layanan jaringan.",
    "Mempelajari pengembangan aplikasi web dan mobile serta basis data.",
  ],
};

const certifications = [
  "Juara 2 Lomba Fiber Optik (2026)",
  "Overview of AI (Huawei ICT Academy, 2026)",
  "Juara 2 Network Cabling (NEVCAMP 1.0, 2025)",
  "Game Developer, Pengembangan Educational Games (PT Solu Filantropi Teknologi, 2025)",
  "Frontend Deployment (ITHO Indostock x Smarteschool, 2025)",
  "Digital Officer with AI (Telkom DigiUp, 2025)",
  "Operating Systems Basics (Cisco Networking Academy, 2025)",
  "Basic Cyber Security (Digital Talent Scholarship, 2024)",
  "Kelas Engineer (IDN Mengajar, 2023)",
];

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-12">
          <p className="sec-label">02 — Pengalaman</p>
          <h2 className="sec-title">
            Pengalaman &amp; <span className="accent-word">Pendidikan</span>
          </h2>
        </div>

        {/* Vertical list with thin dividers */}
        <div className="reveal border-t border-line">
          {experiences.map((exp, idx) => {
            const isCurrent = exp.period.toLowerCase().includes("sekarang");
            return (
              <article
                key={`${exp.company}-${exp.role}`}
                style={{ "--i": idx }}
                className="exp-row reveal-item grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-10 py-8 border-b border-line"
              >
                {/* Left: Date */}
                <div className="flex items-start gap-2.5 pt-1">
                  {isCurrent && (
                    <span className="live-beacon text-mint w-2 h-2 rounded-full bg-mint mt-1.5 shrink-0" />
                  )}
                  <p className="font-mono text-xs text-dimmer leading-relaxed">
                    {exp.period}
                  </p>
                </div>

                {/* Right: Details */}
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-fg leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-mint text-sm font-medium mt-1">{exp.company}</p>

                  <ul className="mt-4 space-y-2.5 text-dim text-sm md:text-[15px] leading-relaxed">
                    {exp.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="w-3 h-[1.5px] bg-mint mt-2.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {exp.tech.map((item) => (
                      <span
                        key={item}
                        className="font-sans font-medium text-xs px-3 py-1 rounded-full border border-line text-dim"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Education & Certifications — thin lined blocks, no heavy cards */}
        <div className="reveal grid lg:grid-cols-2 gap-12 mt-14 pt-2">
          <div className="reveal-item" style={{ "--i": 0 }}>
            <p className="mono-label mb-3">Pendidikan</p>
            <div className="border-t border-line pt-5">
              <div className="flex items-center gap-2 font-mono text-xs text-dimmer mb-2">
                <span className="w-2 h-2 rounded-full bg-mint" />
                <span>{education.period}</span>
              </div>
              <h3 className="text-lg font-bold text-fg">{education.school}</h3>
              <p className="text-sm text-dim mt-1">{education.major}</p>
              <ul className="mt-4 space-y-2 text-dim text-sm leading-relaxed">
                {education.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-3 h-[1.5px] bg-mint mt-2.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal-item" style={{ "--i": 1 }}>
            <p className="mono-label mb-3">Sertifikasi &amp; Penghargaan</p>
            <ul className="border-t border-line divide-y divide-line">
              {certifications.map((cert) => (
                <li
                  key={cert}
                  className="py-2.5 text-sm text-dim flex items-start gap-3 leading-relaxed"
                >
                  <span className="w-2.5 h-[1.5px] bg-mint mt-2.5 shrink-0" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
