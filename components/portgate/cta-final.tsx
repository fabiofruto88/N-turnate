"use client";

import { Check } from "lucide-react";
import { useDemoModal } from "./demo-modal";
import { Reveal } from "./reveal";

const TRUST = [
  "Sin compromiso ni contrato inicial",
  "Demo personalizada para tu operación",
  "Implementación en menos de 2 semanas",
];

export function CtaFinal() {
  const { open } = useDemoModal();

  return (
    <section
      id="cta"
      className="relative scroll-mt-20 overflow-hidden bg-navy py-24 text-white md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <h2 className="text-balance text-3xl font-extrabold leading-tight md:text-5xl">
            ¿Tu empresa mueve camiones a puertos?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/70">
            Agenda una demo de 20 minutos y elimina las devoluciones desde esta
            semana.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={open}
              className="pg-pulse-cta rounded-full bg-accent px-8 py-4 text-sm font-bold text-navy transition-transform hover:scale-[1.03]"
            >
              Agendar demo gratuita
            </button>
            <button
              type="button"
              onClick={open}
              className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              Hablar con un asesor
            </button>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <ul className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            {TRUST.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-white/70"
              >
                <span className="grid size-5 place-items-center rounded-full bg-accent/20 text-accent">
                  <Check className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
