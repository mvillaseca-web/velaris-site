const stages = [
  { label: "Visitas", value: "12.480", rate: null, width: 100, tone: "bg-primary/25" },
  { label: "Leads", value: "1.870", rate: "15,0 %", width: 72, tone: "bg-primary/45" },
  { label: "Oportunidades", value: "562", rate: "30,1 %", width: 46, tone: "bg-primary/70" },
  { label: "Ventas cerradas", value: "141", rate: "25,1 %", width: 28, tone: "bg-primary" },
];

export function FunnelPanel() {
  return (
    <figure
      className="rise rounded-2xl border border-border bg-card p-6 shadow-[0_1px_0_rgba(11,20,36,0.04),0_24px_48px_-24px_rgba(11,20,36,0.18)] sm:p-8"
      style={{ ["--i" as string]: 4 }}
      aria-label="Ejemplo ilustrativo de un funnel de conversión"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-sm uppercase tracking-wider text-muted">
            Funnel de conversión
          </p>
          <p className="mt-1 text-lg font-semibold tracking-tight">
            Últimos 30 días
          </p>
        </div>
        <span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary">
          Ejemplo ilustrativo
        </span>
      </div>

      <ol className="mt-8 flex flex-col gap-5">
        {stages.map((stage, index) => (
          <li key={stage.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-muted">{stage.label}</span>
              <span className="flex items-baseline gap-3">
                {stage.rate ? (
                  <span className="font-mono text-primary">{stage.rate}</span>
                ) : null}
                <span className="font-mono text-base font-semibold text-foreground">
                  {stage.value}
                </span>
              </span>
            </div>
            <div className="mt-2 h-3 w-full rounded-full bg-background">
              <div
                className={`grow-x h-3 rounded-full ${stage.tone}`}
                style={{ width: `${stage.width}%`, ["--i" as string]: index }}
              />
            </div>
          </li>
        ))}
      </ol>

      <figcaption className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
        <div>
          <p className="text-sm text-muted">Visita a lead</p>
          <p className="mt-1 font-mono text-2xl font-semibold tracking-tight">
            15,0 %
          </p>
        </div>
        <div>
          <p className="text-sm text-muted">Lead a venta</p>
          <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-primary">
            7,5 %
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
