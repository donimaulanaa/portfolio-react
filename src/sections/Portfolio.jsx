import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import todoImg from '../assets/images/todo-img.png'
import weatherImg from '../assets/images/weather-img.png'
import revouImg from '../assets/images/revou-img.png'
import bnspImg from '../assets/images/bnsp-img.png'

// import { portfolioData, tabs } from '../data/projects'

const portfolioData = {
  projects: [
    {
      title: "Todo-List-App",
      desc: "Aplikasi to-do list responsive berbasis HTML, Tailwind CSS dan JavaScript. Tambah task dengan tanggal, tandai selesai, filter, dan hapus.",
      image: `${todoImg}`,
      link: "https://donimaulanaa.github.io/todo-list-app/",
      tags: ["HTML", "Tailwind", "JavaScript"],
    },
    {
      title: "Weather-App",
      desc: "Aplikasi cuaca responsive berbasis HTML, CSS dan JavaScript",
      image: `${weatherImg}`,
      link: "https://donimaulanaa.github.io/weather-app/",
      tags: ["HTML", "CSS", "Javascript"],
    },
  ],

  certificates: [
    {
      title: "Sertifikat Kompetensi",
      desc: "Sertifikasi kompetensi BNSP Pemrograman",
      image: `${bnspImg}`,
      orientation: "portrait",
      link: "https://drive.google.com/file/d/1fGz-hkIaQ3bAYdBkwlmAyMaV4whwE1dF/view?usp=sharing",
      tags: ["2025-2028"],
    },
    {
      title: "Intro to Software Engineering",
      desc: "Sertifikat penyelesaian kelas dasar pemrograman web dari RevoU Coding Camp.",
      image: `${revouImg}`,
      orientation: "landscape",
      link: "https://drive.google.com/file/d/19zAxeHe4-t7WbYkTpgZwWOm0aCJalEpH/view?usp=sharing",
      tags: ["2026"],
    },
  ],

  techstack: [
    {
      title: "HTML5",
      desc: "Struktur halaman web.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      title: "CSS3",
      desc: "Styling & layout modern.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      title: "JavaScript",
      desc: "Interaktivitas & logika.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      title: "React",
      desc: "Library UI berbasis komponen.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      title: "Tailwind CSS",
      desc: "Utility-first CSS framework.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      title: "Git",
      desc: "Version control.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      title: "PHP",
      desc: "Server-side scripting untuk pengembangan web.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    },
    {
      title: "MySQL",
      desc: "Relational database management system.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
    {
      title: "Bootstrap",
      desc: "CSS framework untuk membuat website responsif.",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    },
  ],
};

// DATA TAB
const tabs = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "techstack", label: "Tech Stack" },
];

const Portfolio = () => {
  const [active, setActive] = useState("projects");
  const [selected, setSelected] = useState(null); // item untuk modal Details

  const activeIndex = tabs.findIndex((t) => t.id === active);
  const items = portfolioData[active];

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const handleViewProjects = () => {
      setActive("projects");
    };

    window.addEventListener("view-projects", handleViewProjects);

    return () => {
      window.removeEventListener("view-projects", handleViewProjects);
    };
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [active]);

  return (
    <section id="portfolio" className="scroll-mt-16 py-16">
      {/* keyframes animasi kartu */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="px-10 md:mx-20 md:px-18">
        {/* Heading */}
        <div className="text-center" data-aos="fade-up" data-aos-duration="2000">
          <h1 className="font-['Syne'] text-[#1b1416] text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Portfolio Showcase
          </h1>
          <p className="mt-4 text-sm text-[#1b1416] md:text-lg">
            Explore my journey through projects, certifications, and technical expertise.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          className="mx-auto mt-12 grid w-full max-w-[880px] grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 rounded-2xl sm:rounded-full bg-[#dfd6d2] p-2 text-black shadow-[0_0_5px_rgb(0,0,0.1)]" data-aos="fade-down" data-aos-duration="3000"
        >

          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => setActive(tab.id)}
              className={`relative z-10 w-full rounded-full px-4 py-3.5 text-sm sm:py-3.5 md:py-4 md:text-base transition-colors cursor-pointer ${active === tab.id ? "font-medium bg-[#6e1f2f] text-white" : "hover:bg-[#6e1f2f] hover:text-white rounded-full duration-300"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid kartu (key=active agar animasi ulang saat ganti tab) */}
        <div
          key={active}
          className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-4" data-aos="fade-down" data-aos-duration="2000"
        >
          {items.map((item, i) =>
            active === "techstack" ? (
              <TechCard key={item.title} item={item} index={i} />
            ) : (
              <ShowcaseCard
                key={item.title}
                item={item}
                index={i}
                onDetails={() => setSelected(item)}
              />
            )
          )}
        </div>
      </div>

      {/* Modal Details */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#dfd6d2] p-6 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-y-auto rounded-3xl bg-[#dfd6d2] border-2 shadow-[0_0_5px_rgb(0,0,0.1)] p-6"
            style={{ animation: "fadeUp .35s ease both" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border text-black bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] text-xl hover:hover:bg-[#d1cfce] hover:scale-95 duration-100 cursor-pointer"
            >
              ×
            </button>
            <div
              className={`clear-both overflow-hidden rounded-2xl bg-white ${selected.orientation === "portrait"
                  ? "mx-auto aspect-[3/4] max-h-[55vh] max-w-[280px]"
                  : "aspect-[16/10] w-full"
                }`}
            >
              <img
                src={selected.image}
                alt={selected.title}
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="mt-5 text-2xl font-medium text-black">{selected.title}</h3>
            <p className="mt-2 leading-relaxed text-black">{selected.desc}</p>
            {selected.link && (
              <a
                href={selected.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-full border text-black bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-5 py-2.5 text-sm hover:hover:bg-[#d1cfce] hover:scale-95 duration-150"
              >
                Kunjungi ↗
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Kartu Project / Certificate ---------- */
function ShowcaseCard({ item, index, onDetails }) {
  return (
    <article
      className="group flex flex-col rounded-3xl bg-[#dfd6d2] text-black shadow-[0_0_5px_rgb(0,0,0.1)] p-5 transition duration-300 hover:-translate-y-1.5 cursor-pointer"
      style={{ animation: `fadeUp .5s ease ${index * 80}ms both` }}
    >
      <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#dfd6d2] text-black">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
      <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-black">{item.desc}</p>

      {item.tags?.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-[#6e1f2f] px-3 py-1 text-xs text-white"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-6">
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-black hover:text-[#6e1f2f]"
          >
            Visit ↗
          </a>
        ) : (
          <span className="text-sm text-black">No Link</span>
        )}

        <button
          onClick={onDetails}
          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#6e1f2f] text-white px-5 py-2.5 text-sm transition hover:bg-[#dfd6d2] hover:shadow-[0_0_5px_rgb(0,0,0.1)] hover:text-black cursor-pointer"
        >
          Details
          <span className="transition-transform group-hover/btn:translate-x-1">→</span>
        </button>
      </div>
    </article>
  );
}

/* ---------- Kartu Tech Stack ---------- */
function TechCard({ item, index }) {
  return (
    <article
      className="flex flex-col items-center rounded-3xl bg-[#dfd6d2] shadow-[0_0_5px_rgb(0,0,0.1)] px-2 py-4 text-center text-black transition duration-300 hover:-translate-y-1.5 hover:bg-[#9a8f89] cursor-pointer"
      style={{ animation: `fadeUp .5s ease ${index * 80}ms both` }}
    >
      <div className="grid h-[72px] w-[72px] place-items-center rounded-[20px] bg-zinc-800">
        <img src={item.icon} alt={item.title} className="h-10 w-10" />
      </div>
      <h3 className="mt-4 text-xl font-medium text-black">{item.title}</h3>
      <p className="mt-2 text-[15px] text-black">{item.desc}</p>
    </article>
  );
}

export default Portfolio