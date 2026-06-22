'use client'

import { ArrowRight, MapPin, PlayCircle } from 'lucide-react'
import { useDemoModal } from './demo-modal'
import { Particles } from './particles'
import { PortIllustration } from './port-illustration'

export function Hero() {
  const { open } = useDemoModal()

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy pt-28 pb-20 text-white md:pt-36 md:pb-28"
    >
      <Particles />
      {/* glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent">
            <span className="relative flex size-2">
              <span className="pg-ping-dot relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Activo en puertos del Caribe colombiano
          </span>

          <h1 className="mt-6 text-balance text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight">
            Tu tractomula entra.{' '}
            <span className="text-accent">Sin fila. Sin caos.</span> Sin
            devoluciones.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/70">
            Verificamos documentos y asignamos turnos antes de que el camión
            salga. Así el puerto te espera a ti, no al revés.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={open}
              className="pg-pulse-cta inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-bold text-navy transition-transform hover:scale-[1.03]"
            >
              <PlayCircle className="size-5" />
              Ver demo en vivo
            </button>
            <a
              href="#flujo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              ¿Cómo funciona?
              <ArrowRight className="size-4" />
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-white/50">
            <MapPin className="size-4 text-accent" />
            Empresas logísticas en Barranquilla, Cartagena y Santa Marta ya usan
            PortGate
          </p>
        </div>

        <div className="relative">
          <div className="pg-float">
            <PortIllustration className="w-full drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
