import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Linux For Noobs landing page', () => {
  it('renders the main sections, skip link, and heading hierarchy', () => {
    render(<App />);

    const skipLink = screen.getByRole('link', {
      name: /saltar al contenido principal/i,
    });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /libre, seguro y bajo tu control/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /¿qué es linux\?/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /¿por qué linux\?/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /distribuciones/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /entornos de escritorio/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /aprende más/i }),
    ).toBeInTheDocument();
  });

  it('toggles the mobile navigation menu and closes it on Escape', () => {
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav).toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: /abrir menú/i });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('button', { name: /cerrar menú/i }),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.getByRole('button', { name: /abrir menú/i }),
    ).toHaveAttribute('aria-expanded', 'false');
  });

  it('disambiguates external distribution links with safe attributes', () => {
    render(<App />);

    const distroNames = ['Ubuntu', 'Linux Mint', 'Fedora', 'ZorinOS'];
    for (const name of distroNames) {
      const link = screen.getByRole('link', {
        name: new RegExp(`sitio oficial de ${name}`, 'i'),
      });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
