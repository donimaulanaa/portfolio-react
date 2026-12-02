import { useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-3xlr">
      <nav className="md:mx-20 mx-4 mt-4 flex h-16 px-10 items-center justify-between md:px-10 bg-[#6e1f2f] rounded-4xl" data-aos="fade-up">
        <a href="#home" className="text-2xl md:text-3xl font-bold text-[#e4daca]">Portfolio</a>

        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[#e4daca] hover:text-[#1b1416] hover:bg-[#9a8f89] rounded-3xl px-2 py-1 text-lg ease-in-out duration-300">{l.label}</a>
            </li>
          ))}
        </ul>

        <button className="md:hidden text-2xl text-[#e4daca] font-semiboldbold hover:text-[#ede6dd] ease-in-out duration-300 cursor-pointer" onClick={() => setOpen(!open)} aria-label="Buka menu">
          ☰
        </button>
      </nav>

      {open && (
        <ul className="text-center space-y-2 bg-[#ede6dd] px-4 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-1 hover:text-[#6e1f2f] ease-in-out duration-300">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}