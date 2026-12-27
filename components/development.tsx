import { Check } from "lucide-react";

const principles = [
  "Código a medida, sin plantillas que limiten tu funnel.",
  "Rendimiento y SEO técnico desde el primer día.",
  "Medición instalada antes de lanzar, no después.",
  "Arquitectura lista para crecer con tu operación.",
];

const spec = [
  { label: "Frontend", value: "Next.js · React · TypeScript" },
  { label: "Infraestructura", value: "Vercel · CDN global" },
  { label: "Rendimiento", value: "Core Web Vitals en verde" },
  { label: "Analítica", value: "GA4 · Eventos · Pixeles" },
  { label: "Integraciones", value: "CRM · Email · WhatsApp · Pagos" },
];

export function Development() {
  return (
    <section
      id="desarrollo"
      className="bg-foreground text-background"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
        <div>
          <p className="font-mono text-sm uppercase tracking-wider text-background/60">
            Desarrollo web experto
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Desarrolladores web que entienden de ventas.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-background/70">
            Somos especialistas en construir landings, sitios web y sistemas
            digitales que sostienen un funnel de conversión. Cada decisión
            técnica responde a un objetivo comercial.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            {principles.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span className="text-background/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-background/15 bg-background/5 p-2">
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="size-2.5 rounded-full bg-background/25" />
            <span className="size-2.5 rounded-full bg-background/25" />
            <span className="size-2.5 rounded-full bg-background/25" />
            <span className="ml-3 font-mono text-sm text-background/60">
              stack.velaris
            </span>
          </div>
          <dl className="divide-y divide-background/10 rounded-xl bg-background/5">
            {spec.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <dt className="font-mono text-sm uppercase tracking-wider text-background/60">
                  {row.label}
                </dt>
                <dd className="text-base text-background">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
