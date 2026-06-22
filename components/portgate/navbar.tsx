'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useDemoModal } from './demo-modal'
import { Logo } from './logo'

const LINKS = [
  { label: 'Solución', href: '#solucion' },
  { label: 'Cómo funciona', href: '#flujo' },
  { label: 'Mercado', href: '#mercado' },
  { label: 'Para quién', href: '#para-quien' },
  { label: 'Demo', href: '#cta' },
]

export function Navbar() {
  const { open } = useDemoModal()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-navy/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2.5 text-white">
          <Logo className="size-8" />
          <span className="text-lg font-extrabold tracking-tight">PortGate</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-navy transition-transform hover:scale-[1.04] md:block"
          >
            Solicitar demo
          </button>
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-white md:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-navy px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                open()
              }}
              className="mt-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-navy"
            >
              Solicitar demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
