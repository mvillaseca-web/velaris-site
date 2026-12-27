import {
  BarChart3,
  Filter,
  Globe,
  LayoutTemplate,
  Target,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Estrategia comercial",
    description:
      "Definimos dónde se pierden las oportunidades de venta y cómo recuperarlas: propuesta de valor, segmentación y metas de conversión medibles.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing pages de alta conversión",
    description:
      "Páginas diseñadas para una acción concreta. Mensaje claro, estructura probada y velocidad de carga que no frena al lead.",
  },
  {
    icon: Globe,
    title: "Sitios web orientados a resultados",
    description:
      "Sitios corporativos rápidos y bien construidos, donde cada sección tiene un rol dentro del recorrido de compra.",
  },
  {
    icon: Filter,
    title: "Funnels de venta",
    description:
      "Diseñamos el recorrido completo, desde la captación hasta el cierre, con formularios, secuencias y puntos de contacto optimizados.",
  },
  {
    icon: Workflow,
    title: "Sistemas y automatización",
    description:
      "Integramos tu web con CRM, correo, mensajería y herramientas internas para que cada lead llegue a la persona correcta, a tiempo.",
  },
  {
    icon: BarChart3,
    title: "Analítica y optimización",
    description:
      "Medimos cada etapa del funnel y mejoramos de forma continua con pruebas A/B y decisiones basadas en datos.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-sm uppercase tracking-wider text-primary">
            Servicios
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Todo lo que necesitas para vender más desde lo digital.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">
            Unimos visión comercial con ejecución técnica. Un solo equipo
            piensa la estrategia y la construye.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col gap-4 bg-card p-8 transition-colors hover:bg-primary-soft"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary-soft text-primary transition-colors group-hover:bg-card">
                <service.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="text-base leading-relaxed text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
