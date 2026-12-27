import { ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contacto" className="px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-8 py-16 text-primary-foreground sm:px-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-sm uppercase tracking-wider text-primary-foreground/70">
            Hablemos
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Descubre cuántas oportunidades de venta estás dejando pasar.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-primary-foreground/80">
            Agenda un diagnóstico sin compromiso. Revisamos tu funnel actual y
            te mostramos dónde está el mayor potencial de mejora en tu tasa de
            conversión.
          </p>
          <a
            href="mailto:contacto@velarisconsulting.cl?subject=Diagn%C3%B3stico%20comercial"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-base font-medium text-foreground transition-opacity hover:opacity-90"
          >
            Agendar diagnóstico
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
