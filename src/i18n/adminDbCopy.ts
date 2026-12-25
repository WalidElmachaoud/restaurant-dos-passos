import { Language } from './translations';

export interface AdminDbCopy {
  tabs: {
    reservations: string;
    menu: string;
    settings: string;
    catch: string;
    managers: string;
  };
  manualBooking: {
    openBtn: string;
    title: string;
    sourceLabel: string;
    sources: {
      web: string;
      phone: string;
      whatsapp: string;
      walk_in: string;
    };
    tableLabel: string;
    tablePlaceholder: string;
    statusLabel: string;
    saveBtn: string;
    cancelBtn: string;
    createdNotice: string;
  };
  settings: {
    title: string;
    subtitle: string;
    bookingOpenLabel: string;
    bookingOpenDesc: string;
    lunchOpenLabel: string;
    dinnerOpenLabel: string;
    maxTablesLabel: string;
    maxPartyLabel: string;
    noticesTitle: string;
    noticePlaceholder: string;
    saveBtn: string;
    savingBtn: string;
    savedNotice: string;
  };
  catch: {
    title: string;
    subtitle: string;
    importDefaultsBtn: string;
    addTitle: string;
    speciesFr: string;
    speciesEn: string;
    speciesEs: string;
    speciesAr: string;
    priceMad: string;
    unitLabel: string;
    units: {
      piece: string;
      portion: string;
      kg: string;
    };
    statuses: {
      available: string;
      limited: string;
      sold_out: string;
    };
    addBtn: string;
    deleteBtn: string;
    empty: string;
    savedNotice: string;
    importedNotice: string;
  };
  managers: {
    title: string;
    subtitle: string;
    ownerBadge: string;
    uidLabel: string;
    uidPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    addBtn: string;
    removeBtn: string;
    addedNotice: string;
    removedNotice: string;
    empty: string;
  };
  bookingClosed: {
    title: string;
    desc: string;
    serviceClosed: string;
  };
  blockedSlot: string;
  sourceTag: {
    web: string;
    phone: string;
    whatsapp: string;
    walk_in: string;
  };
  tableAssignLabel: string;
  menu: {
    title: string;
    subtitle: string;
    importDefaultsBtn: string;
    importingBtn: string;
    importedNotice: string;
    addBtn: string;
    editBtn: string;
    saveBtn: string;
    savingBtn: string;
    cancelBtn: string;
    deleteBtn: string;
    confirmDeleteBtn: string;
    savedNotice: string;
    deletedNotice: string;
    empty: string;
    formTitleNew: string;
    formTitleEdit: string;
    nameLabel: string;
    descriptionLabel: string;
    noteLabel: string;
    categoryLabel: string;
    priceLabel: string;
    orderLabel: string;
    availableLabel: string;
    soldOutLabel: string;
    glutenFreeLabel: string;
    shareableLabel: string;
    validationError: string;
  };
  serviceSheet: {
    openBtn: string;
    title: string;
    subtitle: string;
    printBtn: string;
    closeBtn: string;
    dateLabel: string;
    totalTables: string;
    totalCovers: string;
    lunchTitle: string;
    dinnerTitle: string;
    noBookings: string;
    generatedAt: string;
    columns: {
      ref: string;
      time: string;
      table: string;
      guest: string;
      covers: string;
      space: string;
      phone: string;
      status: string;
      notes: string;
    };
  };
  quickWhatsApp: {
    dividerOr: string;
    buttonLabel: string;
    helper: string;
    messageTemplate: string;
  };
}

export const ADMIN_DB_COPY: Record<Language, AdminDbCopy> = {
  fr: {
    tabs: {
      reservations: 'Réservations',
      menu: 'Carte complète',
      settings: 'Configuration',
      catch: 'Arrivage du jour',
      managers: 'Équipe & Accès',
    },
    manualBooking: {
      openBtn: 'Ajouter une réservation',
      title: 'Nouvelle réservation manuelle',
      sourceLabel: 'Canal de réservation',
      sources: {
        web: 'Site web',
        phone: 'Téléphone',
        whatsapp: 'WhatsApp',
        walk_in: 'Sur place',
      },
      tableLabel: 'Table N°',
      tablePlaceholder: 'Ex: T-04',
      statusLabel: 'Statut initial',
      saveBtn: 'Enregistrer',
      cancelBtn: 'Annuler',
      createdNotice: 'Réservation ajoutée à la base de données',
    },
    settings: {
      title: 'Paramètres de la base de données',
      subtitle: 'Synchronisés en direct avec le formulaire client et les créneaux.',
      bookingOpenLabel: 'Accepter les réservations en ligne',
      bookingOpenDesc: 'Désactivez pour suspendre temporairement les nouvelles demandes web.',
      lunchOpenLabel: 'Service Déjeuner ouvert',
      dinnerOpenLabel: 'Service Dîner ouvert',
      maxTablesLabel: 'Tables max par créneau',
      maxPartyLabel: 'Couverts max par table',
      noticesTitle: 'Annonce du jour (affichée aux clients)',
      noticePlaceholder: 'Ex: Arrivage exceptionnel de loup sauvage ce midi...',
      saveBtn: 'Enregistrer la configuration',
      savingBtn: 'Enregistrement...',
      savedNotice: 'Configuration mise à jour en direct.',
    },
    catch: {
      title: 'Catalogue Arrivage du Jour',
      subtitle: 'Mettez à jour la disponibilité et les prix affichés sur la carte.',
      importDefaultsBtn: 'Importer les 4 espèces de base',
      addTitle: 'Ajouter un poisson / fruit de mer',
      speciesFr: 'Nom (FR) *',
      speciesEn: 'Nom (EN)',
      speciesEs: 'Nom (ES)',
      speciesAr: 'Nom (AR)',
      priceMad: 'Prix (DH) *',
      unitLabel: 'Unité',
      units: { piece: 'pièce', portion: 'portion', kg: 'kg' },
      statuses: {
        available: 'Disponible',
        limited: 'Stock limité',
        sold_out: 'Épuisé',
      },
      addBtn: 'Ajouter à la carte',
      deleteBtn: 'Supprimer',
      empty: 'Aucun produit enregistré en base. La carte utilise la liste par défaut.',
      savedNotice: 'Arrivage mis à jour.',
      importedNotice: '4 espèces de base ajoutées en base de données.',
    },
    managers: {
      title: 'Gestion des gérants autorisés',
      subtitle: 'Contrôlez quels comptes Google peuvent administrer la base de données.',
      ownerBadge: 'Propriétaire principal',
      uidLabel: 'UID Firebase du gérant *',
      uidPlaceholder: 'Collez l’UID utilisateur...',
      emailLabel: 'Email Google *',
      emailPlaceholder: 'equipe@exemple.com',
      addBtn: 'Autoriser',
      removeBtn: 'Retirer',
      addedNotice: 'Accès gérant ajouté.',
      removedNotice: 'Accès gérant retiré.',
      empty: 'Aucun gérant supplémentaire enregistré.',
    },
    bookingClosed: {
      title: 'Réservations en ligne temporairement suspendues',
      desc: 'Veuillez nous contacter par téléphone ou WhatsApp pour vérifier une disponibilité.',
      serviceClosed: 'Ce service est actuellement fermé aux réservations en ligne.',
    },
    blockedSlot: 'Fermé',
    sourceTag: {
      web: 'Web',
      phone: 'Tél.',
      whatsapp: 'WhatsApp',
      walk_in: 'Sur place',
    },
    tableAssignLabel: 'Table',
    menu: {
      title: 'Gestion de la carte complète',
      subtitle: 'Modifiez les plats, prix, descriptions et disponibilités en direct dans Firestore.',
      importDefaultsBtn: 'Importer les 16 plats de base',
      importingBtn: 'Import en cours...',
      importedNotice: 'Les 16 plats de base (FR, EN, ES, AR) ont été ajoutés.',
      addBtn: 'Nouveau plat',
      editBtn: 'Modifier',
      saveBtn: 'Enregistrer le plat',
      savingBtn: 'Enregistrement...',
      cancelBtn: 'Annuler',
      deleteBtn: 'Supprimer',
      confirmDeleteBtn: 'Confirmer',
      savedNotice: 'Plat mis à jour en direct.',
      deletedNotice: 'Plat supprimé de la carte.',
      empty: 'Aucun plat enregistré en base. La carte affiche actuellement les 16 plats par défaut.',
      formTitleNew: 'Ajouter un plat à la carte',
      formTitleEdit: 'Modifier le plat',
      nameLabel: 'Nom du plat',
      descriptionLabel: 'Description',
      noteLabel: 'Note courte (ex: 2 pers.)',
      categoryLabel: 'Catégorie',
      priceLabel: 'Prix (DH) *',
      orderLabel: 'Ordre',
      availableLabel: 'Disponible',
      soldOutLabel: 'Épuisé',
      glutenFreeLabel: 'Sans gluten',
      shareableLabel: 'À partager',
      validationError: 'Veuillez renseigner un nom valide (2+ caractères) et un prix entre 1 et 5000 DH.',
    },
    serviceSheet: {
      openBtn: 'Feuille de service',
      title: 'Feuille de service — Midi & Soir',
      subtitle: 'Récapitulatif imprimable des tables actives (en attente et confirmées).',
      printBtn: 'Imprimer (A4)',
      closeBtn: 'Fermer',
      dateLabel: 'Date du service',
      totalTables: 'Tables',
      totalCovers: 'Couverts',
      lunchTitle: 'Service Déjeuner',
      dinnerTitle: 'Service Dîner',
      noBookings: 'Aucune réservation active pour ce service.',
      generatedAt: 'Édité le',
      columns: {
        ref: 'Réf.',
        time: 'Heure',
        table: 'Table',
        guest: 'Client',
        covers: 'Couv.',
        space: 'Espace',
        phone: 'Téléphone',
        status: 'Statut',
        notes: 'Notes',
      },
    },
    quickWhatsApp: {
      dividerOr: 'ou sans créer de compte',
      buttonLabel: 'Demande rapide par WhatsApp',
      helper: 'Envoyez directement votre créneau et vos coordonnées sans connexion Google.',
      messageTemplate:
        'Bonjour Restaurant Dos Passos, je souhaite réserver une table le {date} à {time} pour {guests} personne(s) ({area}). Nom : {name}. Tél : {phone}.{notes}',
    },
  },
  en: {
    tabs: {
      reservations: 'Bookings',
      menu: 'Full Menu',
      settings: 'Settings',
      catch: 'Daily Catch',
      managers: 'Staff Access',
    },
    manualBooking: {
      openBtn: 'Add booking',
      title: 'New manual reservation',
      sourceLabel: 'Booking channel',
      sources: {
        web: 'Website',
        phone: 'Phone',
        whatsapp: 'WhatsApp',
        walk_in: 'Walk-in',
      },
      tableLabel: 'Table No.',
      tablePlaceholder: 'e.g. T-04',
      statusLabel: 'Initial status',
      saveBtn: 'Save booking',
      cancelBtn: 'Cancel',
      createdNotice: 'Reservation saved to database',
    },
    settings: {
      title: 'Database Settings',
      subtitle: 'Synced live with the guest booking form and time slots.',
      bookingOpenLabel: 'Accept online reservations',
      bookingOpenDesc: 'Toggle off to temporarily pause new web bookings.',
      lunchOpenLabel: 'Lunch service open',
      dinnerOpenLabel: 'Dinner service open',
      maxTablesLabel: 'Max tables per slot',
      maxPartyLabel: 'Max guests per table',
      noticesTitle: 'Daily announcement banner (guest-facing)',
      noticePlaceholder: 'e.g. Fresh wild sea bass landed this morning...',
      saveBtn: 'Save settings',
      savingBtn: 'Saving...',
      savedNotice: 'Settings updated live.',
    },
    catch: {
      title: 'Daily Catch Catalog',
      subtitle: 'Update availability and prices shown on the public menu.',
      importDefaultsBtn: 'Import 4 default species',
      addTitle: 'Add fresh catch item',
      speciesFr: 'Name (FR) *',
      speciesEn: 'Name (EN)',
      speciesEs: 'Name (ES)',
      speciesAr: 'Name (AR)',
      priceMad: 'Price (MAD) *',
      unitLabel: 'Unit',
      units: { piece: 'piece', portion: 'portion', kg: 'kg' },
      statuses: {
        available: 'Available',
        limited: 'Limited',
        sold_out: 'Sold out',
      },
      addBtn: 'Add to catch board',
      deleteBtn: 'Delete',
      empty: 'No live catch entries yet. The menu currently shows the default list.',
      savedNotice: 'Daily catch updated.',
      importedNotice: '4 default species imported to database.',
    },
    managers: {
      title: 'Authorized Managers',
      subtitle: 'Manage which Google accounts have access to the admin workspace.',
      ownerBadge: 'Primary owner',
      uidLabel: 'Manager Firebase UID *',
      uidPlaceholder: 'Paste user UID...',
      emailLabel: 'Google email *',
      emailPlaceholder: 'staff@example.com',
      addBtn: 'Authorize',
      removeBtn: 'Remove',
      addedNotice: 'Manager access added.',
      removedNotice: 'Manager access removed.',
      empty: 'No additional managers registered.',
    },
    bookingClosed: {
      title: 'Online reservations are temporarily paused',
      desc: 'Please reach out by phone or WhatsApp to check table availability.',
      serviceClosed: 'This service is currently closed for online bookings.',
    },
    blockedSlot: 'Closed',
    sourceTag: {
      web: 'Web',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      walk_in: 'Walk-in',
    },
    tableAssignLabel: 'Table',
    menu: {
      title: 'Full Menu Management',
      subtitle: 'Edit dishes, prices, descriptions, and availability live in Firestore.',
      importDefaultsBtn: 'Import 16 default dishes',
      importingBtn: 'Importing...',
      importedNotice: 'All 16 default dishes (FR, EN, ES, AR) have been imported.',
      addBtn: 'New dish',
      editBtn: 'Edit',
      saveBtn: 'Save dish',
      savingBtn: 'Saving...',
      cancelBtn: 'Cancel',
      deleteBtn: 'Delete',
      confirmDeleteBtn: 'Confirm',
      savedNotice: 'Dish updated live.',
      deletedNotice: 'Dish removed from the menu.',
      empty: 'No dishes stored in the database yet. The site currently displays the 16 default dishes.',
      formTitleNew: 'Add a menu dish',
      formTitleEdit: 'Edit dish',
      nameLabel: 'Dish name',
      descriptionLabel: 'Description',
      noteLabel: 'Short note (e.g. 2 guests)',
      categoryLabel: 'Category',
      priceLabel: 'Price (MAD) *',
      orderLabel: 'Order',
      availableLabel: 'Available',
      soldOutLabel: 'Sold out',
      glutenFreeLabel: 'Gluten-free',
      shareableLabel: 'Shareable',
      validationError: 'Please provide a valid dish name (2+ chars) and a price between 1 and 5000 MAD.',
    },
    serviceSheet: {
      openBtn: 'Service sheet',
      title: 'Service Sheet — Lunch & Dinner',
      subtitle: 'Printable overview of active bookings (pending and confirmed).',
      printBtn: 'Print (A4)',
      closeBtn: 'Close',
      dateLabel: 'Service date',
      totalTables: 'Tables',
      totalCovers: 'Covers',
      lunchTitle: 'Lunch Service',
      dinnerTitle: 'Dinner Service',
      noBookings: 'No active reservations for this service.',
      generatedAt: 'Printed on',
      columns: {
        ref: 'Ref.',
        time: 'Time',
        table: 'Table',
        guest: 'Guest',
        covers: 'Pax',
        space: 'Area',
        phone: 'Phone',
        status: 'Status',
        notes: 'Notes',
      },
    },
    quickWhatsApp: {
      dividerOr: 'or without an account',
      buttonLabel: 'Quick request via WhatsApp',
      helper: 'Send your time slot and contact details directly without Google sign-in.',
      messageTemplate:
        'Hello Restaurant Dos Passos, I would like to request a table on {date} at {time} for {guests} guest(s) ({area}). Name: {name}. Phone: {phone}.{notes}',
    },
  },
  es: {
    tabs: {
      reservations: 'Reservas',
      menu: 'Carta completa',
      settings: 'Configuración',
      catch: 'Pesca del día',
      managers: 'Equipo y Acceso',
    },
    manualBooking: {
      openBtn: 'Añadir reserva',
      title: 'Nueva reserva manual',
      sourceLabel: 'Canal de reserva',
      sources: {
        web: 'Sitio web',
        phone: 'Teléfono',
        whatsapp: 'WhatsApp',
        walk_in: 'En persona',
      },
      tableLabel: 'Mesa N°',
      tablePlaceholder: 'Ej: T-04',
      statusLabel: 'Estado inicial',
      saveBtn: 'Guardar',
      cancelBtn: 'Cancelar',
      createdNotice: 'Reserva guardada en la base de datos',
    },
    settings: {
      title: 'Configuración de la base de datos',
      subtitle: 'Sincronizada en vivo con el formulario de clientes y horarios.',
      bookingOpenLabel: 'Aceptar reservas en línea',
      bookingOpenDesc: 'Desactive para pausar temporalmente nuevas solicitudes web.',
      lunchOpenLabel: 'Servicio de almuerzo abierto',
      dinnerOpenLabel: 'Servicio de cena abierto',
      maxTablesLabel: 'Mesas máx. por turno',
      maxPartyLabel: 'Comensales máx. por mesa',
      noticesTitle: 'Anuncio del día (visible para clientes)',
      noticePlaceholder: 'Ej: Llegada especial de lubina salvaje hoy...',
      saveBtn: 'Guardar configuración',
      savingBtn: 'Guardando...',
      savedNotice: 'Configuración actualizada en vivo.',
    },
    catch: {
      title: 'Catálogo de Pesca del Día',
      subtitle: 'Actualice disponibilidad y precios mostrados en la carta.',
      importDefaultsBtn: 'Importar las 4 especies base',
      addTitle: 'Añadir pescado / marisco',
      speciesFr: 'Nombre (FR) *',
      speciesEn: 'Nombre (EN)',
      speciesEs: 'Nombre (ES)',
      speciesAr: 'Nombre (AR)',
      priceMad: 'Precio (MAD) *',
      unitLabel: 'Unidad',
      units: { piece: 'pieza', portion: 'ración', kg: 'kg' },
      statuses: {
        available: 'Disponible',
        limited: 'Limitado',
        sold_out: 'Agotado',
      },
      addBtn: 'Añadir a la carta',
      deleteBtn: 'Eliminar',
      empty: 'No hay registros aún. La carta muestra la lista predeterminada.',
      savedNotice: 'Pesca del día actualizada.',
      importedNotice: '4 especies importadas a la base de datos.',
    },
    managers: {
      title: 'Gestores autorizados',
      subtitle: 'Controle qué cuentas de Google pueden administrar el sistema.',
      ownerBadge: 'Propietario principal',
      uidLabel: 'UID de Firebase *',
      uidPlaceholder: 'Pegar UID de usuario...',
      emailLabel: 'Correo de Google *',
      emailPlaceholder: 'equipo@ejemplo.com',
      addBtn: 'Autorizar',
      removeBtn: 'Quitar',
      addedNotice: 'Acceso añadido.',
      removedNotice: 'Acceso retirado.',
      empty: 'No hay gestores adicionales registrados.',
    },
    bookingClosed: {
      title: 'Reservas en línea temporalmente en pausa',
      desc: 'Contáctenos por teléfono o WhatsApp para consultar disponibilidad.',
      serviceClosed: 'Este servicio está cerrado actualmente para reservas web.',
    },
    blockedSlot: 'Cerrado',
    sourceTag: {
      web: 'Web',
      phone: 'Tel.',
      whatsapp: 'WhatsApp',
      walk_in: 'Local',
    },
    tableAssignLabel: 'Mesa',
    menu: {
      title: 'Gestión de la carta completa',
      subtitle: 'Edite platos, precios, descripciones y disponibilidad en vivo en Firestore.',
      importDefaultsBtn: 'Importar los 16 platos base',
      importingBtn: 'Importando...',
      importedNotice: 'Los 16 platos base (FR, EN, ES, AR) han sido añadidos.',
      addBtn: 'Nuevo plato',
      editBtn: 'Editar',
      saveBtn: 'Guardar plato',
      savingBtn: 'Guardando...',
      cancelBtn: 'Cancelar',
      deleteBtn: 'Eliminar',
      confirmDeleteBtn: 'Confirmar',
      savedNotice: 'Plato actualizado en vivo.',
      deletedNotice: 'Plato eliminado de la carta.',
      empty: 'No hay platos guardados aún. La carta muestra actualmente los 16 platos predeterminados.',
      formTitleNew: 'Añadir un plato a la carta',
      formTitleEdit: 'Editar plato',
      nameLabel: 'Nombre del plato',
      descriptionLabel: 'Descripción',
      noteLabel: 'Nota corta (ej: 2 pers.)',
      categoryLabel: 'Categoría',
      priceLabel: 'Precio (MAD) *',
      orderLabel: 'Orden',
      availableLabel: 'Disponible',
      soldOutLabel: 'Agotado',
      glutenFreeLabel: 'Sin gluten',
      shareableLabel: 'Para compartir',
      validationError: 'Introduzca un nombre válido (2+ caracteres) y un precio entre 1 y 5000 MAD.',
    },
    serviceSheet: {
      openBtn: 'Hoja de servicio',
      title: 'Hoja de servicio — Mediodía y Noche',
      subtitle: 'Resumen imprimible de mesas activas (pendientes y confirmadas).',
      printBtn: 'Imprimir (A4)',
      closeBtn: 'Cerrar',
      dateLabel: 'Fecha del servicio',
      totalTables: 'Mesas',
      totalCovers: 'Comensales',
      lunchTitle: 'Servicio de Almuerzo',
      dinnerTitle: 'Servicio de Cena',
      noBookings: 'Sin reservas activas para este servicio.',
      generatedAt: 'Impreso el',
      columns: {
        ref: 'Ref.',
        time: 'Hora',
        table: 'Mesa',
        guest: 'Cliente',
        covers: 'Pers.',
        space: 'Espacio',
        phone: 'Teléfono',
        status: 'Estado',
        notes: 'Notas',
      },
    },
    quickWhatsApp: {
      dividerOr: 'o sin crear cuenta',
      buttonLabel: 'Solicitud rápida por WhatsApp',
      helper: 'Envíe su horario y datos de contacto directamente sin iniciar sesión en Google.',
      messageTemplate:
        'Hola Restaurant Dos Passos, quisiera solicitar una mesa el {date} a las {time} para {guests} persona(s) ({area}). Nombre: {name}. Tel: {phone}.{notes}',
    },
  },
  ar: {
    tabs: {
      reservations: 'الحجوزات',
      menu: 'القائمة الكاملة',
      settings: 'الإعدادات',
      catch: 'صيد اليوم',
      managers: 'الفريق والصلاحيات',
    },
    manualBooking: {
      openBtn: 'إضافة حجز',
      title: 'حجز يدوي جديد',
      sourceLabel: 'قناة الحجز',
      sources: {
        web: 'الموقع',
        phone: 'الهاتف',
        whatsapp: 'واتساب',
        walk_in: 'حضور مباشر',
      },
      tableLabel: 'رقم الطاولة',
      tablePlaceholder: 'مثال: T-04',
      statusLabel: 'الحالة الأولية',
      saveBtn: 'حفظ الحجز',
      cancelBtn: 'إلغاء',
      createdNotice: 'تمت إضافة الحجز إلى قاعدة البيانات',
    },
    settings: {
      title: 'إعدادات قاعدة البيانات',
      subtitle: 'مزامنة مباشرة مع استمارة الزبائن والمواعيد الزمنية.',
      bookingOpenLabel: 'قبول الحجوزات عبر الإنترنت',
      bookingOpenDesc: 'عطّل الخيار لإيقاف الطلبات الجديدة عبر الموقع مؤقتاً.',
      lunchOpenLabel: 'خدمة الغداء مفتوحة',
      dinnerOpenLabel: 'خدمة العشاء مفتوحة',
      maxTablesLabel: 'الحد الأقصى للطاولات بكل موعد',
      maxPartyLabel: 'الحد الأقصى للأشخاص بكل طاولة',
      noticesTitle: 'إعلان اليوم (يظهر للزبائن)',
      noticePlaceholder: 'مثال: وصول كمية طازجة من القاروص البري اليوم...',
      saveBtn: 'حفظ الإعدادات',
      savingBtn: 'جاري الحفظ...',
      savedNotice: 'تم تحديث الإعدادات مباشرة.',
    },
    catch: {
      title: 'قاعدة بيانات صيد اليوم',
      subtitle: 'حدّث التوفر والأسعار المعروضة مباشرة في القائمة.',
      importDefaultsBtn: 'استيراد الأنواع الأربعة الأساسية',
      addTitle: 'إضافة سمك أو فواكه بحر',
      speciesFr: 'الاسم (FR) *',
      speciesEn: 'الاسم (EN)',
      speciesEs: 'الاسم (ES)',
      speciesAr: 'الاسم (AR)',
      priceMad: 'السعر (درهم) *',
      unitLabel: 'الوحدة',
      units: { piece: 'قطعة', portion: 'حصة', kg: 'كلغ' },
      statuses: {
        available: 'متوفر',
        limited: 'كمية محدودة',
        sold_out: 'نفد',
      },
      addBtn: 'إضافة إلى العرض',
      deleteBtn: 'حذف',
      empty: 'لا توجد عناصر مسجلة بعد. تعرض القائمة البيانات الافتراضية حالياً.',
      savedNotice: 'تم تحديث صيد اليوم.',
      importedNotice: 'تم استيراد 4 أنواع أساسية إلى قاعدة البيانات.',
    },
    managers: {
      title: 'المسيرون المصرح لهم',
      subtitle: 'إدارة حسابات جوجل المخولة بالدخول إلى لوحة الإدارة.',
      ownerBadge: 'المالك الرئيسي',
      uidLabel: 'معرّف Firebase (UID) *',
      uidPlaceholder: 'ألصق معرّف المستخدم...',
      emailLabel: 'بريد جوجل *',
      emailPlaceholder: 'team@example.com',
      addBtn: 'تخويل',
      removeBtn: 'إزالة',
      addedNotice: 'تمت إضافة صلاحية المسير.',
      removedNotice: 'تمت إزالة صلاحية المسير.',
      empty: 'لا يوجد مسيرون إضافيون مسجلون.',
    },
    bookingClosed: {
      title: 'الحجوزات عبر الإنترنت متوقفة مؤقتاً',
      desc: 'يرجى التواصل معنا عبر الهاتف أو واتساب للتحقق من التوفر.',
      serviceClosed: 'هذه الفترة مغلقة حالياً للحجوزات عبر الموقع.',
    },
    blockedSlot: 'مغلق',
    sourceTag: {
      web: 'ويب',
      phone: 'هاتف',
      whatsapp: 'واتساب',
      walk_in: 'مباشر',
    },
    tableAssignLabel: 'طاولة',
    menu: {
      title: 'إدارة القائمة الكاملة',
      subtitle: 'عدّل الأطباق والأسعار والأوصاف والتوفر مباشرة في Firestore.',
      importDefaultsBtn: 'استيراد الأطباق الـ 16 الأساسية',
      importingBtn: 'جاري الاستيراد...',
      importedNotice: 'تمت إضافة الأطباق الـ 16 الأساسية بجميع اللغات.',
      addBtn: 'طبق جديد',
      editBtn: 'تعديل',
      saveBtn: 'حفظ الطبق',
      savingBtn: 'جاري الحفظ...',
      cancelBtn: 'إلغاء',
      deleteBtn: 'حذف',
      confirmDeleteBtn: 'تأكيد',
      savedNotice: 'تم تحديث الطبق مباشرة.',
      deletedNotice: 'تم حذف الطبق من القائمة.',
      empty: 'لا توجد أطباق مسجلة بعد. تعرض القائمة حالياً الأطباق الـ 16 الافتراضية.',
      formTitleNew: 'إضافة طبق إلى القائمة',
      formTitleEdit: 'تعديل الطبق',
      nameLabel: 'اسم الطبق',
      descriptionLabel: 'الوصف',
      noteLabel: 'ملاحظة قصيرة (مثال: لشخصين)',
      categoryLabel: 'الفئة',
      priceLabel: 'السعر (درهم) *',
      orderLabel: 'الترتيب',
      availableLabel: 'متوفر',
      soldOutLabel: 'نفد',
      glutenFreeLabel: 'بدون غلوتين',
      shareableLabel: 'للمشاركة',
      validationError: 'يرجى إدخال اسم صحيح (حرفين أو أكثر) وسعر بين 1 و 5000 درهم.',
    },
    serviceSheet: {
      openBtn: 'ورقة الخدمة',
      title: 'ورقة الخدمة — الغداء والعشاء',
      subtitle: 'ملخص قابل للطباعة للطاولات النشطة (قيد الانتظار والمؤكدة).',
      printBtn: 'طباعة (A4)',
      closeBtn: 'إغلاق',
      dateLabel: 'تاريخ الخدمة',
      totalTables: 'طاولات',
      totalCovers: 'أشخاص',
      lunchTitle: 'خدمة الغداء',
      dinnerTitle: 'خدمة العشاء',
      noBookings: 'لا توجد حجوزات نشطة لهذه الفترة.',
      generatedAt: 'تاريخ الطباعة',
      columns: {
        ref: 'المرجع',
        time: 'الساعة',
        table: 'الطاولة',
        guest: 'الزبون',
        covers: 'العدد',
        space: 'المكان',
        phone: 'الهاتف',
        status: 'الحالة',
        notes: 'ملاحظات',
      },
    },
    quickWhatsApp: {
      dividerOr: 'أو بدون حساب',
      buttonLabel: 'طلب سريع عبر واتساب',
      helper: 'أرسل الموعد وبياناتك مباشرة دون الحاجة لتسجيل الدخول بحساب جوجل.',
      messageTemplate:
        'مرحباً مطعم دوس باسوس، أرغب في حجز طاولة يوم {date} على الساعة {time} لـ {guests} شخص ({area}). الاسم: {name}. الهاتف: {phone}.{notes}',
    },
  },
};
