import { ArrowUpRight } from 'lucide-react';
import { DISTRIBUTIONS } from '../data/content';

export function Distributions() {
  return (
    <section
      id="distros"
      className="border-b border-linux-border bg-linux-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-linux-orange-text">
            03 // Distribuciones
          </p>
          <h2 className="text-3xl uppercase text-linux-ink sm:text-4xl">
            Distribuciones
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {DISTRIBUTIONS.map((distro) => (
            <article
              key={distro.id}
              className="group relative flex h-full flex-col items-start overflow-hidden rounded-2xl border border-linux-border bg-linux-paper/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-linux-orange hover:bg-linux-white hover:shadow-[0_12px_30px_rgba(17,19,21,0.07)] sm:p-7"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 bg-linux-orange/80 transition-colors duration-200 group-hover:bg-linux-orange"
                aria-hidden="true"
              />

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-linux-border bg-linux-white p-2.5 shadow-xs">
                <img
                  src={distro.logo}
                  alt={distro.logoAlt}
                  className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="mb-2 text-xl uppercase text-linux-ink">
                {distro.name}
              </h3>

              <p className="mb-6 flex-1 text-[0.95rem] leading-relaxed text-text-muted">
                {distro.description}
              </p>

              <a
                href={distro.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-linux-ink px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wide text-linux-white transition-all duration-200 hover:bg-linux-orange hover:text-linux-void"
              >
                <span>Sitio Oficial</span>
                <span className="sr-only">
                  {' '}
                  de {distro.name} (abre en una nueva pestaña)
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
