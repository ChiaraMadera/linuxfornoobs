import { Check } from 'lucide-react';
import { DESKTOP_ENVIRONMENTS } from '../data/content';

export function DesktopEnvironments() {
  return (
    <section
      id="escritorios"
      className="border-b border-zinc-800 bg-linux-ink py-20 text-linux-white lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-linux-orange">
            04 // Entornos de Escritorio
          </p>
          <h2 className="mb-3 text-3xl uppercase text-linux-white sm:text-4xl">
            Entornos de Escritorio
          </h2>
          <p className="text-base leading-relaxed text-zinc-300">
            Un entorno de escritorio es la interfaz gráfica que controla cómo se
            ve y se siente tu sistema. En Linux, puedes elegir el que más te
            guste.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DESKTOP_ENVIRONMENTS.map((de) => (
            <article
              key={de.id}
              className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-linux-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-linux-orange/70 hover:shadow-[0_14px_34px_rgba(0,0,0,0.35)] sm:p-7"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linux-white/95 p-3 shadow-sm">
                <img
                  src={de.logo}
                  alt={de.logoAlt}
                  className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="mb-2 text-lg uppercase text-linux-white">
                {de.name}
              </h3>

              <p className="mb-5 inline-flex w-fit rounded-full border border-linux-orange/35 bg-linux-orange/12 px-3 py-1 font-mono text-xs font-semibold text-linux-orange">
                {de.tagline}
              </p>

              <ul
                role="list"
                className="mt-auto space-y-2.5 border-t border-zinc-800 pt-5 text-sm text-zinc-200"
              >
                {de.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-linux-orange"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
