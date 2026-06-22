import { Anchor, Building2, Factory, Truck } from 'lucide-react'
import { Reveal } from './reveal'

const SEGMENTS = [
  {
    icon: Truck,
    title: 'Empresas transportadoras',
    description:
      'Con tractomulas propias o subcontratadas que llegan a Barranquilla, Cartagena o Santa Marta.',
  },
  {
    icon: Anchor,
    title: 'Navieras y agentes de carga',
    description:
      'Que coordinan cargas de importación y exportación en los puertos del Caribe.',
  },
  {
    icon: Building2,
    title: 'Operadores logísticos 3PL',
    description:
      'Empresas que gestionan la cadena completa desde planta hasta puerto para terceros.',
  },
  {
    icon: Factory,
    title: 'Industrias con despacho propio',
    description:
      'Plantas que despachan carga terrestre a zonas portuarias como Mamonal o Vía 40.',
  },
]

export function ParaQuien() {
  return (
    <section id="para-quien" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="pg-label text-accent-600">Clientes ideales</p>
          <h2 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight text-navy md:text-5xl">
            Para empresas que no pueden permitirse perder un turno en puerto
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SEGMENTS.map((segment, i) => (
            <Reveal key={segment.title} delay={(i % 4) as 0 | 1 | 2 | 3} className="h-full">
              <article className="group h-full rounded-2xl border border-slate/10 bg-soft p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl">
                <div className="grid size-14 place-items-center rounded-2xl bg-navy text-accent transition-colors group-hover:bg-accent group-hover:text-navy">
                  <segment.icon className="size-7" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">
                  {segment.title}
                </h3>
                <p className="mt-2 text-pretty leading-relaxed text-slate">
                  {segment.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
