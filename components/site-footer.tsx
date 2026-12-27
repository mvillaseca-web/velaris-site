import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-base leading-relaxed text-muted">
            Consultoría comercial y desarrollo de sistemas digitales para
            empresas que quieren convertir más.
          </p>
        </div>
        <nav aria-label="Pie de página" className="flex gap-8 text-sm text-muted">
          <a href="#servicios" className="transition-colors hover:text-foreground">
            Servicios
          </a>
          <a href="#desarrollo" className="transition-colors hover:text-foreground">
            Desarrollo
          </a>
          <a href="#metodo" className="transition-colors hover:text-foreground">
            Método
          </a>
          <a href="#contacto" className="transition-colors hover:text-foreground">
            Contacto
          </a>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-6 py-6 text-sm text-muted">
          © {new Date().getFullYear()} Velaris Consulting. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
