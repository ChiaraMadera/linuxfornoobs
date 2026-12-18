export function Footer() {
  return (
    <footer className="border-t-[3px] border-linux-orange bg-linux-void py-8 text-linux-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/icons/linux.svg"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 object-contain brightness-0 invert"
          />
          <p className="mb-0 font-mono text-sm font-bold uppercase tracking-wide text-zinc-100">
            ©2026 Linux For Noobs
          </p>
        </div>

        <a
          href="#hero"
          className="inline-flex min-h-10 items-center rounded-lg px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-colors hover:text-linux-orange"
        >
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}
