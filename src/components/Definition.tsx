import { Lightbulb } from 'lucide-react';

export function Definition() {
  return (
    <section
      id="definicion"
      className="border-b border-linux-border bg-linux-paper py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-linux-orange-text">
            01 // Definición
          </p>
          <h2 className="text-3xl uppercase text-linux-ink sm:text-4xl">
            ¿Qué es Linux?
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-lg leading-relaxed text-text-dark">
              Linux es un sistema operativo de código abierto basado en Unix,
              creado por Linus Torvalds en 1991. Es el núcleo (kernel) que
              gestiona los recursos del hardware y permite que los programas se
              ejecuten.
            </p>

            <aside
              aria-label="Dato clave sobre el kernel"
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-linux-ink text-linux-white shadow-lg"
            >
              <div
                className="flex items-center gap-2 border-b border-zinc-800 bg-linux-surface px-4 py-2.5"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-linux-orange" />
                <span className="ml-2 font-mono text-xs text-zinc-400">
                  kernel-note.txt
                </span>
              </div>
              <div className="border-l-4 border-linux-orange p-5 sm:p-6">
                <p className="mb-0 text-sm leading-relaxed text-zinc-200 sm:text-[0.95rem]">
                  <Lightbulb
                    className="mr-2 inline-block h-4 w-4 align-text-bottom text-linux-orange"
                    aria-hidden="true"
                  />
                  <strong className="font-semibold text-linux-white">
                    Dato clave:
                  </strong>{' '}
                  El kernel es el corazón del sistema que comunica el hardware
                  con el software. El sistema operativo completo incluye el
                  kernel más herramientas, aplicaciones y entornos gráficos.
                  Cuando hablamos de &ldquo;Linux&rdquo;, técnicamente nos
                  referimos al kernel, pero popularmente al sistema operativo
                  completo (GNU/Linux).
                </p>
              </div>
            </aside>
          </div>

          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-linux-border bg-linux-ink shadow-md">
              <div className="flex h-[270px] items-center justify-center p-4">
                <img
                  src="/imagenes/linus_torval.png"
                  alt="Linus Torvalds, creador del kernel Linux"
                  className="max-h-full max-w-full rounded-lg object-contain"
                />
              </div>
              <figcaption className="border-t border-zinc-800 bg-linux-surface px-4 py-2.5 font-mono text-xs text-zinc-300">
                Linus Torvalds · Creador del kernel Linux (1991)
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
