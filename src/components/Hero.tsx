import { ArrowRight, Terminal } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b-[3px] border-linux-orange bg-linux-void py-16 text-linux-white sm:py-24 lg:py-28"
    >
      <div
        className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-75 [mask-image:linear-gradient(to_bottom,white,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-linux-surface px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wide text-linux-orange">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>El futuro es Open Source</span>
            </div>

            <h1 className="mb-6 text-4xl leading-[1.08] uppercase text-linux-white sm:text-5xl lg:text-[3.35rem]">
              Libre, seguro y{' '}
              <span className="text-linux-orange">bajo tu control</span>
            </h1>

            <p className="mb-9 max-w-xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
              Olvidate de las limitaciones. Experimentá la velocidad y seguridad
              del sistema que mueve al mundo.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#ventajas"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-linux-orange px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide text-linux-void shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-linux-orange-hover hover:shadow-[0_10px_28px_rgba(240,148,0,0.3)]"
              >
                <span>Empezar Ahora</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#definicion"
                className="inline-flex min-h-12 items-center rounded-xl border border-zinc-700 bg-linux-surface/70 px-5 py-3 font-mono text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:border-linux-orange/70 hover:text-linux-orange"
              >
                ¿Qué es Linux?
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:col-span-5">
            <div
              className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(240,148,0,0.28)_0%,transparent_68%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative flex aspect-square w-full max-w-[330px] items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_45%,#FFFFFF_0%,#F5F5F2_64%,#FDE8C8_100%)] p-8 ring-2 ring-linux-orange/40 shadow-[0_0_70px_rgba(240,148,0,0.2)] sm:max-w-[370px] sm:p-10">
              <img
                src="/imagenes/pinguino_linux.png"
                alt="Tux, mascota de Linux"
                className="h-auto w-full object-contain mix-blend-multiply transition-transform duration-300 hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
