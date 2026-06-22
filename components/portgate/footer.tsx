import { Mail, MapPin } from 'lucide-react'
import { Logo } from './logo'

const LINKS = [
  { label: 'Solución', href: '#solucion' },
  { label: 'Precios', href: '#cta' },
  { label: 'Contacto', href: '#cta' },
  { label: 'Política de privacidad', href: '#' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <Logo className="size-8" />
            <span className="text-lg font-extrabold tracking-tight">
              PortGate
            </span>
          </a>
          <p className="mt-3 text-sm text-white/55">
            PortGate — Logística sin fricciones
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/65 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm text-white/55">
          <a
            href="mailto:contacto@portgate.co"
            className="flex items-center gap-2 transition-colors hover:text-accent"
          >
            <Mail className="size-4 text-accent" />
            contacto@portgate.co
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="size-4 text-accent" />
            Costa Caribe, Colombia
          </span>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-5">
        <p className="border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} PortGate. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
