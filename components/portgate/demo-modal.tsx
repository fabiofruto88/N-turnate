"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";

type DemoModalContextValue = {
  open: () => void;
};

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function useDemoModal() {
  const ctx = useContext(DemoModalContext);
  if (!ctx)
    throw new Error("useDemoModal must be used within DemoModalProvider");
  return ctx;
}

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const open = useCallback(() => {
    setStatus("idle");
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1100);
  }

  return (
    <DemoModalContext.Provider value={{ open }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Solicitar demo de PortGate"
        >
          <button
            type="button"
            aria-label="Cerrar"
            onClick={close}
            className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="pg-label text-accent-600">Demo gratuita</p>
                <h3 className="mt-1 text-lg font-bold text-navy">
                  Hablemos de tu operación
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar modal"
                className="grid size-9 place-items-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-navy"
              >
                <X className="size-5" />
              </button>
            </div>

            {status === "done" ? (
              <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
                <CheckCircle2 className="size-14 text-accent" />
                <h4 className="text-xl font-bold text-navy">¡Recibido!</h4>
                <p className="text-pretty text-sm leading-relaxed text-slate">
                  Un asesor de PortGate te contactará por WhatsApp en las
                  próximas horas para coordinar tu demo.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                >
                  Listo
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 px-6 py-6"
              >
                <Field label="Nombre" htmlFor="pg-name">
                  <input
                    id="pg-name"
                    required
                    placeholder="Tu nombre"
                    className="pg-input"
                  />
                </Field>
                <Field label="Empresa" htmlFor="pg-company">
                  <input
                    id="pg-company"
                    required
                    placeholder="Nombre de tu empresa"
                    className="pg-input"
                  />
                </Field>
                <Field label="WhatsApp" htmlFor="pg-phone">
                  <input
                    id="pg-phone"
                    required
                    type="tel"
                    placeholder="+57 300 000 0000"
                    className="pg-input"
                  />
                </Field>
                <Field label="Vehículos en flota" htmlFor="pg-fleet">
                  <select id="pg-fleet" className="pg-input" defaultValue="">
                    <option value="" disabled>
                      Selecciona un rango
                    </option>
                    <option>1 - 10</option>
                    <option>11 - 50</option>
                    <option>51 - 200</option>
                    <option>200+</option>
                  </select>
                </Field>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-navy transition-transform hover:scale-[1.02] disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Enviando…
                    </>
                  ) : (
                    "Solicitar demo"
                  )}
                </button>
                <p className="text-center text-xs text-slate">
                  Sin compromiso ni contrato inicial.
                </p>
              </form>
            )}
          </div>

          <style>{`
            .pg-input {
              width: 100%;
              border-radius: 0.75rem;
              border: 1px solid #e2e8f0;
              background: #f8fafc;
              padding: 0.7rem 0.9rem;
              font-size: 0.9rem;
              color: #0a2540;
              outline: none;
              transition: border-color .15s, box-shadow .15s;
            }
            .pg-input:focus {
              border-color: #00c896;
              box-shadow: 0 0 0 3px rgba(0,200,150,.18);
              background:#fff;
            }
          `}</style>
        </div>
      )}
    </DemoModalContext.Provider>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-navy">{label}</span>
      {children}
    </label>
  );
}
