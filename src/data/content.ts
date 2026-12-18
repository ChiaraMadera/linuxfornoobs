export interface NavLink {
  href: string;
  label: string;
}

export type AdvantageIconName = 'download' | 'shield' | 'palette' | 'speedometer';

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  icon: AdvantageIconName;
}

export interface DistributionItem {
  id: string;
  name: string;
  description: string;
  logo: string;
  logoAlt: string;
  url: string;
}

export interface DesktopEnvironmentItem {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  logoAlt: string;
  features: string[];
}

export const NAV_LINKS: NavLink[] = [
  { href: '#hero', label: 'Inicio' },
  { href: '#definicion', label: 'Definición' },
  { href: '#ventajas', label: '¿Por qué Linux?' },
  { href: '#distros', label: 'Distribuciones' },
  { href: '#escritorios', label: 'D.E' },
  { href: '#aprender', label: 'Aprender Más' },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'software-libre',
    title: 'Software Libre',
    description:
      'Código abierto y completamente gratuito. Libertad total para usar, estudiar, modificar y distribuir.',
    icon: 'download',
  },
  {
    id: 'seguridad',
    title: 'Seguridad',
    description:
      'Arquitectura robusta con permisos estrictos. Menos vulnerable a virus y malware que otros sistemas.',
    icon: 'shield',
  },
  {
    id: 'personalizacion',
    title: 'Personalización',
    description:
      'Personaliza cada aspecto de tu sistema. Elige tu entorno de escritorio, temas, y configuraciones.',
    icon: 'palette',
  },
  {
    id: 'rendimiento',
    title: 'Rendimiento',
    description:
      'Optimizado y eficiente. Funciona excelente incluso en hardware antiguo o de recursos limitados.',
    icon: 'speedometer',
  },
];

export const DISTRIBUTIONS: DistributionItem[] = [
  {
    id: 'ubuntu',
    name: 'Ubuntu',
    description:
      'La distribución más popular para principiantes. Fácil de usar, gran comunidad y excelente soporte.',
    logo: '/icons/ubuntu.svg',
    logoAlt: 'Logo Ubuntu',
    url: 'https://ubuntu.com/',
  },
  {
    id: 'linux-mint',
    name: 'Linux Mint',
    description:
      'Elegante y amigable. Basada en Ubuntu pero con un enfoque en la simplicidad y la familiaridad.',
    logo: '/icons/linuxmint.svg',
    logoAlt: 'Logo Linux Mint',
    url: 'https://linuxmint.com/',
  },
  {
    id: 'fedora',
    name: 'Fedora',
    description:
      'Innovadora y moderna. Patrocinada por Red Hat, siempre con las últimas tecnologías.',
    logo: '/icons/fedora.svg',
    logoAlt: 'Logo Fedora',
    url: 'https://getfedora.org/',
  },
  {
    id: 'zorin-os',
    name: 'ZorinOS',
    description:
      'Diseñada para usuarios que migran de Windows o Mac. Interfaz familiar y elegante.',
    logo: '/icons/zorin.svg',
    logoAlt: 'Logo ZorinOS',
    url: 'https://zorinos.com/',
  },
];

export const DESKTOP_ENVIRONMENTS: DesktopEnvironmentItem[] = [
  {
    id: 'gnome',
    name: 'GNOME',
    tagline: 'Simple y Moderno',
    logo: '/icons/gnome.svg',
    logoAlt: 'Logo GNOME',
    features: [
      'Interfaz minimalista y elegante',
      'Gestos táctiles y fluidos',
      'Extensiones para personalizar',
    ],
  },
  {
    id: 'kde',
    name: 'KDE Plasma',
    tagline: 'Altamente personalizable',
    logo: '/icons/kde.svg',
    logoAlt: 'Logo KDE Plasma',
    features: [
      'Personalización ilimitada',
      'Potente y con muchas características',
      'Apariencia similar a Windows',
    ],
  },
  {
    id: 'xfce',
    name: 'XFCE',
    tagline: 'Ligero y Rápido',
    logo: '/icons/xfce.svg',
    logoAlt: 'Logo XFCE',
    features: [
      'Consume pocos recursos',
      'Ideal para hardware antiguo',
      'Estable y confiable',
    ],
  },
];
