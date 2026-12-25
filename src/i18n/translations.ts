import { MenuCategory } from '../data/restaurantData';
import { MealService, ReservationStatus, SeatingArea } from '../types/reservation';

export type Language = 'fr' | 'en' | 'es' | 'ar';

export const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'ar', label: 'العربية' },
];

export interface LocalizedMenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  description: string;
  price: string;
  note?: string;
  glutenFree?: boolean;
  shareable?: boolean;
}

export interface LocalizedSpotlightDish {
  id: string;
  title: string;
  subtitle: string;
  origin: string;
  price: string;
  alt: string;
  provenance: string;
  preparation: string;
  pairing: string;
  portionInfo: string;
}

export interface LocalizedDailyCatch {
  id: string;
  species: string;
  origin: string;
  preparation: string;
  priceGuide: string;
  availability: string;
  preselectNote: string;
}

export interface LocalizedHarborSpace {
  id: SeatingArea;
  title: string;
  subtitle: string;
  highlight: string;
  bestFor: string;
  hygieneNote: string;
}

export interface TranslationSchema {
  pageTitle: string;
  nav: {
    menu: string;
    port: string;
    access: string;
    myBookings: string;
    reserveCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kickerPort: string;
    kickerCity: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    photoCaption: string;
    openNowPrefix: string;
    nextServicePrefix: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    cuisineLabel: string;
    cuisineValue: string;
    phoneLabel: string;
  };
  menu: {
    sectionEyebrow: string;
    headline: string;
    intro: string;
    reserveWithDish: string;
    viewDetails: string;
    closeDetails: string;
    provenanceLabel: string;
    preparationLabel: string;
    pairingLabel: string;
    portionLabel: string;
    addToTable: string;
    addedToTable: string;
    selectionSummarySingle: string;
    selectionSummaryPlural: string;
    clearSelection: string;
    reserveWithSelection: string;
    dietaryFilters: {
      all: string;
      glutenFree: string;
      shareable: string;
    };
    glutenFreeTag: string;
    shareableTag: string;
    dailyCatchTitle: string;
    dailyCatchSubtitle: string;
    dailyCatchNote: string;
    preselectCatch: string;
    fullMenuTitle: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    emptySearch: string;
    showAllMenu: string;
    categories: Record<MenuCategory, string>;
    spotlights: LocalizedSpotlightDish[];
    dailyCatch: LocalizedDailyCatch[];
    items: LocalizedMenuItem[];
  };
  port: {
    sectionEyebrow: string;
    headline: string;
    description: string;
    ratingCaption: string;
    traceabilityTitle: string;
    traceabilitySubtitle: string;
    highlights: { quote: string; author: string; context: string }[];
    spacesEyebrow: string;
    spacesHeadline: string;
    spacesIntro: string;
    reserveThisSpace: string;
    spaces: LocalizedHarborSpace[];
    accessEyebrow: string;
    accessHeadline: string;
    addressFull: string;
    openMaps: string;
    instagramCta: string;
    hoursSummary: string;
    mapEntry: string;
    mapQuay: string;
    mapHarbor: string;
    accessTips: { title: string; detail: string }[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  reservation: {
    sectionEyebrow: string;
    headline: string;
    subtitle: string;
    tabs: {
      book: string;
      mine: string;
      admin: string;
    };
    signOut: string;
    dateLabel: string;
    presets: {
      today: string;
      tomorrow: string;
      saturday: string;
    };
    guestsLabel: string;
    personSingular: string;
    personPlural: string;
    serviceLabel: string;
    services: Record<MealService, { label: string; hours: string }>;
    timeSlotLabel: string;
    updatingSlots: string;
    slotPast: string;
    slotFull: string;
    slotTablesSuffix: string;
    seatingLabel: string;
    seatingAreas: Record<SeatingArea, { label: string; detail: string }>;
    coordinatesTitle: string;
    removePrefill: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    emailLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitting: string;
    submitSignedIn: string;
    submitGuest: string;
    signedInAs: string;
    googleInfo: string;
    confirmation: {
      badge: string;
      title: string;
      reference: string;
      date: string;
      time: string;
      guests: string;
      space: string;
      holder: string;
      noteLabel: string;
      statusLabel: string;
      statusDesc: string;
      viewMine: string;
      newRequest: string;
      addToCalendar: string;
      print: string;
    };
    mine: {
      loadingSession: string;
      signInTitle: string;
      signInDesc: string;
      signInBtn: string;
      signingIn: string;
      historyFor: string;
      newBookingBtn: string;
      loadingList: string;
      emptyList: string;
      bookNowBtn: string;
      notePrefix: string;
      noNote: string;
      editNote: string;
      saveNote: string;
      cancelEdit: string;
      calendarBtn: string;
      cancelBooking: string;
      noteSaved: string;
      bookingCancelled: string;
    };
    admin: {
      today: string;
      pending: string;
      confirmed: string;
      activeCovers: string;
      signInTitle: string;
      signInDesc: string;
      signInBtn: string;
      notAuthorizedTitle: string;
      notAuthorizedDesc: string;
      switchAccountBtn: string;
      exportCsv: string;
      backToSite: string;
      capacityDateLabel: string;
      slotCapacityTitle: string;
      slotCapacitySubtitle: string;
      slotBlock: string;
      slotReopen: string;
      filters: {
        all: string;
        pending: string;
        confirmed: string;
        completed: string;
        cancelled: string;
      };
      searchPlaceholder: string;
      todayBtn: string;
      clearDate: string;
      loading: string;
      empty: string;
      columns: {
        ref: string;
        guest: string;
        dateTime: string;
        covers: string;
        status: string;
        actions: string;
      };
      actionConfirm: string;
      actionComplete: string;
      actionCancel: string;
      actionDelete: string;
      confirmDelete: string;
      cancelDelete: string;
      editAreaLabel: string;
      whatsappGuest: string;
      deletedNotice: string;
    };
    statuses: Record<ReservationStatus, string>;
    errors: {
      authCancelled: string;
      authOpenFailed: string;
      invalidDate: string;
      pastSlot: string;
      invalidName: string;
      invalidPhone: string;
      invalidEmail: string;
      invalidPartySize: string;
      notesTooLong: string;
      slotFull: string;
      emailNotVerified: string;
      slotJustFilled: string;
      saveFailed: string;
    };
    ics: {
      summaryPrefix: string;
      ref: string;
      guests: string;
      space: string;
      note: string;
      phone: string;
      map: string;
    };
  };
  whatsapp: {
    floatingLabel: string;
    floatingTooltip: string;
    defaultGreeting: string;
    portCta: string;
    confirmationCta: string;
    guestContactLabel: string;
    bookingSummaryTemplate: string;
    guestReminderTemplate: string;
  };
  footer: {
    mapsLabel: string;
    instagramLabel: string;
    adminLabel: string;
  };
  errorBoundary: {
    title: string;
    generic: string;
    permissionDenied: string;
    retry: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    pageTitle: 'Restaurant Dos Passos — Poissons & Fruits de Mer à Tanger',
    nav: {
      menu: 'La Carte',
      port: 'Le Port',
      access: 'Accès',
      myBookings: 'Mes Réservations',
      reserveCta: 'Réserver une table',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      kickerPort: 'Port de Pêche Artisanale',
      kickerCity: 'Tanger, Maroc',
      headline: 'La fraîcheur du port de Tanger, directement dans votre assiette.',
      description:
        'Aux locaux 13 et 15 du port de pêche artisanale, le Restaurant Dos Passos célèbre la cuisine maritime tangéroise : poissons entiers choisis à l’étal, fritures croustillantes et paellas iodées servies face aux barques.',
      primaryCta: 'Réserver une table',
      secondaryCta: 'Découvrir la carte du jour',
      photoCaption: 'Arrivage quotidien des barques artisanales · Tala Tazegwaght',
      openNowPrefix: 'Ouvert actuellement',
      nextServicePrefix: 'Service continu dès 12h00',
      addressLabel: 'Adresse',
      addressValue: 'Port de Pêche, Locaux 13 & 15',
      hoursLabel: 'Horaires',
      hoursValue: '12h00 – 23h30 · 7j/7',
      cuisineLabel: 'Cuisine',
      cuisineValue: 'Poissons choisis sur étal',
      phoneLabel: 'Ligne directe',
    },
    menu: {
      sectionEyebrow: '01. La Carte & Pêche du Jour',
      headline: 'Des assiettes généreuses préparées à la commande.',
      intro:
        'Chaque matin, nos poissons et crustacés arrivent directement des barques du port voisin. Les tarifs ci-dessous reflètent notre carte de saison en dirhams marocains.',
      reserveWithDish: 'Réserver avec ce plat',
      viewDetails: 'Origine & accords',
      closeDetails: 'Fermer la fiche',
      provenanceLabel: 'Provenance portuaire',
      preparationLabel: 'Savoir-faire & cuisson',
      pairingLabel: 'Accord rafraîchissant',
      portionLabel: 'Format conseillé',
      addToTable: 'Ajouter à ma sélection',
      addedToTable: 'Ajouté',
      selectionSummarySingle: 'plat pré-sélectionné pour votre table',
      selectionSummaryPlural: 'plats pré-sélectionnés pour votre table',
      clearSelection: 'Effacer',
      reserveWithSelection: 'Réserver avec cette sélection',
      dietaryFilters: {
        all: 'Tous les styles',
        glutenFree: 'Sans gluten',
        shareable: 'À partager',
      },
      glutenFreeTag: 'Sans gluten',
      shareableTag: 'À partager',
      dailyCatchTitle: 'Étal du Matin · Sélection directe au comptoir',
      dailyCatchSubtitle:
        'Pré-indiquez votre poisson préféré lors de votre réservation afin que notre équipe vous le mette de côté dès votre arrivée.',
      dailyCatchNote: 'Sous réserve de la marée du jour',
      preselectCatch: 'Pré-sélectionner pour ma table',
      fullMenuTitle: 'Menu complet du restaurant',
      searchPlaceholder: 'Rechercher un plat...',
      searchAria: 'Rechercher un plat dans la carte',
      clearSearch: 'Effacer la recherche',
      emptySearch: 'Aucun plat ne correspond à votre recherche dans cette catégorie.',
      showAllMenu: 'Afficher toute la carte',
      categories: {
        all: 'Toute la carte',
        fritures: 'Fritures & Entrées',
        grilles: 'Poissons Grillés',
        paellas: 'Paellas & Plateaux',
        desserts: 'Desserts & Boissons',
      },
      spotlights: [
        {
          id: 'friture-royale',
          title: 'Friture Mixte du Port',
          subtitle:
            'Calamars tendres, rougets de roche, anchois et crevettes dorées minute, servis avec citron grillé.',
          origin: 'Spécialité maison · À partager',
          price: '120 DH',
          alt: 'Assiette de friture mixte royale avec calamars, rougets et crevettes au Restaurant Dos Passos',
          provenance: 'Barques côtières du quai Tala Tazegwaght · Arrivage de 06h30',
          preparation: 'Friture sèche et légère à haute température dans une huile renouvelée à chaque service.',
          pairing: 'Citronnade fraîche à la menthe et salade marocaine aux poivrons grillés.',
          portionInfo: 'Idéal à partager à 2 ou 3 personnes en entrée ou plat principal.',
        },
        {
          id: 'dorade-charbon',
          title: 'Dorade Royale au Charbon',
          subtitle:
            'Poisson entier choisi sur notre étal du matin, grillé aux herbes fraîches, ail et huile d’olive.',
          origin: 'Pêche du jour · Grillade entière',
          price: '110 DH',
          alt: 'Dorade royale grillée entière aux herbes fraîches et citron',
          provenance: 'Pêche à la ligne dans le Détroit de Gibraltar · Sélection au comptoir réfrigéré',
          preparation: 'Saisie entière sur braises vives de chêne vert pour préserver le jus et la peau croustillante.',
          pairing: 'Jus d’orange pressé minute ou thé à la menthe tangérois après le repas.',
          portionInfo: '1 pièce entière (450g–600g) servie avec frites maison ou légumes grillés.',
        },
        {
          id: 'paella-mariscos',
          title: 'Paella aux Fruits de Mer',
          subtitle:
            'Riz safrané mijoté au fumet de roche, gambas rouges du Détroit, moules, palourdes et calamars.',
          origin: 'Pour 2 personnes · Préparée à la commande',
          price: '210 DH',
          alt: 'Paella méditerranéenne aux crevettes, moules et calamars servie dans sa poêle traditionnelle',
          provenance: 'Crustacés et coquillages vivants du port de Tanger · Fumet maison de poissons de roche',
          preparation: 'Cuisson lente en poêle traditionnelle (~25 min) pour un grain nacré et safrané.',
          pairing: 'Salade marocaine fraîche et citronnade maison bien glacée.',
          portionInfo: 'Poêle généreuse pour 2 personnes, servie directement à table.',
        },
      ],
      dailyCatch: [
        {
          id: 'dc-dorade',
          species: 'Dorade Royale',
          origin: 'Côtes de Tanger',
          preparation: 'Grillade au charbon ou four',
          priceGuide: '110 DH / pièce',
          availability: 'Arrivage du matin',
          preselectNote: 'Dorade Royale grillée au charbon',
        },
        {
          id: 'dc-loup',
          species: 'Loup de Mer Sauvage',
          origin: 'Détroit de Gibraltar',
          preparation: 'Grillé au gros sel & romarin',
          priceGuide: '140 DH / pièce',
          availability: 'Quantité limitée',
          preselectNote: 'Loup de Mer sauvage grillé',
        },
        {
          id: 'dc-sole',
          species: 'Sole du Détroit',
          origin: 'Barques artisanales',
          preparation: 'Meunière ou grillée minute',
          priceGuide: '130 DH / pièce',
          availability: 'Disponible midi & soir',
          preselectNote: 'Sole du Détroit',
        },
        {
          id: 'dc-gambas',
          species: 'Gambas & Calamar Frais',
          origin: 'Débarquement Quai 13',
          preparation: 'Pil-pil à l’ail ou friture',
          priceGuide: '95 DH / portion',
          availability: 'Arrivage du matin',
          preselectNote: 'Gambas pil-pil et calamars frais',
        },
      ],
      items: [
        {
          id: 'm1',
          name: 'Friture Mixte Dos Passos',
          category: 'fritures',
          description:
            'Assortiment généreux de calamars, rougets, merlan et crevettes panés légèrement à l’andalouse.',
          price: '120 DH',
          note: 'Portion généreuse',
          shareable: true,
        },
        {
          id: 'm2',
          name: 'Calamars Frais Frits',
          category: 'fritures',
          description: 'Anneaux de calamars du port, friture légère et sauce tartare maison au citron.',
          price: '85 DH',
          shareable: true,
        },
        {
          id: 'm3',
          name: 'Crevettes Pil-Pil à l’Ail',
          category: 'fritures',
          description: 'Crevettes sautées à l’huile d’olive vierge, ail confit, piment doux et persil plat.',
          price: '95 DH',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm4',
          name: 'Sardines & Anchois du Matin',
          category: 'fritures',
          description: 'Débarquement direct du port, grillés ou frits selon l’arrivage du jour.',
          price: '55 DH',
          glutenFree: true,
        },
        {
          id: 'm5',
          name: 'Salade Marocaine & Poivrons Grillés',
          category: 'fritures',
          description: 'Tomates de saison, oignons doux, poivrons grillés au feu et olives du Rif.',
          price: '35 DH',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm6',
          name: 'Dorade Royale Grillée',
          category: 'grilles',
          description:
            'Cuisson entière sur braise, chermoula légère à part, accompagnée de frites maison ou légumes.',
          price: '110 DH',
          note: 'Choix sur étal',
          glutenFree: true,
        },
        {
          id: 'm7',
          name: 'Loup de Mer (Bar) Sauvage',
          category: 'grilles',
          description: 'Chair fine et nacrée, grillé au gros sel et romarin, filet d’huile d’olive.',
          price: '140 DH',
          glutenFree: true,
        },
        {
          id: 'm8',
          name: 'Sole du Détroit Meunière ou Grillée',
          category: 'grilles',
          description: 'Sole fraîche entière saisie minute avec citron confit et persil.',
          price: '130 DH',
          glutenFree: true,
        },
        {
          id: 'm9',
          name: 'Brochettes d’Espadon & Gambas',
          category: 'grilles',
          description: 'Pièces marinées au citron et coriandre, grillées à la flamme.',
          price: '125 DH',
          glutenFree: true,
        },
        {
          id: 'm10',
          name: 'Paella Royale aux Fruits de Mer (2 pers.)',
          category: 'paellas',
          description:
            'Riz safrané, gambas royales, moules, palourdes et calamars mijotés au bouillon de poisson.',
          price: '210 DH',
          note: 'Spécialité',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm11',
          name: 'Grand Plateau Iodé du Port (2 pers.)',
          category: 'paellas',
          description:
            'Sélection complète grillée : poisson noble entier, gambas, calamars, langoustines et accompagnements.',
          price: '260 DH',
          note: 'Sur arrivage',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm12',
          name: 'Tajine de Lotte aux Citrons Confits',
          category: 'paellas',
          description:
            'Mijoté traditionnel en terre cuite avec tomates cerises, olives violettes et safran.',
          price: '135 DH',
          glutenFree: true,
        },
        {
          id: 'm13',
          name: 'Oranges Fraîches à la Cannelle',
          category: 'desserts',
          description: 'Tranches d’oranges de saison parfumées à l’eau de fleur d’oranger et cannelle.',
          price: '30 DH',
          glutenFree: true,
        },
        {
          id: 'm14',
          name: 'Flan Caramel Maison',
          category: 'desserts',
          description: 'Recette traditionnelle tangéroise à la vanille et caramel ambré.',
          price: '35 DH',
          glutenFree: true,
        },
        {
          id: 'm15',
          name: 'Thé à la Menthe de Tanger',
          category: 'desserts',
          description: 'Thé vert Gunpowder infusé à la menthe fraîche du jardin.',
          price: '20 DH',
          glutenFree: true,
        },
        {
          id: 'm16',
          name: 'Jus d’Orange Pressé ou Citronnade Menthe',
          category: 'desserts',
          description: 'Pressé à la minute, servi bien frais.',
          price: '25 DH',
          glutenFree: true,
        },
      ],
    },
    port: {
      sectionEyebrow: '02. L’Esprit du Port',
      headline: 'Un comptoir simple, authentique et exigeant sur la fraîcheur.',
      description:
        'Installé au cœur du Port de Pêche Artisanale (Tala Tazegwaght), le Restaurant Dos Passos cultive une approche sans artifice : vous choisissez votre poisson selon l’arrivage du jour, notre brigade le prépare sous vos yeux selon les standards d’hygiène HACCP, et vous dégustez face aux chalutiers tangérois.',
      ratingCaption: 'Note moyenne saluée pour la fraîcheur et les portions généreuses',
      traceabilityTitle: 'Traçabilité Portuaire',
      traceabilitySubtitle: 'Préparation aux standards HACCP · Circuits courts quotidiens',
      highlights: [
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
      ],
      spacesEyebrow: 'Choisir votre cadre',
      spacesHeadline: 'Trois façons de vivre le port de Tanger.',
      spacesIntro:
        'Sélectionnez l’atmosphère qui correspond à votre repas pour pré-configurer votre réservation en un clic.',
      reserveThisSpace: 'Réserver cet espace',
      spaces: [
        {
          id: 'terrasse_port',
          title: 'Terrasse Vue Port',
          subtitle: 'Au grand air, face au ballet des barques artisanales',
          highlight: 'Brise marine, vue directe sur le bassin de Tala Tazegwaght et lumière dorée en fin d’après-midi.',
          bestFor: 'Idéal pour un déjeuner ensoleillé ou un dîner au coucher du soleil (2 à 12 personnes).',
          hygieneNote: 'Service continu avec dressage soigné et citronniers abritant les tables extérieures.',
        },
        {
          id: 'comptoir_peche',
          title: 'Près de l’Étal du Jour',
          subtitle: 'Au cœur du choix des poissons entiers sur glace pilée',
          highlight: 'Échangez directement avec notre poissonnier pour choisir votre dorade, bar ou sole selon son poids.',
          bestFor: 'Idéal pour les amateurs de poisson entier grillé à la commande.',
          hygieneNote: 'Chaîne du froid contrôlée en continu et poisson préparé devant vous.',
        },
        {
          id: 'salle_interieure',
          title: 'Salle & Cuisine Ouverte',
          subtitle: 'Cadre abrité face aux fourneaux et grillades HACCP',
          highlight: 'Atmosphère conviviale à l’abri du vent du Détroit avec vue directe sur la cuisine ouverte.',
          bestFor: 'Idéal pour les soirées fraîches, les familles et les grands plateaux à partager.',
          hygieneNote: 'Cuisine ouverte répondant aux standards d’hygiène HACCP, friture claire et sans excès.',
        },
      ],
      accessEyebrow: '03. Localisation & Accès',
      accessHeadline: 'Nous retrouver au Port de Pêche de Tanger',
      addressFull: 'Port de Pêche Artisanale (Tala Tazegwaght), Locaux n° 13 & 15, Tanger 90000, Maroc',
      openMaps: 'Ouvrir dans Google Maps',
      instagramCta: 'Suivre @dos_passos_tanger',
      hoursSummary: 'Déjeuner 12h00 – 16h00 · Dîner 19h00 – 23h30',
      mapEntry: 'Entrée Port',
      mapQuay: 'Quai Tala Tazegwaght',
      mapHarbor: 'Bassin des barques artisanales · Tanger',
      accessTips: [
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
      ],
      faqTitle: 'Conseils pratiques avant votre venue',
      faqs: [
        {
          q: 'Comment repérer le restaurant sur le quai sans se tromper ?',
          a: 'Suivez directement les panneaux vers les locaux n° 13 et 15 du quai Tala Tazegwaght. Avec votre code DP-..., vous êtes accueilli sans intermédiaire dès la terrasse.',
        },
        {
          q: 'Peut-on choisir son poisson cru avant la cuisson ?',
          a: 'Oui. Vous pouvez pré-sélectionner une espèce sur notre site ou la choisir directement sur notre étal glacé à votre arrivée avant qu’elle ne passe sur la braise.',
        },
        {
          q: 'Y a-t-il des options adaptées sans gluten ?',
          a: 'Tous nos poissons grillés au charbon, crevettes pil-pil, paellas au safran et tajines sont préparés sans farine ni chapelure.',
        },
      ],
    },
    reservation: {
      sectionEyebrow: '04. Réservation de Table',
      headline: 'Réservez votre table au bord du port.',
      subtitle:
        'Consultez les disponibilités en direct pour le déjeuner ou le dîner et recevez votre référence de réservation instantanée.',
      tabs: {
        book: 'Nouvelle réservation',
        mine: 'Mes réservations',
        admin: 'Espace Gérant',
      },
      signOut: 'Déconnexion',
      dateLabel: 'Date souhaitée',
      presets: {
        today: 'Aujourd’hui',
        tomorrow: 'Demain',
        saturday: 'Samedi',
      },
      guestsLabel: 'Convives',
      personSingular: 'personne',
      personPlural: 'personnes',
      serviceLabel: 'Service',
      services: {
        dejeuner: { label: 'Déjeuner', hours: '12h30 – 15h00' },
        diner: { label: 'Dîner', hours: '19h30 – 21h45' },
      },
      timeSlotLabel: 'Créneau horaire',
      updatingSlots: 'Mise à jour...',
      slotPast: 'Passé',
      slotFull: 'Complet',
      slotTablesSuffix: 'tables',
      seatingLabel: 'Emplacement souhaité',
      seatingAreas: {
        terrasse_port: {
          label: 'Terrasse Vue Port',
          detail: 'Au bord des barques artisanales',
        },
        salle_interieure: {
          label: 'Salle Intérieure',
          detail: 'Ambiance conviviale & abritée',
        },
        comptoir_peche: {
          label: 'Près de l’Étal du Jour',
          detail: 'Vue directe sur la sélection de poissons',
        },
      },
      coordinatesTitle: 'Vos coordonnées',
      removePrefill: 'Retirer cette pré-sélection',
      fullNameLabel: 'Nom complet *',
      fullNamePlaceholder: 'Ex. Youssef El Amrani',
      phoneLabel: 'Téléphone *',
      emailLabel: 'Adresse e-mail *',
      notesLabel: 'Demandes particulières',
      notesPlaceholder: 'Allergies, poisson souhaité, table calme...',
      submitting: 'Enregistrement en cours...',
      submitSignedIn: 'Confirmer ma réservation',
      submitGuest: 'Continuer avec Google et confirmer',
      signedInAs: 'Connecté en tant que',
      googleInfo:
        'La connexion Google permet de sécuriser et retrouver vos réservations à tout moment.',
      confirmation: {
        badge: 'Demande de réservation enregistrée',
        title: 'À bientôt au Restaurant Dos Passos',
        reference: 'Référence',
        date: 'Date',
        time: 'Heure',
        guests: 'Convives',
        space: 'Espace',
        holder: 'Titulaire :',
        noteLabel: 'Note enregistrée :',
        statusLabel: 'Statut actuel :',
        statusDesc:
          'En attente de validation par notre équipe · Suivi disponible dans « Mes réservations ».',
        viewMine: 'Voir mes réservations',
        newRequest: 'Nouvelle demande',
        addToCalendar: 'Ajouter à l’agenda',
        print: 'Imprimer',
      },
      mine: {
        loadingSession: 'Chargement de votre session...',
        signInTitle: 'Accédez à vos réservations',
        signInDesc:
          'Connectez-vous avec votre compte Google pour consulter vos tables réservées, modifier une demande ou annuler une venue.',
        signInBtn: 'Se connecter avec Google',
        signingIn: 'Connexion...',
        historyFor: 'Historique associé à',
        newBookingBtn: 'Nouvelle réservation',
        loadingList: 'Récupération de vos réservations...',
        emptyList: 'Vous n’avez encore aucune réservation enregistrée avec ce compte.',
        bookNowBtn: 'Réserver une table maintenant',
        notePrefix: 'Note :',
        noNote: 'Aucune demande particulière',
        editNote: 'Modifier la note',
        saveNote: 'Enregistrer',
        cancelEdit: 'Annuler',
        calendarBtn: 'Agenda',
        cancelBooking: 'Annuler la réservation',
        noteSaved: 'Votre note a bien été mise à jour.',
        bookingCancelled: 'Réservation annulée.',
      },
      admin: {
        today: 'Aujourd’hui',
        pending: 'En attente',
        confirmed: 'Confirmées',
        activeCovers: 'Couverts actifs',
        signInTitle: 'Accès Espace Administration',
        signInDesc:
          'Connectez-vous avec le compte Google autorisé du restaurant pour gérer les réservations, ajuster les capacités et contacter les clients.',
        signInBtn: 'Connexion Gérant avec Google',
        notAuthorizedTitle: 'Compte non autorisé',
        notAuthorizedDesc:
          'Ce compte Google ne dispose pas des droits d’administration pour le Restaurant Dos Passos.',
        switchAccountBtn: 'Changer de compte Google',
        exportCsv: 'Exporter CSV',
        backToSite: 'Retour au site',
        capacityDateLabel: 'Date des créneaux',
        slotCapacityTitle: 'Capacité des créneaux',
        slotCapacitySubtitle: 'Tables occupées sur 14 pour le',
        slotBlock: 'Fermer',
        slotReopen: 'Rouvrir',
        filters: {
          all: 'Toutes',
          pending: 'En attente',
          confirmed: 'Confirmées',
          completed: 'Honorées',
          cancelled: 'Annulées',
        },
        searchPlaceholder: 'Réf. DP-..., nom, tél.',
        todayBtn: 'Aujourd’hui',
        clearDate: 'Effacer',
        loading: 'Chargement du carnet de réservations...',
        empty: 'Aucune réservation ne correspond aux filtres sélectionnés.',
        columns: {
          ref: 'Réf.',
          guest: 'Client',
          dateTime: 'Date & Heure',
          covers: 'Couverts',
          status: 'Statut',
          actions: 'Actions',
        },
        actionConfirm: 'Confirmer',
        actionComplete: 'Honorée',
        actionCancel: 'Annuler',
        actionDelete: 'Supprimer',
        confirmDelete: 'Confirmer ?',
        cancelDelete: 'Non',
        editAreaLabel: 'Espace',
        whatsappGuest: 'Contacter sur WhatsApp',
        deletedNotice: 'Réservation supprimée.',
      },
      statuses: {
        pending: 'En attente',
        confirmed: 'Confirmée',
        cancelled: 'Annulée',
        completed: 'Honorée',
      },
      errors: {
        authCancelled: 'Connexion annulée. Veuillez réessayer pour valider votre réservation.',
        authOpenFailed: 'Impossible d’ouvrir la connexion Google pour le moment.',
        invalidDate: 'Veuillez choisir une date valide dans les 30 prochains jours.',
        pastSlot:
          'Ce créneau horaire est déjà passé pour aujourd’hui. Veuillez choisir un horaire ultérieur ou demain.',
        invalidName: 'Le nom complet doit contenir entre 2 et 80 caractères.',
        invalidPhone: 'Veuillez saisir un numéro de téléphone valide (ex. +212 6 00 51 12 71).',
        invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
        invalidPartySize: 'Le nombre de convives doit être compris entre 1 et 12 personnes.',
        notesTooLong: 'Les demandes particulières ne doivent pas dépasser 300 caractères.',
        slotFull: 'Ce créneau est complet. Veuillez sélectionner une autre heure ou un autre service.',
        emailNotVerified: 'Votre adresse e-mail Google doit être vérifiée pour confirmer une table.',
        slotJustFilled: 'Ce créneau vient d’être complété. Merci de choisir un autre horaire.',
        saveFailed: 'La réservation n’a pas pu être enregistrée. Veuillez réessayer.',
      },
      ics: {
        summaryPrefix: 'Table au Restaurant Dos Passos',
        ref: 'Référence',
        guests: 'Convives',
        space: 'Espace',
        note: 'Demande',
        phone: 'Téléphone',
        map: 'Plan',
      },
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      floatingTooltip: 'Discuter sur WhatsApp',
      defaultGreeting:
        'Bonjour Restaurant Dos Passos, je souhaite obtenir des renseignements ou réserver une table au port de Tanger.',
      portCta: 'Contacter sur WhatsApp',
      confirmationCta: 'Envoyer sur WhatsApp',
      guestContactLabel: 'WhatsApp',
      bookingSummaryTemplate:
        'Bonjour Restaurant Dos Passos, voici ma demande de réservation : Réf. {code} — {date} à {time}, {guests} pers., {area} (au nom de {name}).',
      guestReminderTemplate:
        'Bonjour {name}, concernant votre réservation {code} au Restaurant Dos Passos ({date} à {time}, {guests} pers.) : statut {status}. À très bientôt au port de Tanger.',
    },
    footer: {
      mapsLabel: 'Google Maps',
      instagramLabel: 'Instagram',
      adminLabel: 'Administration',
    },
    errorBoundary: {
      title: 'Interruption temporaire',
      generic:
        'Un incident technique est survenu lors de la communication avec le service de réservation.',
      permissionDenied:
        'Accès refusé par les règles de sécurité. Veuillez vérifier votre connexion avec votre compte Google vérifié.',
      retry: 'Réessayer',
    },
  },

  en: {
    pageTitle: 'Dos Passos Restaurant — Fresh Fish & Seafood in Tangier',
    nav: {
      menu: 'Menu',
      port: 'The Harbor',
      access: 'Directions',
      myBookings: 'My Bookings',
      reserveCta: 'Book a table',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      kickerPort: 'Artisanal Fishing Port',
      kickerCity: 'Tangier, Morocco',
      headline: 'Fresh from Tangier’s fishing port, straight to your table.',
      description:
        'At Units 13 and 15 of the artisanal fishing harbor, Dos Passos celebrates Tangier’s coastal kitchen: whole fish hand-picked at the counter, crisp fried platters, and saffron seafood paellas served beside the boats.',
      primaryCta: 'Book a table',
      secondaryCta: 'Explore today’s menu',
      photoCaption: 'Daily catch from artisanal fishing boats · Tala Tazegwaght',
      openNowPrefix: 'Open now',
      nextServicePrefix: 'All-day service from 12:00',
      addressLabel: 'Address',
      addressValue: 'Fishing Port, Units 13 & 15',
      hoursLabel: 'Opening Hours',
      hoursValue: '12:00 – 23:30 · Daily',
      cuisineLabel: 'Kitchen',
      cuisineValue: 'Counter-selected fresh fish',
      phoneLabel: 'Direct Line',
    },
    menu: {
      sectionEyebrow: '01. Menu & Daily Catch',
      headline: 'Generous coastal plates cooked to order.',
      intro:
        'Every morning our fish and shellfish arrive directly from neighboring harbor boats. Prices below reflect our seasonal menu in Moroccan dirhams (DH).',
      reserveWithDish: 'Book with this dish',
      viewDetails: 'Origin & pairing',
      closeDetails: 'Close details',
      provenanceLabel: 'Harbor provenance',
      preparationLabel: 'Craft & cooking',
      pairingLabel: 'Recommended pairing',
      portionLabel: 'Portion guide',
      addToTable: 'Add to selection',
      addedToTable: 'Added',
      selectionSummarySingle: 'dish pre-selected for your table',
      selectionSummaryPlural: 'dishes pre-selected for your table',
      clearSelection: 'Clear',
      reserveWithSelection: 'Reserve with this selection',
      dietaryFilters: {
        all: 'All styles',
        glutenFree: 'Gluten-free',
        shareable: 'To share',
      },
      glutenFreeTag: 'Gluten-free',
      shareableTag: 'To share',
      dailyCatchTitle: 'Morning Counter · Direct Fish Selection',
      dailyCatchSubtitle:
        'Pre-select your preferred catch when booking so our kitchen can set it aside for your arrival.',
      dailyCatchNote: 'Subject to daily harbor landing',
      preselectCatch: 'Pre-select for my table',
      fullMenuTitle: 'Full restaurant menu',
      searchPlaceholder: 'Search a dish...',
      searchAria: 'Search dishes on the menu',
      clearSearch: 'Clear search',
      emptySearch: 'No dishes match your search in this category.',
      showAllMenu: 'Show full menu',
      categories: {
        all: 'Full Menu',
        fritures: 'Fried & Starters',
        grilles: 'Grilled Fish',
        paellas: 'Paellas & Platters',
        desserts: 'Desserts & Drinks',
      },
      spotlights: [
        {
          id: 'friture-royale',
          title: 'Harbor Mixed Fry Platter',
          subtitle:
            'Tender calamari, red mullet, anchovies, and golden prawns fried to order with charred lemon.',
          origin: 'House Specialty · To share',
          price: '120 DH',
          alt: 'Mixed fried seafood platter with calamari, red mullet, and prawns at Dos Passos',
          provenance: 'Coastal boats docked along Tala Tazegwaght · 06:30 morning landing',
          preparation: 'Light, dry high-heat frying in fresh oil changed before every service.',
          pairing: 'Fresh mint lemonade & flame-roasted Moroccan pepper salad.',
          portionInfo: 'Ideal to share for 2–3 guests as a starter or main platter.',
        },
        {
          id: 'dorade-charbon',
          title: 'Charcoal-Grilled Sea Bream',
          subtitle:
            'Whole dorade royale chosen from our morning display, charcoal-grilled with herbs, garlic, and olive oil.',
          origin: 'Daily Catch · Whole grill',
          price: '110 DH',
          alt: 'Whole charcoal-grilled sea bream garnished with fresh herbs and lemon',
          provenance: 'Line-caught in the Strait of Gibraltar · Selected straight from our ice counter',
          preparation: 'Seared whole over live holm-oak embers to lock in juices and crisp skin.',
          pairing: 'Freshly pressed Tangier orange juice or hot garden mint tea afterward.',
          portionInfo: 'Whole fish (450g–600g) served with homemade fries or grilled vegetables.',
        },
        {
          id: 'paella-mariscos',
          title: 'Strait Seafood Paella',
          subtitle:
            'Saffron rice simmered in rockfish broth with Strait red prawns, mussels, clams, and calamari.',
          origin: 'For 2 guests · Cooked to order',
          price: '210 DH',
          alt: 'Traditional Mediterranean seafood paella with prawns, mussels, and calamari',
          provenance: 'Live Tangier harbor shellfish & house-simmered rockfish fumet',
          preparation: 'Slow-cooked in a traditional pan (~25 min) for tender saffron-infused grains.',
          pairing: 'Crisp Moroccan tomato salad and chilled mint lemonade.',
          portionInfo: 'Generous pan made for 2 guests, brought straight to your table.',
        },
      ],
      dailyCatch: [
        {
          id: 'dc-dorade',
          species: 'Royal Sea Bream',
          origin: 'Tangier Coast',
          preparation: 'Charcoal-grilled or roasted',
          priceGuide: '110 DH / fish',
          availability: 'Morning landing',
          preselectNote: 'Charcoal-grilled Royal Sea Bream',
        },
        {
          id: 'dc-loup',
          species: 'Wild Sea Bass',
          origin: 'Strait of Gibraltar',
          preparation: 'Sea-salt & rosemary grill',
          priceGuide: '140 DH / fish',
          availability: 'Limited catch',
          preselectNote: 'Wild Sea Bass grilled',
        },
        {
          id: 'dc-sole',
          species: 'Strait Sole',
          origin: 'Artisanal boats',
          preparation: 'Meunière or grilled',
          priceGuide: '130 DH / fish',
          availability: 'Lunch & dinner',
          preselectNote: 'Fresh Strait Sole',
        },
        {
          id: 'dc-gambas',
          species: 'Fresh Prawns & Calamari',
          origin: 'Quay 13 Landing',
          preparation: 'Garlic pil-pil or fried',
          priceGuide: '95 DH / serving',
          availability: 'Morning landing',
          preselectNote: 'Garlic pil-pil prawns & fresh calamari',
        },
      ],
      items: [
        {
          id: 'm1',
          name: 'Dos Passos Mixed Fry Platter',
          category: 'fritures',
          description:
            'Generous assortment of calamari, red mullet, whiting, and prawns lightly dusted Andalusian style.',
          price: '120 DH',
          note: 'Generous portion',
          shareable: true,
        },
        {
          id: 'm2',
          name: 'Fresh Crispy Calamari',
          category: 'fritures',
          description: 'Harbor squid rings lightly fried with homemade lemon tartar sauce.',
          price: '85 DH',
          shareable: true,
        },
        {
          id: 'm3',
          name: 'Garlic Pil-Pil Prawns',
          category: 'fritures',
          description: 'Prawns sautéed in extra-virgin olive oil with roasted garlic, mild chili, and parsley.',
          price: '95 DH',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm4',
          name: 'Morning Sardines & Anchovies',
          category: 'fritures',
          description: 'Straight off the boats, charcoal-grilled or crisp-fried depending on the morning catch.',
          price: '55 DH',
          glutenFree: true,
        },
        {
          id: 'm5',
          name: 'Moroccan Salad & Roasted Peppers',
          category: 'fritures',
          description: 'Seasonal tomatoes, sweet onions, flame-charred peppers, and Rif olives.',
          price: '35 DH',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm6',
          name: 'Charcoal-Grilled Sea Bream',
          category: 'grilles',
          description:
            'Whole fish over embers with mild chermoula on the side, served with homemade fries or vegetables.',
          price: '110 DH',
          note: 'Counter pick',
          glutenFree: true,
        },
        {
          id: 'm7',
          name: 'Wild Sea Bass',
          category: 'grilles',
          description: 'Delicate flaky white flesh, grilled with sea salt, rosemary, and olive oil.',
          price: '140 DH',
          glutenFree: true,
        },
        {
          id: 'm8',
          name: 'Strait Sole Meunière or Grilled',
          category: 'grilles',
          description: 'Whole fresh sole pan-seared to order with preserved lemon and parsley.',
          price: '130 DH',
          glutenFree: true,
        },
        {
          id: 'm9',
          name: 'Swordfish & King Prawn Skewers',
          category: 'grilles',
          description: 'Marinated in lemon and coriander, flame-grilled.',
          price: '125 DH',
          glutenFree: true,
        },
        {
          id: 'm10',
          name: 'Royal Seafood Paella (2 guests)',
          category: 'paellas',
          description:
            'Saffron rice with king prawns, mussels, clams, and calamari simmered in rich fish stock.',
          price: '210 DH',
          note: 'Specialty',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm11',
          name: 'Grand Harbor Seafood Platter (2 guests)',
          category: 'paellas',
          description:
            'Complete grilled feast: whole prime fish, king prawns, calamari, langoustines, and sides.',
          price: '260 DH',
          note: 'Daily landing',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm12',
          name: 'Monkfish Tagine with Preserved Lemons',
          category: 'paellas',
          description: 'Traditional clay-pot slow cook with cherry tomatoes, purple olives, and saffron.',
          price: '135 DH',
          glutenFree: true,
        },
        {
          id: 'm13',
          name: 'Fresh Oranges with Cinnamon',
          category: 'desserts',
          description: 'Seasonal sliced oranges scented with orange blossom water and cinnamon.',
          price: '30 DH',
          glutenFree: true,
        },
        {
          id: 'm14',
          name: 'Homemade Caramel Flan',
          category: 'desserts',
          description: 'Traditional Tangier-style custard with vanilla and amber caramel.',
          price: '35 DH',
          glutenFree: true,
        },
        {
          id: 'm15',
          name: 'Tangier Mint Tea',
          category: 'desserts',
          description: 'Gunpowder green tea steeped with fresh garden mint.',
          price: '20 DH',
          glutenFree: true,
        },
        {
          id: 'm16',
          name: 'Fresh Orange Juice or Mint Lemonade',
          category: 'desserts',
          description: 'Pressed to order and served chilled.',
          price: '25 DH',
          glutenFree: true,
        },
      ],
    },
    port: {
      sectionEyebrow: '02. Harbor Spirit',
      headline: 'An unpretentious harbor table dedicated to pure freshness.',
      description:
        'Located inside Tangier’s Artisanal Fishing Port (Tala Tazegwaght), Restaurant Dos Passos keeps things honest: choose your fish straight from the day’s landing, watch our kitchen prepare it under strict HACCP hygiene standards, and dine overlooking the wooden trawlers.',
      ratingCaption: 'Average guest rating praised for freshness and generous plates',
      traceabilityTitle: 'Harbor Traceability',
      traceabilitySubtitle: 'Prepared to HACCP standards · Direct daily sourcing',
      highlights: [
        {
          quote:
            'The fish comes literally from the boats a few steps away. You pick your sea bream yourself and the mixed fry platter is remarkably generous.',
          author: 'Karim B.',
          context: 'Terrace Lunch · Mixed Fry & Sea Bream',
        },
        {
          quote:
            'An authentic, down-to-earth gem right in Tangier’s fishing harbor. Warm welcome, spotless kitchen, and unbeatable value.',
          author: 'Claire & Marc D.',
          context: 'Harbor Dinner · Seafood Paella',
        },
      ],
      spacesEyebrow: 'Choose your setting',
      spacesHeadline: 'Three ways to experience Tangier’s harbor.',
      spacesIntro:
        'Explore each seating area below and pre-fill your booking with your preferred table vibe in one click.',
      reserveThisSpace: 'Reserve this area',
      spaces: [
        {
          id: 'terrasse_port',
          title: 'Harbor View Terrace',
          subtitle: 'Open-air tables right beside the artisanal fishing boats',
          highlight: 'Ocean breeze, unobstructed views across Tala Tazegwaght basin, and golden sunset light.',
          bestFor: 'Best for sunlit lunches or sunset dinners (2 to 12 guests).',
          hygieneNote: 'Full table service sheltered from traffic right along the boat basin.',
        },
        {
          id: 'comptoir_peche',
          title: 'Morning Fish Display',
          subtitle: 'Steps from the crushed-ice catch counter',
          highlight: 'Speak directly with our fishmonger to pick your exact sea bream, sea bass, or sole.',
          bestFor: 'Best for guests who love hand-selecting whole fish before grilling.',
          hygieneNote: 'Continuous cold chain on crushed ice with custom weight & preparation.',
        },
        {
          id: 'salle_interieure',
          title: 'Open Kitchen Dining Room',
          subtitle: 'Sheltered indoor setting facing our HACCP grill',
          highlight: 'Warm, wind-sheltered ambiance with clear sightlines into the spotless open kitchen.',
          bestFor: 'Best for breezy evenings, families, and shared seafood paellas.',
          hygieneNote: 'Open kitchen certified to HACCP hygiene standards with crisp, non-greasy frying.',
        },
      ],
      accessEyebrow: '03. Location & Directions',
      accessHeadline: 'Find us at Tangier Fishing Port',
      addressFull: 'Artisanal Fishing Port (Tala Tazegwaght), Units 13 & 15, Tangier 90000, Morocco',
      openMaps: 'Open in Google Maps',
      instagramCta: 'Follow @dos_passos_tanger',
      hoursSummary: 'Lunch 12:00 – 16:00 · Dinner 19:00 – 23:30',
      mapEntry: 'Port Gate',
      mapQuay: 'Tala Tazegwaght Quay',
      mapHarbor: 'Artisanal Fishing Basin · Tangier',
      accessTips: [
        {
          title: 'Direct quay access',
          detail: 'Artisanal Fishing Port entrance is a 3-minute walk from Mohammed VI Avenue.',
        },
        {
          title: 'Easy parking',
          detail: 'Quayside parking available right along Tala Tazegwaght.',
        },
        {
          title: 'Tables & groups',
          detail: 'Online booking for up to 12 guests on the harbor terrace or indoors.',
        },
      ],
      faqTitle: 'Helpful tips before you arrive',
      faqs: [
        {
          q: 'How do I find Dos Passos directly on the harbor quay?',
          a: 'Walk straight to Units 13 & 15 on Tala Tazegwaght quay. Show your DP-... booking code for direct, hassle-free seating with no middlemen.',
        },
        {
          q: 'Can I pick my own fish before it is cooked?',
          a: 'Yes. Pre-select your preferred species online or choose it fresh from our crushed-ice display when you arrive.',
        },
        {
          q: 'Do you have gluten-free seafood dishes?',
          a: 'Yes—all charcoal-grilled whole fish, garlic pil-pil prawns, saffron paellas, and monkfish tagines are cooked without flour or breading.',
        },
      ],
    },
    reservation: {
      sectionEyebrow: '04. Table Reservation',
      headline: 'Reserve your table by the harbor.',
      subtitle:
        'Check real-time availability for lunch or dinner and receive your instant booking reference code.',
      tabs: {
        book: 'New booking',
        mine: 'My bookings',
        admin: 'Manager Desk',
      },
      signOut: 'Sign out',
      dateLabel: 'Preferred date',
      presets: {
        today: 'Today',
        tomorrow: 'Tomorrow',
        saturday: 'Saturday',
      },
      guestsLabel: 'Guests',
      personSingular: 'guest',
      personPlural: 'guests',
      serviceLabel: 'Service',
      services: {
        dejeuner: { label: 'Lunch', hours: '12:30 – 15:00' },
        diner: { label: 'Dinner', hours: '19:30 – 21:45' },
      },
      timeSlotLabel: 'Time slot',
      updatingSlots: 'Updating...',
      slotPast: 'Passed',
      slotFull: 'Full',
      slotTablesSuffix: 'tables',
      seatingLabel: 'Preferred area',
      seatingAreas: {
        terrasse_port: {
          label: 'Harbor View Terrace',
          detail: 'Beside the artisanal boats',
        },
        salle_interieure: {
          label: 'Indoor Dining Room',
          detail: 'Cozy & sheltered setting',
        },
        comptoir_peche: {
          label: 'Near the Fish Display',
          detail: 'Direct view of the fresh catch',
        },
      },
      coordinatesTitle: 'Your contact details',
      removePrefill: 'Remove selection',
      fullNameLabel: 'Full name *',
      fullNamePlaceholder: 'e.g. Youssef El Amrani',
      phoneLabel: 'Phone *',
      emailLabel: 'Email address *',
      notesLabel: 'Special requests',
      notesPlaceholder: 'Allergies, preferred fish, quiet table...',
      submitting: 'Saving booking...',
      submitSignedIn: 'Confirm my reservation',
      submitGuest: 'Continue with Google & confirm',
      signedInAs: 'Signed in as',
      googleInfo: 'Google Sign-In secures your booking so you can view or update it anytime.',
      confirmation: {
        badge: 'Reservation request saved',
        title: 'See you soon at Dos Passos',
        reference: 'Reference',
        date: 'Date',
        time: 'Time',
        guests: 'Guests',
        space: 'Area',
        holder: 'Guest:',
        noteLabel: 'Saved note:',
        statusLabel: 'Current status:',
        statusDesc: 'Awaiting confirmation by our team · Track status anytime in "My bookings".',
        viewMine: 'View my bookings',
        newRequest: 'New request',
        addToCalendar: 'Add to calendar',
        print: 'Print',
      },
      mine: {
        loadingSession: 'Loading your session...',
        signInTitle: 'Access your bookings',
        signInDesc:
          'Sign in with Google to view your reserved tables, update special requests, or cancel a booking.',
        signInBtn: 'Sign in with Google',
        signingIn: 'Signing in...',
        historyFor: 'Bookings linked to',
        newBookingBtn: 'New booking',
        loadingList: 'Loading your reservations...',
        emptyList: 'You do not have any reservations saved with this account yet.',
        bookNowBtn: 'Book a table now',
        notePrefix: 'Note:',
        noNote: 'No special requests',
        editNote: 'Edit note',
        saveNote: 'Save',
        cancelEdit: 'Cancel',
        calendarBtn: 'Calendar',
        cancelBooking: 'Cancel booking',
        noteSaved: 'Your note has been updated.',
        bookingCancelled: 'Booking cancelled.',
      },
      admin: {
        today: 'Today',
        pending: 'Pending',
        confirmed: 'Confirmed',
        activeCovers: 'Active covers',
        signInTitle: 'Administration Access',
        signInDesc:
          'Sign in with the restaurant’s authorized Google manager account to confirm bookings, adjust slot capacities, and message guests.',
        signInBtn: 'Manager Google Sign-In',
        notAuthorizedTitle: 'Unauthorized Account',
        notAuthorizedDesc:
          'This Google account does not have administration permissions for Dos Passos.',
        switchAccountBtn: 'Switch Google account',
        exportCsv: 'Export CSV',
        backToSite: 'Back to website',
        capacityDateLabel: 'Slot date',
        slotCapacityTitle: 'Time-slot capacity',
        slotCapacitySubtitle: 'Booked tables out of 14 for',
        slotBlock: 'Block',
        slotReopen: 'Reopen',
        filters: {
          all: 'All',
          pending: 'Pending',
          confirmed: 'Confirmed',
          completed: 'Completed',
          cancelled: 'Cancelled',
        },
        searchPlaceholder: 'Ref. DP-..., name, phone',
        todayBtn: 'Today',
        clearDate: 'Clear',
        loading: 'Loading reservation ledger...',
        empty: 'No reservations match the current filters.',
        columns: {
          ref: 'Ref.',
          guest: 'Guest',
          dateTime: 'Date & Time',
          covers: 'Guests',
          status: 'Status',
          actions: 'Actions',
        },
        actionConfirm: 'Confirm',
        actionComplete: 'Completed',
        actionCancel: 'Cancel',
        actionDelete: 'Delete',
        confirmDelete: 'Delete?',
        cancelDelete: 'No',
        editAreaLabel: 'Area',
        whatsappGuest: 'Message on WhatsApp',
        deletedNotice: 'Reservation removed.',
      },
      statuses: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        cancelled: 'Cancelled',
        completed: 'Completed',
      },
      errors: {
        authCancelled: 'Sign-in cancelled. Please try again to confirm your table.',
        authOpenFailed: 'Unable to open Google Sign-In right now.',
        invalidDate: 'Please select a valid date within the next 30 days.',
        pastSlot: 'This time slot has already passed for today. Please choose a later slot or tomorrow.',
        invalidName: 'Full name must be between 2 and 80 characters.',
        invalidPhone: 'Please enter a valid phone number (e.g. +212 6 00 51 12 71).',
        invalidEmail: 'Please enter a valid email address.',
        invalidPartySize: 'Party size must be between 1 and 12 guests.',
        notesTooLong: 'Special requests must not exceed 300 characters.',
        slotFull: 'This time slot is full. Please select another time or meal service.',
        emailNotVerified: 'Your Google email address must be verified to confirm a table.',
        slotJustFilled: 'This time slot just filled up. Please choose another time.',
        saveFailed: 'Your booking could not be saved. Please try again.',
      },
      ics: {
        summaryPrefix: 'Table at Restaurant Dos Passos',
        ref: 'Reference',
        guests: 'Guests',
        space: 'Area',
        note: 'Request',
        phone: 'Phone',
        map: 'Map',
      },
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      floatingTooltip: 'Chat on WhatsApp',
      defaultGreeting:
        'Hello Dos Passos Restaurant, I would like information or to book a table at Tangier fishing port.',
      portCta: 'Message on WhatsApp',
      confirmationCta: 'Send on WhatsApp',
      guestContactLabel: 'WhatsApp',
      bookingSummaryTemplate:
        'Hello Dos Passos Restaurant, here is my table booking: Ref. {code} — {date} at {time}, {guests} guests, {area} ({name}).',
      guestReminderTemplate:
        'Hello {name}, regarding your booking {code} at Dos Passos Restaurant ({date} at {time}, {guests} guests): status is {status}. See you soon at Tangier harbor.',
    },
    footer: {
      mapsLabel: 'Google Maps',
      instagramLabel: 'Instagram',
      adminLabel: 'Administration',
    },
    errorBoundary: {
      title: 'Temporary interruption',
      generic: 'A technical issue occurred while communicating with the reservation service.',
      permissionDenied:
        'Access denied by security rules. Please check that you are signed in with a verified Google account.',
      retry: 'Try again',
    },
  },

  ar: {
    pageTitle: 'مطعم دوس باسوس — أسماك طازجة وفواكه البحر بطنجة',
    nav: {
      menu: 'قائمة الطعام',
      port: 'الميناء',
      access: 'الموقع',
      myBookings: 'حجوزاتي',
      reserveCta: 'احجز طاولة',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      kickerPort: 'ميناء الصيد التقليدي',
      kickerCity: 'طنجة، المغرب',
      headline: 'طراوة بحر طنجة من قوارب الصيد مباشرة إلى مائدتكم.',
      description:
        'في المحلين 13 و15 بميناء الصيد التقليدي، يحتفي مطعم دوس باسوس بالمطبخ البحري الطنجاوي: أسماك كاملة تختارونها بأنفسكم، مقليات مقرمشة وبايلا بفواكه البحر تقدم أمام قوارب الصيادين.',
      primaryCta: 'احجز طاولة',
      secondaryCta: 'اكتشف قائمة اليوم',
      photoCaption: 'صيد يومي طازج من قوارب الصيد التقليدي · تالا تازغواغت',
      openNowPrefix: 'مفتوح الآن',
      nextServicePrefix: 'الخدمة متواصلة من 12:00',
      addressLabel: 'العنوان',
      addressValue: 'ميناء الصيد، المحلان 13 و15',
      hoursLabel: 'أوقات العمل',
      hoursValue: '12:00 – 23:30 · يومياً',
      cuisineLabel: 'المطبخ',
      cuisineValue: 'اختيار مباشر من عرض اليوم',
      phoneLabel: 'الهاتف المباشر',
    },
    menu: {
      sectionEyebrow: '01. قائمة الطعام وصيد اليوم',
      headline: 'أطباق سخية تُحضّر عند الطلب.',
      intro:
        'كل صباح تصلنا الأسماك وفواكه البحر مباشرة من القوارب المجاورة بالميناء. الأسعار أدناه بالدرهم المغربي.',
      reserveWithDish: 'احجز مع هذا الطبق',
      viewDetails: 'المصدر والتقديم',
      closeDetails: 'إغلاق التفاصيل',
      provenanceLabel: 'المصدر البحري',
      preparationLabel: 'طريقة التحضير والطهي',
      pairingLabel: 'المشروب المرافق المقترح',
      portionLabel: 'الحصة المقترحة',
      addToTable: 'أضف لاختياري',
      addedToTable: 'تمت الإضافة',
      selectionSummarySingle: 'طبق مختار لطاولتكم',
      selectionSummaryPlural: 'أطباق مختارة لطاولتكم',
      clearSelection: 'مسح',
      reserveWithSelection: 'احجز مع هذا الاختيار',
      dietaryFilters: {
        all: 'كل الأنواع',
        glutenFree: 'خالٍ من الغلوتين',
        shareable: 'للمشاركة',
      },
      glutenFreeTag: 'خالٍ من الغلوتين',
      shareableTag: 'للمشاركة',
      dailyCatchTitle: 'عرض الصباح · اختيار مباشر للأسماك',
      dailyCatchSubtitle:
        'حدد نوع السمك المفضل لديك مسبقاً عند الحجز ليحتفظ به فريقنا فور وصولك.',
      dailyCatchNote: 'حسب حصيلة الصيد اليومي',
      preselectCatch: 'اختيار مسبق لطاولتي',
      fullMenuTitle: 'القائمة الكاملة للمطعم',
      searchPlaceholder: 'ابحث عن طبق...',
      searchAria: 'البحث في قائمة الطعام',
      clearSearch: 'مسح البحث',
      emptySearch: 'لا توجد أطباق مطابقة لبحثك في هذا القسم.',
      showAllMenu: 'عرض القائمة كاملة',
      categories: {
        all: 'كل الأطباق',
        fritures: 'المقليات والمقبلات',
        grilles: 'الأسماك المشوية',
        paellas: 'البايلا والطواجن',
        desserts: 'التحلية والمشروبات',
      },
      spotlights: [
        {
          id: 'friture-royale',
          title: 'تشكيلة مقليات الميناء',
          subtitle: 'كالامار طري، سلطان إبراهيم، أنشوبة وقمرون مقلي عند الطلب مع الليمون المشوي.',
          origin: 'تخصص الدار · للمشاركة',
          price: '120 درهم',
          alt: 'طبق مقليات بحرية مشكلة مع الكالامار والقمرون في مطعم دوس باسوس',
          provenance: 'قوارب الصيد التقليدي برصيف تالا تازغواغت · صيد الفجر',
          preparation: 'قلي جاف وخفيف بدرجة حرارة مضبوطة وزيت متجدد لكل خدمة.',
          pairing: 'ليموناضة طازجة بالنعناع وسلطة مغربية بالفلفل المشوي.',
          portionInfo: 'مثالي للمشاركة بين شخصين أو ثلاثة كمقبلات أو طبق رئيسي.',
        },
        {
          id: 'dorade-charbon',
          title: 'سمك الدوراد المشوي على الفحم',
          subtitle: 'سمكة كاملة تختارها من عرض الصباح، مشوية بالأعشاب الطازجة والثوم وزيت الزيتون.',
          origin: 'صيد اليوم · شواء كامل',
          price: '110 درهم',
          alt: 'سمك الدوراد مشوي كامل بالأعشاب الطازجة والليمون',
          provenance: 'صيد بالصنارة في مضيق جبل طارق · اختيار مباشر من عرض الثلج',
          preparation: 'شواء كامل على جمر الفحم الطبيعي للحفاظ على طراوة اللحم وقرمشة الجلد.',
          pairing: 'عصير برتقال طازج معصور عند الطلب أو شاي بالنعناع الطنجاوي.',
          portionInfo: 'سمكة كاملة (450–600 غ) تقدم مع بطاطس منزلية أو خضر مشوية.',
        },
        {
          id: 'paella-mariscos',
          title: 'بايلا بفواكه البحر',
          subtitle: 'أرز بالزعفران مطهو في مرق السمك مع قمرون المضيق الأحمر، بلح البحر والكالامار.',
          origin: 'لشخصين · تُحضّر عند الطلب',
          price: '210 درهم',
          alt: 'بايلا متوسطية بفواكه البحر والقمرون والكالامار',
          provenance: 'محار وقمرون طازج من ميناء طنجة مع مرق سمك الصخور المنزلي',
          preparation: 'طهي هادئ في المقلاة التقليدية (~25 دقيقة) لأرز متشرب بنكهة الزعفران.',
          pairing: 'سلطة مغربية طازجة وليموناضة باردة بالنعناع.',
          portionInfo: 'مقلاة سخية مخصصة لشخصين تقدم مباشرة إلى الطاولة.',
        },
      ],
      dailyCatch: [
        {
          id: 'dc-dorade',
          species: 'سمك الدوراد الملكي',
          origin: 'سواحل طنجة',
          preparation: 'شواء على الفحم أو بالفرن',
          priceGuide: '110 درهم / قطعة',
          availability: 'وصول صباحي',
          preselectNote: 'سمك الدوراد الملكي مشوي على الفحم',
        },
        {
          id: 'dc-loup',
          species: 'سمك القاروص البري',
          origin: 'مضيق جبل طارق',
          preparation: 'مشوي بالملح وإكليل الجبل',
          priceGuide: '140 درهم / قطعة',
          availability: 'كمية محدودة',
          preselectNote: 'سمك القاروص البري مشوي',
        },
        {
          id: 'dc-sole',
          species: 'سمك موسى (الصول)',
          origin: 'قوارب الصيد التقليدي',
          preparation: 'مقلي بالزبدة أو مشوي',
          priceGuide: '130 درهم / قطعة',
          availability: 'متوفر غداءً وعشاءً',
          preselectNote: 'سمك موسى طازج',
        },
        {
          id: 'dc-gambas',
          species: 'قمرون وكالامار طازج',
          origin: 'رصيف 13 بالميناء',
          preparation: 'بيل-بيل بالثوم أو مقلي',
          priceGuide: '95 درهم / حصة',
          availability: 'وصول صباحي',
          preselectNote: 'قمرون بيل-بيل وكالامار طازج',
        },
      ],
      items: [
        {
          id: 'm1',
          name: 'مقليات دوس باسوس المشكلة',
          category: 'fritures',
          description: 'تشكيلة سخية من الكالامار، سلطان إبراهيم، الميرلان والقمرون مقلية على الطريقة الأندلسية.',
          price: '120 درهم',
          note: 'حصة سخية',
          shareable: true,
        },
        {
          id: 'm2',
          name: 'حلقات كالامار طازجة مقلية',
          category: 'fritures',
          description: 'كالامار الميناء الطازج، قلي خفيف مع صلصة التارتار المنزلية بالليمون.',
          price: '85 درهم',
          shareable: true,
        },
        {
          id: 'm3',
          name: 'قمرون بيل-بيل بالثوم',
          category: 'fritures',
          description: 'قمرون سوتيه بزيت الزيتون البكر مع الثوم المحمر والفلفل الحلو والبقدونس.',
          price: '95 درهم',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm4',
          name: 'سردين وأنشوبة الصباح',
          category: 'fritures',
          description: 'مباشرة من القوارب، مشوي أو مقلي حسب صيد اليوم.',
          price: '55 درهم',
          glutenFree: true,
        },
        {
          id: 'm5',
          name: 'سلطة مغربية وفلفل مشوي',
          category: 'fritures',
          description: 'طماطم موسمية، بصل حلو، فلفل مشوي على النار وزيتون الريف.',
          price: '35 درهم',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm6',
          name: 'سمك الدوراد المشوي',
          category: 'grilles',
          description: 'مشوي بالكامل على الجمر مع شرمولة خفيفة جانبية وبطاطس منزلية أو خضر.',
          price: '110 درهم',
          note: 'اختيار من العرض',
          glutenFree: true,
        },
        {
          id: 'm7',
          name: 'سمك القاروص (البار) البري',
          category: 'grilles',
          description: 'لحم أبيض طري مشوي بالملح البحري وإكليل الجبل وزيت الزيتون.',
          price: '140 درهم',
          glutenFree: true,
        },
        {
          id: 'm8',
          name: 'سمك موسى (الصول) مشوي أو مونيير',
          category: 'grilles',
          description: 'سمكة كاملة طازجة مطهوة عند الطلب مع الليمون المرقد والبقدونس.',
          price: '130 درهم',
          glutenFree: true,
        },
        {
          id: 'm9',
          name: 'أسياخ سمك أبو سيف والقمرون',
          category: 'grilles',
          description: 'قطع متبلة بالليمون والكزبرة مشوية على اللهب.',
          price: '125 درهم',
          glutenFree: true,
        },
        {
          id: 'm10',
          name: 'بايلا ملكية بفواكه البحر (لشخصين)',
          category: 'paellas',
          description: 'أرز بالزعفران، قمرون ملكي، بلح البحر، محار وكالامار مطهوة بمرق السمك.',
          price: '210 درهم',
          note: 'تخصص المطعم',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm11',
          name: 'الطبق البحري الكبير للميناء (لشخصين)',
          category: 'paellas',
          description: 'تشكيلة مشوية متكاملة: سمك فاخر كامل، قمرون، كالامار، لانغوستين ومرافقات.',
          price: '260 درهم',
          note: 'حسب الوصول',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm12',
          name: 'طاجين اللوط بالليمون المرقد',
          category: 'paellas',
          description: 'مطهو تقليدياً في الطاجين الفخاري مع الطماطم الكرزية والزيتون والزعفران.',
          price: '135 درهم',
          glutenFree: true,
        },
        {
          id: 'm13',
          name: 'برتقال طازج بالقرفة',
          category: 'desserts',
          description: 'شرائح برتقال موسمي معطرة بماء الزهر والقرفة.',
          price: '30 درهم',
          glutenFree: true,
        },
        {
          id: 'm14',
          name: 'فلان كراميل منزلي',
          category: 'desserts',
          description: 'وصفة طنجاوية تقليدية بالفانيليا والكراميل.',
          price: '35 درهم',
          glutenFree: true,
        },
        {
          id: 'm15',
          name: 'شاي بالنعناع الطنجاوي',
          category: 'desserts',
          description: 'شاي أخضر منقوع بالنعناع الطازج.',
          price: '20 درهم',
          glutenFree: true,
        },
        {
          id: 'm16',
          name: 'عصير برتقال طازج أو ليموناضة بالنعناع',
          category: 'desserts',
          description: 'معصور عند الطلب ويقدم بارداً.',
          price: '25 درهم',
          glutenFree: true,
        },
      ],
    },
    port: {
      sectionEyebrow: '02. روح الميناء',
      headline: 'مائدة بسيطة وأصيلة لا تساوم على طراوة السمك.',
      description:
        'في قلب ميناء الصيد التقليدي (تالا تازغواغت)، يحافظ مطعم دوس باسوس على أسلوب صادق وبسيط: تختارون سمككم من صيد اليوم، يحضّره فريقنا أمامكم وفق معايير السلامة الغذائية HACCP، وتستمتعون بوجبتكم أمام قوارب الصيد.',
      ratingCaption: 'معدل التقييم المشاد به لطراوة الأسماك وسخاء الحصص',
      traceabilityTitle: 'مصدر بحري موثوق',
      traceabilitySubtitle: 'تحضير وفق معايير HACCP · تزويد يومي مباشر',
      highlights: [
        {
          quote:
            'السمك يأتي حرفياً من القوارب على بعد أمتار قليلة. تختار سمكك بنفسك وطبق المقليات المشكلة سخي للغاية.',
          author: 'كريم ب.',
          context: 'غداء على التراس · مقليات ودوراد',
        },
        {
          quote:
            'عنوان أصيل وبلا تكلف في قلب ميناء الصيد بطنجة. استقبال دافئ، نظافة ممتازة وجودة رائعة مقابل السعر.',
          author: 'كلير ومارك د.',
          context: 'عشاء بالميناء · بايلا فواكه البحر',
        },
      ],
      spacesEyebrow: 'اختر أجواء جلستك',
      spacesHeadline: 'ثلاثة فضاءات لتجربة ميناء طنجة.',
      spacesIntro:
        'تعرّف على كل فضاء واضغط للحجز المباشر مع تحديد مكان جلوسك المفضل تلقائياً.',
      reserveThisSpace: 'احجز هذا الفضاء',
      spaces: [
        {
          id: 'terrasse_port',
          title: 'تراس مطل على الميناء',
          subtitle: 'جلسة في الهواء الطلق أمام قوارب الصيادين',
          highlight: 'نسيم البحر وإطلالة مباشرة على حوض تالا تازغواغت وألوان الغروب الذهبية.',
          bestFor: 'مثالي لوجبات الغداء المشمسة أو عشاء الغروب (من 2 إلى 12 ضيفاً).',
          hygieneNote: 'خدمة طاولات مباشرة على رصيف الميناء الهادئ.',
        },
        {
          id: 'comptoir_peche',
          title: 'قرب عرض صيد اليوم',
          subtitle: 'على مقربة من طاولة الثلج والأسماك الطازجة',
          highlight: 'تواصل مباشرة مع بائع السمك لاختيار سمكة الدوراد أو القاروص أو موسى حسب وزنها.',
          bestFor: 'مثالي لعشاق اختيار السمك الكامل طازجاً قبل الشواء مباشرة.',
          hygieneNote: 'سلسلة تبريد مستمرة على الثلج وتحضير فوري أمامكم.',
        },
        {
          id: 'salle_interieure',
          title: 'القاعة والمطبخ المفتوح',
          subtitle: 'جلسة محمية أمام الشواية ومعايير HACCP',
          highlight: 'أجواء دافئة محمية من رياح المضيق مع رؤية مباشرة للمطبخ النظيف المفتوح.',
          bestFor: 'مثالي للأمسيات الباردة والعائلات وأطباق البايلا المشتركة.',
          hygieneNote: 'مطبخ مفتوح بمعايير السلامة الغذائية HACCP وقلي خفيف ونظيف.',
        },
      ],
      accessEyebrow: '03. الموقع والوصول',
      accessHeadline: 'موقعنا في ميناء الصيد بطنجة',
      addressFull: 'ميناء الصيد التقليدي (تالا تازغواغت)، المحلان 13 و15، طنجة 90000، المغرب',
      openMaps: 'فتح في خرائط جوجل',
      instagramCta: 'تابعنا على إنستغرام',
      hoursSummary: 'الغداء 12:00 – 16:00 · العشاء 19:00 – 23:30',
      mapEntry: 'مدخل الميناء',
      mapQuay: 'رصيف تالا تازغواغت',
      mapHarbor: 'حوض قوارب الصيد التقليدي · طنجة',
      accessTips: [
        {
          title: 'وصول مباشر للرصيف',
          detail: 'مدخل ميناء الصيد التقليدي على بعد 3 دقائق سيراً من شارع محمد السادس.',
        },
        {
          title: 'موقف سيارات ميسّر',
          detail: 'مساحة لوقوف السيارات متوفرة على طول رصيف تالا تازغواغت.',
        },
        {
          title: 'الطاولات والمجموعات',
          detail: 'إمكانية الحجز الإلكتروني حتى 12 شخصاً في التراس أو القاعة الداخلية.',
        },
      ],
      faqTitle: 'نصائح عملية قبل زيارتكم',
      faqs: [
        {
          q: 'كيف أصل مباشرة إلى المطعم داخل الميناء؟',
          a: 'اتجه مباشرة إلى المحلين رقم 13 و15 برصيف تالا تازغواغت. قدّم رمز حجزك DP-... لاستقبال مباشر دون وسطاء.',
        },
        {
          q: 'هل يمكن اختيار السمك طازجاً قبل الطهي؟',
          a: 'نعم، يمكنك تحديد السمك المفضل عبر الموقع أو اختياره بنفسك من عرض الثلج فور وصولك قبل وضعه على الجمر.',
        },
        {
          q: 'هل تتوفر أطباق خالية من الغلوتين؟',
          a: 'نعم، جميع الأسماك المشوية على الفحم وقمرون بيل-بيل والبايلا بالزعفران والطاجين تُحضّر بدون دقيق.',
        },
      ],
    },
    reservation: {
      sectionEyebrow: '04. حجز طاولة',
      headline: 'احجز طاولتك على ضفاف الميناء.',
      subtitle:
        'تعرّف على الأوقات المتاحة مباشرة للغداء أو العشاء واحصل فوراً على رمز تأكيد حجزك.',
      tabs: {
        book: 'حجز جديد',
        mine: 'حجوزاتي',
        admin: 'فضاء المسير',
      },
      signOut: 'تسجيل الخروج',
      dateLabel: 'التاريخ المطلوب',
      presets: {
        today: 'اليوم',
        tomorrow: 'غداً',
        saturday: 'السبت',
      },
      guestsLabel: 'الأشخاص',
      personSingular: 'شخص',
      personPlural: 'أشخاص',
      serviceLabel: 'الفترة',
      services: {
        dejeuner: { label: 'الغداء', hours: '12:30 – 15:00' },
        diner: { label: 'العشاء', hours: '19:30 – 21:45' },
      },
      timeSlotLabel: 'الموعد الزمني',
      updatingSlots: 'جاري التحديث...',
      slotPast: 'منتهٍ',
      slotFull: 'ممتلئ',
      slotTablesSuffix: 'طاولات',
      seatingLabel: 'المكان المفضل',
      seatingAreas: {
        terrasse_port: {
          label: 'تراس مطل على الميناء',
          detail: 'بجوار قوارب الصيد التقليدي',
        },
        salle_interieure: {
          label: 'القاعة الداخلية',
          detail: 'أجواء دافئة ومحمية',
        },
        comptoir_peche: {
          label: 'قرب عرض صيد اليوم',
          detail: 'إطلالة مباشرة على اختيار الأسماك',
        },
      },
      coordinatesTitle: 'بيانات التواصل',
      removePrefill: 'إزالة الاختيار المسبق',
      fullNameLabel: 'الاسم الكامل *',
      fullNamePlaceholder: 'مثال: يوسف العمراني',
      phoneLabel: 'رقم الهاتف *',
      emailLabel: 'البريد الإلكتروني *',
      notesLabel: 'طلبات خاصة',
      notesPlaceholder: 'حساسية، نوع السمك المفضل، طاولة هادئة...',
      submitting: 'جاري تسجيل الحجز...',
      submitSignedIn: 'تأكيد حجزي',
      submitGuest: 'المتابعة عبر جوجل والتأكيد',
      signedInAs: 'متصل بالحساب',
      googleInfo: 'تسجيل الدخول عبر جوجل يحفظ حجزك ويتيح لك متابعته أو تعديله في أي وقت.',
      confirmation: {
        badge: 'تم تسجيل طلب الحجز بنجاح',
        title: 'مرحباً بكم في مطعم دوس باسوس',
        reference: 'المرجع',
        date: 'التاريخ',
        time: 'الساعة',
        guests: 'الضيوف',
        space: 'المكان',
        holder: 'صاحب الحجز:',
        noteLabel: 'الملاحظة المسجلة:',
        statusLabel: 'الحالة الحالية:',
        statusDesc: 'في انتظار تأكيد فريقنا · يمكنكم المتابعة في قسم « حجوزاتي ».',
        viewMine: 'عرض حجوزاتي',
        newRequest: 'حجز آخر',
        addToCalendar: 'إضافة للتقويم',
        print: 'طباعة',
      },
      mine: {
        loadingSession: 'جاري تحميل جلستك...',
        signInTitle: 'الوصول إلى حجوزاتك',
        signInDesc: 'سجّل الدخول بحساب جوجل للاطلاع على طاولاتك المحجوزة أو تعديل الملاحظات أو إلغاء الحجز.',
        signInBtn: 'تسجيل الدخول عبر جوجل',
        signingIn: 'جاري الاتصال...',
        historyFor: 'سجل الحجوزات المرتبط بالحساب',
        newBookingBtn: 'حجز جديد',
        loadingList: 'جاري تحميل حجوزاتك...',
        emptyList: 'لا توجد أي حجوزات مسجلة بهذا الحساب بعد.',
        bookNowBtn: 'احجز طاولة الآن',
        notePrefix: 'ملاحظة:',
        noNote: 'لا توجد طلبات خاصة',
        editNote: 'تعديل الملاحظة',
        saveNote: 'حفظ',
        cancelEdit: 'إلغاء',
        calendarBtn: 'التقويم',
        cancelBooking: 'إلغاء الحجز',
        noteSaved: 'تم تحديث ملاحظتك بنجاح.',
        bookingCancelled: 'تم إلغاء الحجز.',
      },
      admin: {
        today: 'اليوم',
        pending: 'قيد الانتظار',
        confirmed: 'مؤكدة',
        activeCovers: 'الضيوف النشطون',
        signInTitle: 'فضاء الإدارة والتحكم',
        signInDesc:
          'سجّل الدخول بحساب جوجل المعتمد للمطعم لإدارة الحجوزات وتعديل سعة المواعيد والتواصل مع الزبائن.',
        signInBtn: 'دخول المسير عبر جوجل',
        notAuthorizedTitle: 'حساب غير مصرح له',
        notAuthorizedDesc:
          'هذا الحساب لا يملك صلاحيات الإدارة لمطعم دوس باسوس.',
        switchAccountBtn: 'تبديل حساب جوجل',
        exportCsv: 'تصدير CSV',
        backToSite: 'العودة إلى الموقع',
        capacityDateLabel: 'تاريخ المواعيد',
        slotCapacityTitle: 'سعة المواعيد الزمنية',
        slotCapacitySubtitle: 'الطاولات المحجوزة من أصل 14 ليوم',
        slotBlock: 'إغلاق',
        slotReopen: 'فتح',
        filters: {
          all: 'الكل',
          pending: 'قيد الانتظار',
          confirmed: 'مؤكدة',
          completed: 'مكتملة',
          cancelled: 'ملغاة',
        },
        searchPlaceholder: 'المرجع DP-..، الاسم، الهاتف',
        todayBtn: 'اليوم',
        clearDate: 'مسح',
        loading: 'جاري تحميل سجل الحجوزات...',
        empty: 'لا توجد حجوزات مطابقة للفلاتر المحددة.',
        columns: {
          ref: 'المرجع',
          guest: 'الزبون',
          dateTime: 'التاريخ والساعة',
          covers: 'العدد',
          status: 'الحالة',
          actions: 'الإجراءات',
        },
        actionConfirm: 'تأكيد',
        actionComplete: 'تمت',
        actionCancel: 'إلغاء',
        actionDelete: 'حذف',
        confirmDelete: 'حذف؟',
        cancelDelete: 'لا',
        editAreaLabel: 'المكان',
        whatsappGuest: 'مراسلة عبر واتساب',
        deletedNotice: 'تم حذف الحجز.',
      },
      statuses: {
        pending: 'قيد الانتظار',
        confirmed: 'مؤكد',
        cancelled: 'ملغى',
        completed: 'مكتمل',
      },
      errors: {
        authCancelled: 'تم إلغاء تسجيل الدخول. يرجى المحاولة مرة أخرى لتأكيد الحجز.',
        authOpenFailed: 'تعذر فتح نافذة تسجيل الدخول عبر جوجل حالياً.',
        invalidDate: 'يرجى اختيار تاريخ صالح خلال الـ 30 يوماً القادمة.',
        pastSlot: 'هذا الموعد قد انقضى لهذا اليوم. يرجى اختيار موعد لاحق أو يوم غد.',
        invalidName: 'يجب أن يتراوح الاسم الكامل بين حرفين و80 حرفاً.',
        invalidPhone: 'يرجى إدخال رقم هاتف صحيح (مثال: +212 6 00 51 12 71).',
        invalidEmail: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
        invalidPartySize: 'يجب أن يتراوح عدد الضيوف بين 1 و12 شخصاً.',
        notesTooLong: 'يجب ألا تتجاوز الطلبات الخاصة 300 حرف.',
        slotFull: 'هذا الموعد ممتلئ بالكامل. يرجى اختيار موعد أو فترة أخرى.',
        emailNotVerified: 'يجب أن يكون بريد جوجل الخاص بك موثقاً لتأكيد الطاولة.',
        slotJustFilled: 'اكتمل هذا الموعد للتو. يرجى اختيار توقيت آخر.',
        saveFailed: 'تعذر حفظ الحجز. يرجى المحاولة مرة أخرى.',
      },
      ics: {
        summaryPrefix: 'طاولة في مطعم دوس باسوس',
        ref: 'المرجع',
        guests: 'الضيوف',
        space: 'المكان',
        note: 'الطلب',
        phone: 'الهاتف',
        map: 'الموقع',
      },
    },
    whatsapp: {
      floatingLabel: 'واتساب',
      floatingTooltip: 'تواصل عبر واتساب',
      defaultGreeting:
        'السلام عليكم مطعم دوس باسوس، أود الاستفسار أو حجز طاولة في ميناء طنجة.',
      portCta: 'تواصل عبر واتساب',
      confirmationCta: 'إرسال عبر واتساب',
      guestContactLabel: 'واتساب',
      bookingSummaryTemplate:
        'السلام عليكم مطعم دوس باسوس، هذه تفاصيل حجزي: المرجع {code} — {date} الساعة {time}، {guests} أشخاص، {area} ({name}).',
      guestReminderTemplate:
        'مرحباً {name}، بخصوص حجزكم {code} في مطعم دوس باسوس ({date} الساعة {time}، {guests} أشخاص): الحالة {status}. مرحباً بكم في ميناء طنجة.',
    },
    footer: {
      mapsLabel: 'خرائط جوجل',
      instagramLabel: 'إنستغرام',
      adminLabel: 'الإدارة',
    },
    errorBoundary: {
      title: 'توقف مؤقت',
      generic: 'حدث عطل تقني أثناء الاتصال بخدمة الحجوزات.',
      permissionDenied: 'تم رفض الوصول وفق قواعد الأمان. يرجى التحقق من تسجيل الدخول بحساب جوجل موثق.',
      retry: 'إعادة المحاولة',
    },
  },

  es: {
    pageTitle: 'Restaurante Dos Passos — Pescados y Mariscos en Tánger',
    nav: {
      menu: 'La Carta',
      port: 'El Puerto',
      access: 'Cómo llegar',
      myBookings: 'Mis Reservas',
      reserveCta: 'Reservar mesa',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      kickerPort: 'Puerto de Pesca Artesanal',
      kickerCity: 'Tánger, Marruecos',
      headline: 'La frescura del puerto de Tánger, directamente en su plato.',
      description:
        'En los locales 13 y 15 del puerto pesquero artesanal, el Restaurante Dos Passos celebra la cocina marinera tangerina: pescados enteros elegidos en el mostrador, frituras crujientes y paellas de marisco servidas frente a las barcas.',
      primaryCta: 'Reservar mesa',
      secondaryCta: 'Descubrir la carta del día',
      photoCaption: 'Llegada diaria de las barcas artesanales · Tala Tazegwaght',
      openNowPrefix: 'Abierto ahora',
      nextServicePrefix: 'Servicio continuo desde las 12:00',
      addressLabel: 'Dirección',
      addressValue: 'Puerto Pesquero, Locales 13 y 15',
      hoursLabel: 'Horario',
      hoursValue: '12:00 – 23:30 · Todos los días',
      cuisineLabel: 'Cocina',
      cuisineValue: 'Pescado fresco elegido en mostrador',
      phoneLabel: 'Línea directa',
    },
    menu: {
      sectionEyebrow: '01. La Carta y Pesca del Día',
      headline: 'Platos generosos preparados al momento.',
      intro:
        'Cada mañana, nuestros pescados y mariscos llegan directamente de las barcas del puerto vecino. Los precios siguientes corresponden a nuestra carta de temporada en dírhams marroquíes.',
      reserveWithDish: 'Reservar con este plato',
      viewDetails: 'Origen y maridaje',
      closeDetails: 'Cerrar ficha',
      provenanceLabel: 'Procedencia del puerto',
      preparationLabel: 'Elaboración y cocción',
      pairingLabel: 'Acompañamiento ideal',
      portionLabel: 'Formato recomendado',
      addToTable: 'Añadir a mi selección',
      addedToTable: 'Añadido',
      selectionSummarySingle: 'plato preseleccionado para su mesa',
      selectionSummaryPlural: 'platos preseleccionados para su mesa',
      clearSelection: 'Vaciar',
      reserveWithSelection: 'Reservar con esta selección',
      dietaryFilters: {
        all: 'Toda la selección',
        glutenFree: 'Sin gluten',
        shareable: 'Para compartir',
      },
      glutenFreeTag: 'Sin gluten',
      shareableTag: 'Para compartir',
      dailyCatchTitle: 'Mostrador de la Mañana · Selección directa',
      dailyCatchSubtitle:
        'Indique con antelación su pescado preferido al reservar para que nuestro equipo se lo aparte al llegar.',
      dailyCatchNote: 'Según la captura del día',
      preselectCatch: 'Preseleccionar para mi mesa',
      fullMenuTitle: 'Carta completa del restaurante',
      searchPlaceholder: 'Buscar un plato...',
      searchAria: 'Buscar un plato en la carta',
      clearSearch: 'Borrar búsqueda',
      emptySearch: 'Ningún plato coincide con su búsqueda en esta categoría.',
      showAllMenu: 'Mostrar toda la carta',
      categories: {
        all: 'Toda la carta',
        fritures: 'Frituras y Entrantes',
        grilles: 'Pescados a la Brasa',
        paellas: 'Paellas y Mariscadas',
        desserts: 'Postres y Bebidas',
      },
      spotlights: [
        {
          id: 'friture-royale',
          title: 'Fritura Mixta del Puerto',
          subtitle:
            'Calamares tiernos, salmonetes de roca, boquerones y gambas doradas al instante, servidos con limón asado.',
          origin: 'Especialidad de la casa · Para compartir',
          price: '120 DH',
          alt: 'Fuente de fritura mixta del puerto con calamares, salmonetes y gambas en el Restaurante Dos Passos',
          provenance: 'Barcas costeras del muelle Tala Tazegwaght · Desembarco de las 06:30',
          preparation: 'Fritura seca y ligera a alta temperatura en aceite limpio renovado en cada servicio.',
          pairing: 'Limonada fresca con hierbabuena y ensalada marroquí con pimientos asados.',
          portionInfo: 'Ideal para compartir entre 2 o 3 personas como entrante o plato principal.',
        },
        {
          id: 'dorade-charbon',
          title: 'Dorada Real a la Brasa',
          subtitle:
            'Pescado entero elegido en nuestro mostrador de la mañana, asado con hierbas frescas, ajo y aceite de oliva.',
          origin: 'Pesca del día · Pieza entera a la brasa',
          price: '110 DH',
          alt: 'Dorada real entera a la brasa con hierbas frescas y limón',
          provenance: 'Pesca artesanal con anzuelo en el Estrecho de Gibraltar · Selección sobre hielo',
          preparation: 'Asada entera sobre brasas de encina para conservar su jugosidad y piel crujiente.',
          pairing: 'Zumo de naranja recién exprimido o té verde con hierbabuena al estilo de Tánger.',
          portionInfo: '1 pieza entera (450g–600g) acompañada de patatas caseras o verduras a la brasa.',
        },
        {
          id: 'paella-mariscos',
          title: 'Paella de Mariscos',
          subtitle:
            'Arroz al azafrán cocinado en caldo de pescado de roca, gambones del Estrecho, mejillones, almejas y calamares.',
          origin: 'Para 2 personas · Preparada al momento',
          price: '210 DH',
          alt: 'Paella mediterránea de mariscos con gambas, mejillones y calamares en su paellera tradicional',
          provenance: 'Mariscos y moluscos vivos del puerto de Tánger · Fumet casero de pescado de roca',
          preparation: 'Cocción lenta en paellera tradicional (~25 min) para un grano suelto y lleno de sabor.',
          pairing: 'Ensalada marroquí fresca y limonada casera bien fría.',
          portionInfo: 'Paellera generosa para 2 personas servida directamente en su mesa.',
        },
      ],
      dailyCatch: [
        {
          id: 'dc-dorade',
          species: 'Dorada Real',
          origin: 'Costas de Tánger',
          preparation: 'A la brasa de carbón o al horno',
          priceGuide: '110 DH / pieza',
          availability: 'Llegada de la mañana',
          preselectNote: 'Dorada Real a la brasa',
        },
        {
          id: 'dc-loup',
          species: 'Lubina Salvaje',
          origin: 'Estrecho de Gibraltar',
          preparation: 'A la sal gruesa y romero',
          priceGuide: '140 DH / pieza',
          availability: 'Cantidad limitada',
          preselectNote: 'Lubina salvaje a la brasa',
        },
        {
          id: 'dc-sole',
          species: 'Lenguado del Estrecho',
          origin: 'Barcas artesanales',
          preparation: 'A la meunière o a la plancha',
          priceGuide: '130 DH / pieza',
          availability: 'Disponible mediodía y noche',
          preselectNote: 'Lenguado del Estrecho',
        },
        {
          id: 'dc-gambas',
          species: 'Gambas y Calamar Fresco',
          origin: 'Desembarco Muelle 13',
          preparation: 'Al pil-pil de ajo o fritura',
          priceGuide: '95 DH / ración',
          availability: 'Llegada de la mañana',
          preselectNote: 'Gambas al pil-pil y calamares frescos',
        },
      ],
      items: [
        {
          id: 'm1',
          name: 'Fritura Mixta Dos Passos',
          category: 'fritures',
          description:
            'Surtido generoso de calamares, salmonetes, pescadilla y gambas con ligero rebozado andaluz.',
          price: '120 DH',
          note: 'Ración generosa',
          shareable: true,
        },
        {
          id: 'm2',
          name: 'Calamares Frescos Fritos',
          category: 'fritures',
          description: 'Anillas de calamar del puerto, fritura ligera y salsa tártara casera al limón.',
          price: '85 DH',
          shareable: true,
        },
        {
          id: 'm3',
          name: 'Gambas al Pil-Pil con Ajo',
          category: 'fritures',
          description: 'Gambas salteadas en aceite de oliva virgen, ajo confitado, guindilla suave y perejil.',
          price: '95 DH',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm4',
          name: 'Sardinas y Boquerones de la Mañana',
          category: 'fritures',
          description: 'Directos de las barcas del puerto, a la brasa o fritos según la captura del día.',
          price: '55 DH',
          glutenFree: true,
        },
        {
          id: 'm5',
          name: 'Ensalada Marroquí y Pimientos Asados',
          category: 'fritures',
          description: 'Tomates de temporada, cebolla dulce, pimientos asados al fuego y aceitunas del Rif.',
          price: '35 DH',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm6',
          name: 'Dorada Real a la Brasa',
          category: 'grilles',
          description:
            'Asada entera sobre brasas, chermoula suave aparte, con patatas caseras o verduras.',
          price: '110 DH',
          note: 'Elegida en mostrador',
          glutenFree: true,
        },
        {
          id: 'm7',
          name: 'Lubina (Róbalo) Salvaje',
          category: 'grilles',
          description: 'Carne fina y nacarada, asada con sal gruesa, romero y un hilo de aceite de oliva.',
          price: '140 DH',
          glutenFree: true,
        },
        {
          id: 'm8',
          name: 'Lenguado del Estrecho Meunière o a la Plancha',
          category: 'grilles',
          description: 'Lenguado entero fresco hecho al momento con limón confitado y perejil.',
          price: '130 DH',
          glutenFree: true,
        },
        {
          id: 'm9',
          name: 'Brochetas de Pez Espada y Gambones',
          category: 'grilles',
          description: 'Trozos marinados al limón y cilantro, asados al fuego vivo.',
          price: '125 DH',
          glutenFree: true,
        },
        {
          id: 'm10',
          name: 'Paella Real de Mariscos (2 pers.)',
          category: 'paellas',
          description:
            'Arroz al azafrán, gambones, mejillones, almejas y calamares cocinados en caldo de pescado.',
          price: '210 DH',
          note: 'Especialidad',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm11',
          name: 'Gran Parrillada Marinera del Puerto (2 pers.)',
          category: 'paellas',
          description:
            'Selección completa a la brasa: pescado noble entero, gambas, calamares, cigalas y guarniciones.',
          price: '260 DH',
          note: 'Según mercado',
          glutenFree: true,
          shareable: true,
        },
        {
          id: 'm12',
          name: 'Tajine de Rape con Limones Confitados',
          category: 'paellas',
          description:
            'Guiso tradicional en barro con tomates cherry, aceitunas moradas y azafrán.',
          price: '135 DH',
          glutenFree: true,
        },
        {
          id: 'm13',
          name: 'Naranjas Frescas a la Canela',
          category: 'desserts',
          description: 'Rodajas de naranja de temporada perfumadas con agua de azahar y canela.',
          price: '30 DH',
          glutenFree: true,
        },
        {
          id: 'm14',
          name: 'Flan de Caramelo Casero',
          category: 'desserts',
          description: 'Receta tradicional tangerina de vainilla con caramelo tostado.',
          price: '35 DH',
          glutenFree: true,
        },
        {
          id: 'm15',
          name: 'Té a la Menta de Tánger',
          category: 'desserts',
          description: 'Té verde Gunpowder infusionado con hierbabuena fresca del jardín.',
          price: '20 DH',
          glutenFree: true,
        },
        {
          id: 'm16',
          name: 'Zumo de Naranja Natural o Limonada con Menta',
          category: 'desserts',
          description: 'Exprimido al instante, servido bien frío.',
          price: '25 DH',
          glutenFree: true,
        },
      ],
    },
    port: {
      sectionEyebrow: '02. El Espíritu del Puerto',
      headline: 'Una mesa marinera auténtica, sencilla y exigente con la frescura.',
      description:
        'Situado en el corazón del Puerto de Pesca Artesanal (Tala Tazegwaght), el Restaurante Dos Passos mantiene una filosofía directa: usted elige su pescado según la llegada del día, nuestro equipo lo cocina a la vista siguiendo las normas de higiene HACCP y lo disfruta frente a las barcas de Tánger.',
      ratingCaption: 'Valoración media destacada por su frescura y raciones generosas',
      traceabilityTitle: 'Trazabilidad Portuaria',
      traceabilitySubtitle: 'Elaboración bajo estándares HACCP · Circuito corto diario',
      highlights: [
        {
          quote:
            'El pescado viene literalmente de las barcas a pocos metros. Eliges tu dorada personalmente y la fritura mixta es de una generosidad difícil de igualar en el puerto.',
          author: 'Karim B.',
          context: 'Almuerzo en terraza · Fritura y Dorada',
        },
        {
          quote:
            'Un sitio auténtico y sin pretensiones en pleno puerto pesquero de Tánger. Trato muy cercano, limpieza impecable y una relación calidad-precio inmejorable.',
          author: 'Claire & Marc D.',
          context: 'Cena en el puerto · Paella de mariscos',
        },
      ],
      spacesEyebrow: 'Elija su ambiente',
      spacesHeadline: 'Tres espacios frente al puerto artesanal',
      spacesIntro: 'Seleccione el entorno ideal antes de reservar su mesa en Dos Passos.',
      reserveThisSpace: 'Reservar en este espacio',
      spaces: [
        {
          id: 'terrasse_port',
          title: 'Terraza Vista Puerto',
          subtitle: 'Junto al muelle Tala Tazegwaght frente a las barcas azules',
          highlight: 'Brisa marina del Estrecho y vista directa sobre el amarre de las barcas artesanales.',
          bestFor: 'Ideal para almuerzos soleados, puestas de sol y mesas de amigos.',
          hygieneNote: 'Servicio continuo al aire libre con separación cómoda entre mesas.',
        },
        {
          id: 'comptoir_peche',
          title: 'Junto al Mostrador del Día',
          subtitle: 'Cerca de la selección fresca sobre hielo picado',
          highlight: 'Converse directamente con nuestro pescadero para elegir su dorada, lubina o lenguado al peso.',
          bestFor: 'Ideal para amantes del pescado entero a la brasa hecho al momento.',
          hygieneNote: 'Cadena de frío controlada en todo momento y preparación delante del cliente.',
        },
        {
          id: 'salle_interieure',
          title: 'Salón y Cocina Abierta',
          subtitle: 'Ambiente resguardado frente a las brasas y estándares HACCP',
          highlight: 'Atmósfera cálida y resguardada del viento del Estrecho con vista a la cocina abierta.',
          bestFor: 'Ideal para noches frescas, familias y grandes parrilladas para compartir.',
          hygieneNote: 'Cocina abierta conforme a las normas de higiene HACCP, fritura ligera y limpia.',
        },
      ],
      accessEyebrow: '03. Ubicación y Acceso',
      accessHeadline: 'Encuéntrenos en el Puerto Pesquero de Tánger',
      addressFull: 'Puerto de Pesca Artesanal (Tala Tazegwaght), Locales 13 y 15, Tánger 90000, Marruecos',
      openMaps: 'Abrir en Google Maps',
      instagramCta: 'Seguir a @dos_passos_tanger',
      hoursSummary: 'Almuerzo 12:00 – 16:00 · Cena 19:00 – 23:30',
      mapEntry: 'Entrada Puerto',
      mapQuay: 'Muelle Tala Tazegwaght',
      mapHarbor: 'Dársena de barcas artesanales · Tánger',
      accessTips: [
        {
          title: 'Acceso directo al muelle',
          detail: 'La entrada del Puerto de Pesca Artesanal está a 3 minutos a pie de la avenida Mohammed VI.',
        },
        {
          title: 'Aparcamiento fácil',
          detail: 'Zona de estacionamiento disponible a lo largo del muelle Tala Tazegwaght.',
        },
        {
          title: 'Mesas y grupos',
          detail: 'Reserva online hasta para 12 personas en terraza o salón interior.',
        },
      ],
      faqTitle: 'Consejos prácticos antes de su visita',
      faqs: [
        {
          q: '¿Cómo llegar directamente al restaurante en el puerto?',
          a: 'Siga la señalización hacia los locales n.º 13 y 15 del muelle Tala Tazegwaght. Con su código DP-... será atendido directamente sin intermediarios.',
        },
        {
          q: '¿Se puede elegir el pescado fresco antes de cocinarlo?',
          a: 'Sí. Puede preseleccionar su especie en la web o elegirla directamente en nuestro mostrador con hielo al llegar antes de pasar a la brasa.',
        },
        {
          q: '¿Disponen de opciones sin gluten?',
          a: 'Sí: todos nuestros pescados a la brasa, gambas al pil-pil, paellas al azafrán y tajines se preparan sin harina ni rebozado.',
        },
      ],
    },
    reservation: {
      sectionEyebrow: '04. Reserva de Mesa',
      headline: 'Reserve su mesa junto al puerto.',
      subtitle:
        'Consulte la disponibilidad en tiempo real para el almuerzo o la cena y obtenga su código de reserva al instante.',
      tabs: {
        book: 'Nueva reserva',
        mine: 'Mis reservas',
        admin: 'Administración',
      },
      signOut: 'Cerrar sesión',
      dateLabel: 'Fecha deseada',
      presets: {
        today: 'Hoy',
        tomorrow: 'Mañana',
        saturday: 'Sábado',
      },
      guestsLabel: 'Comensales',
      personSingular: 'persona',
      personPlural: 'personas',
      serviceLabel: 'Turno',
      services: {
        dejeuner: { label: 'Almuerzo', hours: '12:30 – 15:00' },
        diner: { label: 'Cena', hours: '19:30 – 21:45' },
      },
      timeSlotLabel: 'Horario',
      updatingSlots: 'Actualizando...',
      slotPast: 'Pasado',
      slotFull: 'Completo',
      slotTablesSuffix: 'mesas',
      seatingLabel: 'Zona preferida',
      seatingAreas: {
        terrasse_port: {
          label: 'Terraza Vista Puerto',
          detail: 'Junto a las barcas artesanales',
        },
        salle_interieure: {
          label: 'Salón Interior',
          detail: 'Ambiente acogedor y resguardado',
        },
        comptoir_peche: {
          label: 'Junto al Mostrador del Día',
          detail: 'Vista directa al pescado fresco',
        },
      },
      coordinatesTitle: 'Sus datos de contacto',
      removePrefill: 'Quitar selección',
      fullNameLabel: 'Nombre completo *',
      fullNamePlaceholder: 'Ej. Youssef El Amrani',
      phoneLabel: 'Teléfono *',
      emailLabel: 'Correo electrónico *',
      notesLabel: 'Peticiones especiales',
      notesPlaceholder: 'Alergias, pescado deseado, mesa tranquila...',
      submitting: 'Guardando reserva...',
      submitSignedIn: 'Confirmar mi reserva',
      submitGuest: 'Continuar con Google y confirmar',
      signedInAs: 'Conectado como',
      googleInfo: 'El inicio de sesión con Google protege su reserva para consultarla o modificarla cuando quiera.',
      confirmation: {
        badge: 'Solicitud de reserva registrada',
        title: 'Hasta pronto en Dos Passos',
        reference: 'Referencia',
        date: 'Fecha',
        time: 'Hora',
        guests: 'Comensales',
        space: 'Zona',
        holder: 'Titular:',
        noteLabel: 'Nota guardada:',
        statusLabel: 'Estado actual:',
        statusDesc: 'Pendiente de confirmación por nuestro equipo · Seguimiento disponible en «Mis reservas».',
        viewMine: 'Ver mis reservas',
        newRequest: 'Nueva solicitud',
        addToCalendar: 'Añadir al calendario',
        print: 'Imprimir',
      },
      mine: {
        loadingSession: 'Cargando su sesión...',
        signInTitle: 'Acceda a sus reservas',
        signInDesc:
          'Inicie sesión con Google para consultar sus mesas reservadas, actualizar peticiones o cancelar una reserva.',
        signInBtn: 'Iniciar sesión con Google',
        signingIn: 'Conectando...',
        historyFor: 'Historial asociado a',
        newBookingBtn: 'Nueva reserva',
        loadingList: 'Cargando sus reservas...',
        emptyList: 'Todavía no tiene ninguna reserva guardada con esta cuenta.',
        bookNowBtn: 'Reservar una mesa ahora',
        notePrefix: 'Nota:',
        noNote: 'Sin peticiones especiales',
        editNote: 'Editar nota',
        saveNote: 'Guardar',
        cancelEdit: 'Cancelar',
        calendarBtn: 'Calendario',
        cancelBooking: 'Cancelar reserva',
        noteSaved: 'Su nota se ha actualizado.',
        bookingCancelled: 'Reserva cancelada.',
      },
      admin: {
        today: 'Hoy',
        pending: 'Pendientes',
        confirmed: 'Confirmadas',
        activeCovers: 'Comensales activos',
        signInTitle: 'Acceso Administración',
        signInDesc:
          'Inicie sesión con la cuenta de Google autorizada del restaurante para gestionar reservas, ajustar horarios y contactar a los clientes.',
        signInBtn: 'Entrar como Administrador con Google',
        notAuthorizedTitle: 'Cuenta no autorizada',
        notAuthorizedDesc:
          'Esta cuenta de Google no tiene permisos de administración para el Restaurante Dos Passos.',
        switchAccountBtn: 'Cambiar de cuenta Google',
        exportCsv: 'Exportar CSV',
        backToSite: 'Volver al sitio',
        capacityDateLabel: 'Fecha de horarios',
        slotCapacityTitle: 'Capacidad de horarios',
        slotCapacitySubtitle: 'Mesas ocupadas de 14 para el',
        slotBlock: 'Cerrar',
        slotReopen: 'Reabrir',
        filters: {
          all: 'Todas',
          pending: 'Pendientes',
          confirmed: 'Confirmadas',
          completed: 'Completadas',
          cancelled: 'Canceladas',
        },
        searchPlaceholder: 'Ref. DP-..., nombre, tel.',
        todayBtn: 'Hoy',
        clearDate: 'Borrar',
        loading: 'Cargando libro de reservas...',
        empty: 'No hay reservas que coincidan con los filtros seleccionados.',
        columns: {
          ref: 'Ref.',
          guest: 'Cliente',
          dateTime: 'Fecha y Hora',
          covers: 'Pers.',
          status: 'Estado',
          actions: 'Acciones',
        },
        actionConfirm: 'Confirmar',
        actionComplete: 'Completada',
        actionCancel: 'Cancelar',
        actionDelete: 'Eliminar',
        confirmDelete: '¿Eliminar?',
        cancelDelete: 'No',
        editAreaLabel: 'Zona',
        whatsappGuest: 'Escribir por WhatsApp',
        deletedNotice: 'Reserva eliminada.',
      },
      statuses: {
        pending: 'Pendiente',
        confirmed: 'Confirmada',
        cancelled: 'Cancelada',
        completed: 'Completada',
      },
      errors: {
        authCancelled: 'Inicio de sesión cancelado. Inténtelo de nuevo para confirmar su mesa.',
        authOpenFailed: 'No se pudo abrir el inicio de sesión de Google en este momento.',
        invalidDate: 'Seleccione una fecha válida dentro de los próximos 30 días.',
        pastSlot: 'Este horario ya ha pasado para hoy. Elija una hora posterior o mañana.',
        invalidName: 'El nombre completo debe tener entre 2 y 80 caracteres.',
        invalidPhone: 'Introduzca un número de teléfono válido (ej. +212 6 00 51 12 71).',
        invalidEmail: 'Introduzca una dirección de correo electrónico válida.',
        invalidPartySize: 'El número de comensales debe ser entre 1 y 12 personas.',
        notesTooLong: 'Las peticiones especiales no deben superar los 300 caracteres.',
        slotFull: 'Este horario está completo. Elija otra hora u otro turno.',
        emailNotVerified: 'Su correo de Google debe estar verificado para confirmar una mesa.',
        slotJustFilled: 'Este horario acaba de completarse. Elija otra hora.',
        saveFailed: 'No se pudo guardar la reserva. Inténtelo de nuevo.',
      },
      ics: {
        summaryPrefix: 'Mesa en Restaurante Dos Passos',
        ref: 'Referencia',
        guests: 'Comensales',
        space: 'Zona',
        note: 'Petición',
        phone: 'Teléfono',
        map: 'Mapa',
      },
    },
    whatsapp: {
      floatingLabel: 'WhatsApp',
      floatingTooltip: 'Chatear por WhatsApp',
      defaultGreeting:
        'Hola Restaurante Dos Passos, me gustaría solicitar información o reservar una mesa en el puerto de Tánger.',
      portCta: 'Contactar por WhatsApp',
      confirmationCta: 'Enviar por WhatsApp',
      guestContactLabel: 'WhatsApp',
      bookingSummaryTemplate:
        'Hola Restaurante Dos Passos, aquí está mi solicitud de reserva: Ref. {code} — {date} a las {time}, {guests} pers., {area} (a nombre de {name}).',
      guestReminderTemplate:
        'Hola {name}, sobre su reserva {code} en el Restaurante Dos Passos ({date} a las {time}, {guests} pers.): estado {status}. Hasta pronto en el puerto de Tánger.',
    },
    footer: {
      mapsLabel: 'Google Maps',
      instagramLabel: 'Instagram',
      adminLabel: 'Administración',
    },
    errorBoundary: {
      title: 'Interrupción temporal',
      generic: 'Se produjo un error técnico al conectar con el servicio de reservas.',
      permissionDenied:
        'Acceso denegado por las reglas de seguridad. Verifique su sesión con una cuenta de Google verificada.',
      retry: 'Reintentar',
    },
  },
};
