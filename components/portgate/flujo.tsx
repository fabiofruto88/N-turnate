"use client";

import { useEffect, useRef, useState } from "react";
import { ClipboardCheck, QrCode, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "./reveal";

const STEPS = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Empresa registra la operación",
    description:
      "Sube datos del vehículo, conductor, documentos y hora estimada de llegada.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Sistema pre-verifica todo",
    description:
      "PortGate revisa documentación, estado del vehículo y confirma disponibilidad del turno — automáticamente.",
  },
  {
    number: "03",
    icon: QrCode,
    title: "Conductor recibe su ventana",
    description:
      "Un código QR o notificación confirma la hora exacta de ingreso al puerto o zona de carga.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Entrada fluida, descarga inmediata",
    description:
      "El camión llega en su ventana, pasa verificación exprés y descarga sin contratiempos.",
  },
];

export function Flujo() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.8;
      const end = vh * 0.2;
      const total = rect.height + (start - end);
      const scrolled = start - rect.top;
      const p = Math.min(1, Math.max(0, scrolled / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeStep = Math.min(
    STEPS.length - 1,
    Math.floor(progress * STEPS.length),
  );

  return (
    <section id="flujo" className="scroll-mt-20 bg-soft py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal className="text-center">
          <p className="pg-label text-accent-600">La solución</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight text-navy md:text-5xl">
            Gestionamos la entrada antes de que el camión salga
          </h2>
        </Reveal>

        <div ref={trackRef} className="relative mt-16 pl-2">
          {/* track line */}
          <div className="absolute bottom-2 left-[27px] top-2 w-1 rounded-full bg-slate/15 md:left-[35px]">
            <div
              className="w-full rounded-full bg-accent transition-[height] duration-150 ease-out"
              style={{ height: `${progress * 100}%` }}
            />
            {/* moving truck */}
            <div
              className="absolute -left-3.5 grid size-9 -translate-y-1/2 place-items-center rounded-full border-2 border-accent bg-white shadow-md transition-[top] duration-150 ease-out"
              style={{ top: `${progress * 100}%` }}
              aria-hidden="true"
            >
              <Truck className="size-4 text-accent-600" />
            </div>
          </div>

          <ol className="flex flex-col gap-10">
            {STEPS.map((step, i) => {
              const reached = i <= activeStep;
              return (
                <li key={step.number} className="relative flex gap-5 md:gap-8">
                  <div
                    className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border-2 transition-colors duration-300 md:size-[72px] ${
                      reached
                        ? "border-accent bg-accent text-navy"
                        : "border-slate/20 bg-white text-slate"
                    }`}
                  >
                    <step.icon className="size-6 md:size-7" />
                  </div>
                  <Reveal
                    delay={(i % 4) as 0 | 1 | 2 | 3}
                    className="flex-1 rounded-2xl border border-slate/10 bg-white p-6 shadow-sm"
                  >
                    <span className="text-sm font-extrabold text-accent-600">
                      {step.number}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-navy md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-slate md:text-base">
                      {step.description}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
