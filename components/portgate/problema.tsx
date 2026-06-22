import { AlertTriangle, Clock, FileX, TrendingDown } from 'lucide-react'
import { Reveal } from './reveal'

const PAINS = [
  {
    icon: Clock,
    title: 'Horas muertas en fila',
    description:
      'Camiones llegan sin turno y esperan 3, 4, hasta 6 horas afuera del puerto.',
  },
  {
    icon: FileX,
    title: 'Documentación incompleta',
    description:
      'Se detectan errores en papeles solo al llegar — el camión se devuelve con toda la carga.',
  },
  {
    icon: AlertTriangle,
    title: 'Caos en zonas de despacho',
    description:
      'Un camión devuelto en puerto congestionado bloquea a todos los demás.',
  },
  {
    icon: TrendingDown,
    title: 'Pérdidas invisibles',
    description:
      'Horas de conductor, combustible, penalizaciones contractuales — todo se acumula.',
  },
]

export function Problema() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="pg-label text-coral">El problema</p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight text-navy md:text-5xl">
            Cada camión devuelto es dinero, tiempo y reputación perdidos
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((pain, i) => (
            <Reveal
              key={pain.title}
              delay={(i % 4) as 0 | 1 | 2 | 3}
              className="h-full"
            >
              <article className="h-full rounded-2xl border-l-4 border-coral bg-soft p-6 shadow-sm">
                <div className="grid size-11 place-items-center rounded-xl bg-coral/10 text-coral">
                  <pain.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">
                  {pain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {pain.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
