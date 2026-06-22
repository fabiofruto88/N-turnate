import { Counter } from './counter'
import { Reveal } from './reveal'

const STATS = [
  {
    target: 87,
    suffix: '%',
    label: 'de la carga portuaria de Colombia pasa por la Costa Caribe',
  },
  {
    target: 8,
    label: 'zonas portuarias activas en el Caribe colombiano',
  },
  {
    target: 141000,
    suffix: '+',
    thousands: true,
    label: 'vehículos de carga operando en Colombia en 2024',
  },
  {
    target: 20,
    prefix: '$',
    suffix: 'B USD',
    label: 'tamaño del sector logístico colombiano en 2024',
  },
  {
    target: 2448,
    thousands: true,
    label: 'empresas transportadoras activas a nivel nacional',
  },
  {
    target: 7.6,
    suffix: '%',
    decimals: 1,
    label: 'crecimiento anual proyectado del sector hasta 2029',
  },
]

export function Estadisticas() {
  return (
    <section
      id="mercado"
      className="relative scroll-mt-20 overflow-hidden bg-navy py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="pg-label text-accent">El mercado</p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight md:text-5xl">
            El problema que resolvemos tiene escala nacional
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={(i % 4) as 0 | 1 | 2 | 3}
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-accent/40">
                <p className="text-4xl font-extrabold text-accent md:text-5xl">
                  <Counter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    thousands={stat.thousands}
                  />
                </p>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-white/65">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
