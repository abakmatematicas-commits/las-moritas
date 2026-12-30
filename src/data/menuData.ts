export interface MenuSectionData {
  id: string;
  navLabel: string;
  number: string;
  kicker: string;
  title: string;
  eventType: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  highlightLabel?: string;
}

export const CUSTOM_MENU_MESSAGE =
  'Menú a petición del cliente, se arma a tu gusto. Pregunta por WhatsApp.';

export const EVENT_TYPE_OPTIONS = [
  'Comida casera del día',
  'Menú para diabéticos',
  'Desayuno o cena familiar',
  'Taquiza para evento',
  'Cena navideña o de Año Nuevo',
  'Reunión o pedido especial',
] as const;

/**
 * Número oficial de WhatsApp de Las Moritas (México: 52 + 10 dígitos).
 */
export const WHATSAPP_NUMBER = '525550687724';

export const LOGO_ASSET = '/assets/aistudio/logo_76f6cdb0.webp';

export const CONTACT_INFO = {
  businessName: 'Las Moritas',
  tagline: 'Comida casera con sabor de hogar',
  address:
    'Paseo de Francia 162, Lomas Verdes Tercera Sección, Naucalpan de Juárez, Edo. Mex., 53125',
  phone: '55 5068 7724',
  facebookUrl: 'https://www.facebook.com/lasmoritasdenora',
  facebookLabel: 'facebook.com/lasmoritasdenora',
  schedule: 'Horarios y entregas a coordinar',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_las_moritas_1798555421879.jpg',
  alt: 'Mesa tradicional mexicana de Las Moritas con cazuelas de barro y comida casera.',
};

export const MENU_SECTIONS: MenuSectionData[] = [
  {
    id: 'menu-normal',
    navLabel: 'Menú',
    number: '01',
    kicker: 'Cocina del día',
    title: 'Menú normal',
    eventType: 'Comida casera del día',
    subtitle:
      'Comida casera del día preparada con ingredientes frescos y sazón de hogar.',
    image: '/src/assets/images/menu_normal_1798555422621.jpg',
    imageAlt:
      'Comida casera mexicana servida en plato artesanal sobre mesa de madera.',
  },
  {
    id: 'diabeticos',
    navLabel: 'Diabéticos',
    number: '02',
    kicker: 'Cuidado y sabor',
    title: 'Menú para Diabéticos',
    eventType: 'Menú para diabéticos',
    highlightLabel: 'Opción saludable',
    subtitle:
      'Comidas equilibradas, bajas en azúcar y con poca grasa, pensadas para cuidar su salud sin perder el sabor casero.',
    image: '/src/assets/images/plato_saludable_pollo_verduras_1798557042237.jpg',
    imageAlt:
      'Comida casera ligera y balanceada con verduras frescas en plato de cerámica.',
  },
  {
    id: 'desayunos-cenas',
    navLabel: 'Desayunos',
    number: '03',
    kicker: 'Mañana y noche',
    title: 'Desayunos y cenas',
    eventType: 'Desayuno o cena familiar',
    subtitle:
      'Opciones calientitas y reconfortantes para empezar bien el día o disfrutar una cena en familia.',
    image: '/src/assets/images/desayuno_casero_mexicano_1798557041743.jpg',
    imageAlt:
      'Desayuno casero mexicano servido sobre mesa de madera con luz natural.',
  },
  {
    id: 'taquizas',
    navLabel: 'Taquizas',
    number: '04',
    kicker: 'Banquetes y fiestas',
    title: 'Taquizas para eventos',
    eventType: 'Taquiza para evento',
    subtitle:
      'Cazuelas llenas de sabor para cumpleaños, bautizos, reuniones familiares o fiestas de oficina.',
    image: '/src/assets/images/taquizas_cazuelas_tortillas_1798557039551.jpg',
    imageAlt:
      'Mesa de taquiza con cazuelas de barro y complementos para eventos.',
  },
  {
    id: 'navidad',
    navLabel: 'Navidad',
    number: '05',
    kicker: 'Temporada decembrina',
    title: 'Cenas navideñas y de Año Nuevo',
    eventType: 'Cena navideña o de Año Nuevo',
    subtitle:
      'Platillos tradicionales listos para poner al centro de su mesa y celebrar sin pasar horas en la cocina.',
    image: '/src/assets/images/cenas_navidenas_1798555426152.jpg',
    imageAlt:
      'Mesa festiva decorada para cena navideña y de Año Nuevo en familia.',
  },
];
