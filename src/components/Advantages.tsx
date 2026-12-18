import { Download, Gauge, Palette, ShieldCheck } from 'lucide-react';
import { ADVANTAGES, type AdvantageIconName } from '../data/content';

const ICONS: Record<AdvantageIconName, typeof Download> = {
  download: Download,
  shield: ShieldCheck,
  palette: Palette,
  speedometer: Gauge,
};

export function Advantages() {
  return (
    <section
      id="ventajas"
      className="border-b border-zinc-800 bg-linux-ink py-20 text-linux-white lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-linux-orange">
            02 // Ventajas
          </p>
          <h2 className="text-3xl uppercase text-linux-white sm:text-4xl">
            ¿Por qué Linux?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ADVANTAGES.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <article
                key={item.id}
                className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-linux-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-linux-orange/70 hover:shadow-[0_14px_34px_rgba(0,0,0,0.35)] sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-linux-orange/30 bg-linux-orange/12 text-linux-orange transition-colors duration-200 group-hover:bg-linux-orange group-hover:text-linux-void">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span
                    className="font-mono text-xs font-semibold text-zinc-500"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mb-2.5 text-lg uppercase text-linux-white">
                  {item.title}
                </h3>
                <p className="mb-0 text-[0.95rem] leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
