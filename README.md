# Linux For Noobs

Landing page informativa y educativa pensada para desmitificar Linux y presentarlo como una alternativa moderna, accesible y real para personas que vienen de Windows o macOS.

[Sitio en producción](https://beautiful-dolphin-ddebb7.netlify.app/) · [Diseño en Figma](https://www.figma.com/design/uxqW0Gxd5WBv88C6FgvI9E/Linux-For-Noobs)

---

## Vista previa

| Escritorio (1440×900) | Móvil (390×844) |
| :---: | :---: |
| ![Vista de escritorio de Linux For Noobs](./docs/preview-desktop.png) | <img src="./docs/preview-mobile.png" alt="Vista móvil de Linux For Noobs" width="240" /> |

---

## Acerca del proyecto

Este proyecto nació como ejercicio obligatorio de **Mujeres Programando Futuro** (Fundación Mediapila), siguiendo un proceso completo de desarrollo a partir de un relevamiento con un cliente real:

1. **Relevamiento:** entrevista inicial para definir audiencia, mensaje principal y dudas frecuentes de principiantes.
2. **Diseño en Figma:** arquitectura de información, identidad visual y jerarquía adaptadas al público objetivo.
3. **Implementación y evolución:** desarrollado originalmente en HTML/CSS con Bootstrap 5 y migrado posteriormente a **React, TypeScript y Tailwind CSS v4**, incorporando mejoras de accesibilidad (WCAG AA/AAA) y ritmo visual alternado oscuro/claro.
4. **Despliegue:** publicación continua en Netlify como sitio estático.

## Secciones

| Sección | Contenido |
| :--- | :--- |
| **Inicio (Hero)** | Propuesta de valor principal y acceso directo al recorrido. |
| **Definición** | Qué es Linux, el rol del kernel y la diferencia con GNU/Linux. |
| **¿Por qué Linux?** | Cuatro pilares clave: software libre, seguridad, personalización y rendimiento. |
| **Distribuciones** | Comparativa introductoria de Ubuntu, Linux Mint, Fedora y ZorinOS con enlaces oficiales. |
| **Entornos de Escritorio** | Resumen visual y funcional de GNOME, KDE Plasma y XFCE. |
| **Aprender Más** | Recurso audiovisual introductorio embebido con carga diferida (`loading="lazy"`). |

## Stack y decisiones técnicas

- **React 19 + TypeScript:** componentes modulares desacoplados del contenido (`src/data/content.ts`).
- **Vite 6 + Tailwind CSS v4:** bundling rápido y sistema de tokens CSS mediante `@theme` (`src/index.css`).
- **Lucide React:** iconografía SVG liviana con tree-shaking.
- **Vitest + React Testing Library:** pruebas unitarias y de accesibilidad sobre jerarquía de encabezados, menú móvil y enlaces externos.
- **Accesibilidad:** contraste WCAG AA/AAA en superficies oscuras y claras, enlace para saltar al contenido principal, navegación semántica única con cierre por `Escape`, nombres accesibles desambiguados en enlaces externos y soporte para `prefers-reduced-motion`.

## Estructura del proyecto

```text
linuxfornoobs/
├── docs/                        # Capturas de vista previa para documentación
├── public/
│   ├── icons/                   # Logos SVG (Tux, distros y entornos de escritorio)
│   └── imagenes/                # Recursos gráficos propios (Tux y Linus Torvalds)
├── src/
│   ├── components/              # Componentes de sección (Navbar, Hero, Definition, etc.)
│   ├── data/content.ts          # Datos tipados de navegación y tarjetas
│   ├── test/setup.ts            # Configuración de Vitest y Testing Library
│   ├── App.tsx                  # Composición principal de la landing
│   ├── App.test.tsx             # Pruebas de renderizado y accesibilidad
│   ├── index.css                # Tokens de tema y estilos base con Tailwind v4
│   └── main.tsx                 # Punto de entrada de React
├── index.html                   # Documento base de Vite
├── netlify.toml                 # Configuración de build y publicación en Netlify
├── package.json                 # Dependencias y scripts
├── pnpm-workspace.yaml          # Política de build scripts de pnpm
└── vite.config.ts               # Configuración de Vite, Tailwind y Vitest
```

## Desarrollo local

### Requisitos previos

- [Node.js](https://nodejs.org/) (v20 o superior recomendado)
- [pnpm](https://pnpm.io/)

### Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/ChiaraMadera/linuxfornoobs.git
cd linuxfornoobs

# Instalar dependencias
pnpm install

# Iniciar el servidor de desarrollo
pnpm dev
```

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `pnpm dev` | Inicia el servidor de desarrollo con HMR. |
| `pnpm build` | Ejecuta validación de tipos (`tsc -b`) y genera el bundle en `dist/`. |
| `pnpm preview` | Sirve localmente el build de producción generado en `dist/`. |
| `pnpm test` | Ejecuta la suite de pruebas con Vitest. |

## Despliegue

El repositorio incluye [`netlify.toml`](./netlify.toml) configurado para compilar y publicar automáticamente:

- **Comando de build:** `pnpm build`
- **Directorio de publicación:** `dist`
