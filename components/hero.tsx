import { ArrowRight } from "lucide-react";
import { FunnelPanel } from "./funnel-panel";

const capabilities = [
  "Landing pages",
  "Sitios web",
  "Funnels de venta",
  "Integración con CRM",
  "Analítica y CRO",
];

export function Hero() {
  return (
    <section id="top" className="relative border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-24">
        <div>
          <p
            className="rise font-mono text-sm uppercase tracking-wider text-primary"
            style={{ ["--i" as string]: 0 }}
          >
            Consultoría comercial y desarrollo digital
          </p>
          <h1
            className="rise mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ ["--i" as string]: 1 }}
          >
            Convertimos tu tráfico en oportunidades de venta.
          </h1>
          <p
            className="rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted"
            style={{ ["--i" as string]: 2 }}
          >
            Somos expertos en desarrollo de sistemas digitales: diseñamos y
            construimos landings, sitios web y funnels pensados para una cosa,
            aumentar la tasa de conversión de tus leads.
          </p>
          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ ["--i" as string]: 3 }}
          >
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-foreground"
            >
              Agendar diagnóstico
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-base font-medium transition-colors hover:border-foreground"
            >
              Ver servicios
            </a>
          </div>
          <ul
            className="rise mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted"
            style={{ ["--i" as string]: 4 }}
          >
            {capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <FunnelPanel />
      </div>
    </section>
  );
}
