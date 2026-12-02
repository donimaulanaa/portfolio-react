// Ubah isi data ini sesuai portofolio kamu.
// Gambar bisa di-import dari src/assets, contoh:
//   import fotoProject from "./assets/project1.png";
//   lalu: image: fotoProject

export const portfolioData = {
    projects: [
      {
        title: "Project Portofolio",
        desc: "Portofolio adalah kumpulan dokumen, karya, proyek, atau pencapaian terbaik seseorang yang disusun untuk menunjukkan kemampuan.",
        image: "https://placehold.co/800x500/111/fff?text=Frontend+Developer",
        link: "",
        tags: ["React", "Tailwind"],
      },
      {
        title: "Landing Page Kafe",
        desc: "Website landing page responsif untuk sebuah kafe lokal lengkap dengan menu dan lokasi.",
        image: "https://placehold.co/800x500/111/fff?text=Landing+Page",
        link: "https://example.com",
        tags: ["HTML", "Tailwind"],
      },
    ],
    certificates: [
      {
        title: "Belajar Dasar Pemrograman Web",
        desc: "Sertifikat penyelesaian kelas dasar pemrograman web dari Dicoding Indonesia.",
        image: "https://placehold.co/800x500/111/fff?text=Certificate",
        link: "https://example.com",
        tags: ["2025"],
      },
      {
        title: "Responsive Web Design",
        desc: "Sertifikasi desain web responsif dari freeCodeCamp.",
        image: "https://placehold.co/800x500/111/fff?text=Certificate+2",
        link: "",
        tags: ["2025"],
      },
    ],
    techstack: [
      { title: "HTML5", desc: "Struktur halaman web.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { title: "CSS3", desc: "Styling & layout modern.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { title: "JavaScript", desc: "Interaktivitas & logika.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { title: "React", desc: "Library UI berbasis komponen.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { title: "Tailwind CSS", desc: "Utility-first CSS framework.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { title: "Git", desc: "Version control.", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    ],
  };
  
  export const tabs = [
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certificates" },
    { id: "techstack", label: "Tech Stack" },
  ];