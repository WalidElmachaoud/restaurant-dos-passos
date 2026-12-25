export const RESTAURANT_INFO = {
  name: 'Dos Passos',
  fullName: 'Restaurant Dos Passos',
  city: 'Tanger',
  addressShort: 'Port de Pêche, Locaux 13 & 15',
  addressFull: 'Port de Pêche Artisanale (Tala Tazegwaght), Locaux n° 13 & 15, Tanger 90000, Maroc',
  phoneDisplay: '+212 6 00 51 12 71',
  phoneHref: 'tel:+212600511271',
  whatsappNumber: '212600511271',
  instagramUrl: 'https://www.instagram.com/dos_passos_tanger/',
  instagramHandle: '@dos_passos_tanger',
  mapsUrl: 'https://maps.app.goo.gl/MqQdcg7CroZ6yCai6',
  hoursShort: '12h00 – 23h30 · 7j/7',
  hoursLunch: '12h00 – 16h00',
  hoursDinner: '19h00 – 23h30',
  ratingScore: '4,9 / 5',
  hygieneNote: 'Préparation aux standards HACCP',
};

export function normalizePhoneForWhatsApp(phone?: string): string {
  if (!phone) return RESTAURANT_INFO.whatsappNumber;
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length >= 9 && digits.length <= 10) {
    digits = `212${digits.slice(1)}`;
  }
  return digits.length >= 8 ? digits : RESTAURANT_INFO.whatsappNumber;
}

export function buildWhatsAppUrl(message: string, phoneOverride?: string): string {
  const targetDigits = normalizePhoneForWhatsApp(phoneOverride);
  return `https://wa.me/${targetDigits}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroTable: '/src/assets/images/hero_dos_passos_table_1798217549311.jpg',
  fritureRoyale: '/src/assets/images/dish_friture_royale_1798217550857.jpg',
  poissonGrille: '/src/assets/images/dish_poisson_grille_1798217549371.jpg',
  paellaMariscos: '/src/assets/images/dish_paella_mariscos_1798217549604.jpg',
  portAmbiance: '/src/assets/images/port_tanger_ambiance_1798217552094.jpg',
};

export type MenuCategory =
  | 'all'
  | 'fritures'
  | 'grilles'
  | 'paellas'
  | 'desserts';

export interface MenuCategoryTab {
  id: MenuCategory;
  label: string;
}

export const MENU_CATEGORIES: MenuCategoryTab[] = [
  { id: 'all', label: 'Toute la carte' },
  { id: 'fritures', label: 'Fritures & Entrées' },
  { id: 'grilles', label: 'Poissons Grillés' },
  { id: 'paellas', label: 'Paellas & Plateaux' },
  { id: 'desserts', label: 'Desserts & Boissons' },
];

export interface SpotlightDish {
  id: string;
  title: string;
  subtitle: string;
  origin: string;
  price: string;
  image: string;
  alt: string;
}

export const SPOTLIGHT_DISHES: SpotlightDish[] = [
  {
    id: 'friture-royale',
    title: 'Friture Mixte du Port',
    subtitle: 'Calamars tendres, rougets de roche, anchois et crevettes dorées minute, servis avec citron grillé.',
    origin: 'Spécialité maison · À partager',
    price: '120 DH',
    image: IMAGES.fritureRoyale,
    alt: 'Assiette de friture mixte royale avec calamars, rougets et crevettes au Restaurant Dos Passos',
  },
  {
    id: 'dorade-charbon',
    title: 'Dorade Royale au Charbon',
    subtitle: 'Poisson entier choisi sur notre étal du matin, grillé aux herbes fraîches, ail et huile d’olive.',
    origin: 'Pêche du jour · Grillade entière',
    price: '110 DH',
    image: IMAGES.poissonGrille,
    alt: 'Dorade royale grillée entière aux herbes fraîches et citron',
  },
  {
    id: 'paella-mariscos',
    title: 'Paella aux Fruits de Mer',
    subtitle: 'Riz safrané mijoté au fumet de roche, gambas rouges du Détroit, moules, palourdes et calamars.',
    origin: 'Pour 2 personnes · Préparée à la commande',
    price: '210 DH',
    image: IMAGES.paellaMariscos,
    alt: 'Paella méditerranéenne aux crevettes, moules et calamars servie dans sa poêle traditionnelle',
  },
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  description: string;
  price: string;
  note?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Friture Mixte Dos Passos',
    category: 'fritures',
    description: 'Assortiment généreux de calamars, rougets, merlan et crevettes panés légèrement à l’andalouse.',
    price: '120 DH',
    note: 'Portion généreuse',
  },
  {
    id: 'm2',
    name: 'Calamars Frais Frits',
    category: 'fritures',
    description: 'Anneaux de calamars du port, friture légère et sauce tartare maison au citron.',
    price: '85 DH',
  },
  {
    id: 'm3',
    name: 'Crevettes Pil-Pil à l’Ail',
    category: 'fritures',
    description: 'Crevettes sautées à l’huile d’olive vierge, ail confit, piment doux et persil plat.',
    price: '95 DH',
  },
  {
    id: 'm4',
    name: 'Sardines & Anchois du Matin',
    category: 'fritures',
    description: 'Débarquement direct du port, grillés ou frits selon l’arrivage du jour.',
    price: '55 DH',
  },
  {
    id: 'm5',
    name: 'Salade Marocaine & Poivrons Grillés',
    category: 'fritures',
    description: 'Tomates de saison, oignons doux, poivrons grillés au feu et olives du Rif.',
    price: '35 DH',
  },
  {
    id: 'm6',
    name: 'Dorade Royale Grillée',
    category: 'grilles',
    description: 'Cuisson entière sur braise, chermoula légère à part, accompagnée de frites maison ou légumes.',
    price: '110 DH',
    note: 'Choix sur étal',
  },
  {
    id: 'm7',
    name: 'Loup de Mer (Bar) Sauvage',
    category: 'grilles',
    description: 'Chair fine et nacrée, grillé au gros sel et romarin, filet d’huile d’olive.',
    price: '140 DH',
  },
  {
    id: 'm8',
    name: 'Sole du Détroit Meunière ou Grillée',
    category: 'grilles',
    description: 'Sole fraîche entière saisie minute avec citron confit et persil.',
    price: '130 DH',
  },
  {
    id: 'm9',
    name: 'Brochettes d’Espadon & Gambas',
    category: 'grilles',
    description: 'Pièces marinées au citron et coriandre, grillées à la flamme.',
    price: '125 DH',
  },
  {
    id: 'm10',
    name: 'Paella Royale aux Fruits de Mer (2 pers.)',
    category: 'paellas',
    description: 'Riz safrané, gambas royales, moules, palourdes et calamars mijotés au bouillon de poisson.',
    price: '210 DH',
    note: 'Spécialité',
  },
  {
    id: 'm11',
    name: 'Grand Plateau Iodé du Port (2 pers.)',
    category: 'paellas',
    description: 'Sélection complète grillée : poisson noble entier, gambas, calamars, langoustines et accompagnements.',
    price: '260 DH',
    note: 'Sur arrivage',
  },
  {
    id: 'm12',
    name: 'Tajine de Lotte aux Citrons Confits',
    category: 'paellas',
    description: 'Mijoté traditionnel en terre cuite avec tomates cerises, olives violettes et safran.',
    price: '135 DH',
  },
  {
    id: 'm13',
    name: 'Oranges Fraîches à la Cannelle',
    category: 'desserts',
    description: 'Tranches d’oranges de saison parfumées à l’eau de fleur d’oranger et cannelle.',
    price: '30 DH',
  },
  {
    id: 'm14',
    name: 'Flan Caramel Maison',
    category: 'desserts',
    description: 'Recette traditionnelle tangéroise à la vanille et caramel ambré.',
    price: '35 DH',
  },
  {
    id: 'm15',
    name: 'Thé à la Menthe de Tanger',
    category: 'desserts',
    description: 'Thé vert Gunpowder infusé à la menthe fraîche du jardin.',
    price: '20 DH',
  },
  {
    id: 'm16',
    name: 'Jus d’Orange Pressé ou Citronnade Menthe',
    category: 'desserts',
    description: 'Pressé à la minute, servi bien frais.',
    price: '25 DH',
  },
];

export const GUEST_HIGHLIGHTS = [
  {
    quote:
      'Le poisson vient littéralement des barques à quelques mètres. On choisit sa dorade soi-même et la friture mixte est d’une générosité rare sur le port.',
    author: 'Karim B.',
    context: 'Déjeuner en terrasse · Friture & Dorade',
  },
  {
    quote:
      'Une adresse authentique et sans chichis au cœur du port de pêche de Tanger. Accueil chaleureux, propreté irréprochable et rapport qualité-prix imbattable.',
    author: 'Claire & Marc D.',
    context: 'Dîner au port · Paella aux fruits de mer',
  },
];

export interface DailyCatchItem {
  id: string;
  species: string;
  origin: string;
  preparation: string;
  priceGuide: string;
  availability: string;
  preselectNote: string;
}

export const DAILY_CATCH: DailyCatchItem[] = [
  {
    id: 'dc-dorade',
    species: 'Dorade Royale',
    origin: 'Côtes de Tanger',
    preparation: 'Grillade au charbon ou four',
    priceGuide: '110 DH / pièce',
    availability: 'Arrivage du matin',
    preselectNote: 'Pêche souhaitée : Dorade Royale grillée au charbon',
  },
  {
    id: 'dc-loup',
    species: 'Loup de Mer Sauvage',
    origin: 'Détroit de Gibraltar',
    preparation: 'Grillé au gros sel & romarin',
    priceGuide: '140 DH / pièce',
    availability: 'Quantité limitée',
    preselectNote: 'Pêche souhaitée : Loup de Mer sauvage grillé',
  },
  {
    id: 'dc-sole',
    species: 'Sole du Détroit',
    origin: 'Barques artisanales',
    preparation: 'Meunière ou grillée minute',
    priceGuide: '130 DH / pièce',
    availability: 'Disponible midi & soir',
    preselectNote: 'Pêche souhaitée : Sole du Détroit',
  },
  {
    id: 'dc-gambas',
    species: 'Gambas & Calamar Frais',
    origin: 'Débarquement Quai 13',
    preparation: 'Pil-pil à l’ail ou friture',
    priceGuide: '95 DH / portion',
    availability: 'Arrivage du matin',
    preselectNote: 'Pêche souhaitée : Gambas pil-pil et calamars frais',
  },
];

export const PORT_ACCESS_TIPS = [
  {
    title: 'Accès direct au quai',
    detail: 'Entrée du Port de Pêche Artisanale à 3 min à pied de l’avenue Mohammed VI.',
  },
  {
    title: 'Stationnement facile',
    detail: 'Aire de stationnement disponible le long du quai Tala Tazegwaght.',
  },
  {
    title: 'Tables & groupes',
    detail: 'Réservation en ligne jusqu’à 12 personnes en terrasse ou en salle.',
  },
];

