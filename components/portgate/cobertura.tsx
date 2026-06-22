import { MapPin } from 'lucide-react'
import { Reveal } from './reveal'

const PORTS = [
  { name: 'Barranquilla (SPR)', x: 62, y: 30 },
  { name: 'Cartagena (SPRC)', x: 40, y: 46 },
  { name: 'Santa Marta (Ciénaga)', x: 70, y: 20 },
  { name: 'Golfo de Morrosquillo', x: 30, y: 62 },
  { name: 'Urabá', x: 18, y: 78 },
  { name: 'La Guajira', x: 86, y: 14 },
]

export function Cobertura() {
  return (
    <section id="solucion" className="scroll-mt-20 bg-soft py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="pg-label text-accent-600">Cobertura</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight text-navy md:text-5xl">
            Los puertos donde operamos
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-slate">
            Conectamos tu flota con las principales zonas portuarias de la Costa
            Caribe colombiana, el corredor logístico más activo del país.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {PORTS.map((port) => (
              <li
                key={port.name}
                className="flex items-center gap-3 rounded-xl border border-slate/10 bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm"
              >
                <MapPin className="size-4 shrink-0 text-accent-600" />
                {port.name}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={1}>
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-navy/10 bg-navy">
            {/* radar grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  'linear-gradient(#00c896 1px, transparent 1px), linear-gradient(90deg, #00c896 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            {/* concentric rings */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 size-[120%] -translate-x-1/2 -translate-y-1/2">
              {[0, 1, 2].map((r) => (
                <div
                  key={r}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20"
                  style={{ width: `${40 + r * 30}%`, height: `${40 + r * 30}%` }}
                />
              ))}
            </div>

            {/* ports */}
            {PORTS.map((port) => (
              <div
                key={port.name}
                className="absolute"
                style={{ left: `${port.x}%`, top: `${port.y}%` }}
              >
                <span className="relative flex size-3 -translate-x-1/2 -translate-y-1/2">
                  <span className="pg-ping-dot relative inline-flex size-3 rounded-full bg-accent ring-2 ring-accent/40" />
                </span>
                <span className="absolute left-3 top-1 whitespace-nowrap text-[10px] font-semibold text-white/70">
                  {port.name.split(' (')[0]}
                </span>
              </div>
            ))}

            <div className="absolute bottom-4 left-4 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/70 backdrop-blur">
              Costa Caribe · Colombia
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
