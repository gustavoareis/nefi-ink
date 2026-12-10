'use client'

import { useEffect, useState } from 'react'

const links = [
  { label: 'Sobre',     href: '#about'     },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato',   href: '#contact'   },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || menuOpen

  return (
    <nav
      aria-label="Principal"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? 'py-3 bg-[#080808]/90 backdrop-blur-md border-b border-[#1f1d1b]'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-[#e8e0d0] text-xl tracking-wider hover:text-[#e0393a] transition-colors duration-300"
        >
          nefi<span className="text-[#c41e1e]">.</span>ink
        </a>

        {/* Links (desktop) */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-serif font-semibold text-[1.0625rem] tracking-[0.03em] text-[#958a78] hover:text-[#e8e0d0] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-serif font-semibold text-[1.0625rem] tracking-[0.03em] px-5 py-1.5 border border-[#c41e1e] text-[#e8e0d0] hover:bg-[#c41e1e] transition-colors duration-300"
          >
            Agendar sessão
          </a>
        </div>

        {/* Hambúrguer (mobile) */}
        <button
          type="button"
          className="md:hidden relative w-8 h-8 flex items-center justify-center"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`absolute block w-6 h-px bg-[#e8e0d0] transition-transform duration-300 ${menuOpen ? 'rotate-45' : '-translate-y-[7px]'}`}
          />
          <span
            className={`absolute block w-6 h-px bg-[#e8e0d0] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`absolute block w-6 h-px bg-[#e8e0d0] transition-transform duration-300 ${menuOpen ? '-rotate-45' : 'translate-y-[7px]'}`}
          />
        </button>
      </div>

      {/* Menu (mobile) */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-80 opacity-100 visible' : 'max-h-0 opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col px-6 pt-6 pb-4 gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif font-semibold text-xl text-[#958a78] hover:text-[#e8e0d0] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="font-serif font-semibold text-lg px-5 py-3 mt-1 bg-[#c41e1e] text-[#e8e0d0] text-center"
          >
            Agendar sessão
          </a>
        </div>
      </div>
    </nav>
  )
}
