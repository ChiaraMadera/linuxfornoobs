export function LearnMore() {
  return (
    <section
      id="aprender"
      className="bg-linux-paper py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-linux-orange-text">
            05 // Recursos
          </p>
          <h2 className="mb-3 text-3xl uppercase text-linux-ink sm:text-4xl">
            Aprende Más
          </h2>
          <p className="text-base text-text-muted">
            Explora más sobre Linux y sus distribuciones
          </p>
        </div>

        <div className="mx-auto max-w-[820px] overflow-hidden rounded-2xl border border-zinc-800 bg-linux-ink p-2 shadow-xl sm:p-3">
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe
              className="h-full w-full border-0"
              src="https://www.youtube.com/embed/L906Kti3gzE"
              title="Video introductorio sobre Linux y sus distribuciones"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
