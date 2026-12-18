import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-linux-void/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-linux-orange focus:px-4 focus:py-2.5 focus:font-mono focus:text-sm focus:font-bold focus:text-linux-void focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <nav
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        aria-label="Principal"
      >
        <div className="flex flex-wrap items-center justify-between py-3.5">
          <a
            href="#hero"
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-md font-mono text-lg font-bold tracking-tight text-linux-white"
          >
            <img
              src="/icons/linux.svg"
              alt=""
              width={30}
              height={30}
              className="h-[30px] w-[30px] object-contain brightness-0 invert transition-transform duration-300 group-hover:-rotate-12"
            />
            <span className="uppercase">
              <span className="text-linux-orange">Linux</span> For Noobs
            </span>
          </a>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-zinc-800 bg-linux-surface p-2 text-zinc-100 transition-colors hover:border-linux-orange hover:text-linux-orange lg:hidden"
            aria-controls="navbar-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <ul
            id="navbar-menu"
            className={`${
              isOpen ? 'flex' : 'hidden'
            } mt-3 w-full flex-col gap-1 border-t border-zinc-800 pt-3 lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-t-0 lg:pt-0`}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex min-h-10 w-full items-center rounded-lg px-3 py-2 font-mono text-sm font-medium text-zinc-300 transition-colors duration-200 hover:bg-linux-surface hover:text-linux-orange lg:w-auto"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
