const steps = [
  {
    title: "Diagnóstico",
    description:
      "Analizamos tu recorrido comercial actual, tus fuentes de leads y los puntos donde se pierden oportunidades.",
    deliverable: "Mapa de oportunidades",
  },
  {
    title: "Diseño del funnel",
    description:
      "Definimos mensajes, etapas, formularios y métricas de cada paso, alineados a tu proceso de ventas.",
    deliverable: "Arquitectura del funnel",
  },
  {
    title: "Desarrollo",
    description:
      "Construimos landings, sitios y sistemas con tecnología moderna, integrados a tus herramientas.",
    deliverable: "Producto en producción",
  },
  {
    title: "Optimización",
    description:
      "Medimos, probamos y ajustamos para elevar la tasa de conversión de forma sostenida.",
    deliverable: "Reportes y mejoras continuas",
  },
];

export function Method() {
  return (
    <section id="metodo" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-sm uppercase tracking-wider text-primary">
            Método de trabajo
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Un proceso claro, de la idea a la conversión.
          </h2>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative flex flex-col gap-4 border-t-2 border-foreground pt-6">
              <span className="font-mono text-sm text-primary">
                Paso {index + 1}
              </span>
              <h3 className="text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-muted">
                {step.description}
              </p>
              <p className="mt-auto pt-2 text-sm">
                <span className="text-muted">Entregable: </span>
                <span className="font-medium">{step.deliverable}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
