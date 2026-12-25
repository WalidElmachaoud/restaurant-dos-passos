import { useEffect, useMemo, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Check,
  Coffee,
  Fish,
  Flame,
  Info,
  Leaf,
  Plus,
  Search,
  Soup,
  Users,
  Utensils,
  Waves,
  X,
} from 'lucide-react';
import { IMAGES, MENU_CATEGORIES, MenuCategory } from '../data/restaurantData';
import { useDailyCatch, useMenuItems } from '../hooks/useRestaurantData';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import { LocalizedMenuItem, LocalizedSpotlightDish } from '../i18n/translations';
import { SafeImage } from './SafeImage';

type DietaryFilter = 'all' | 'glutenFree' | 'shareable';

interface MenuSectionProps {
  onReserveWithNote: (note: string) => void;
}

const SPOTLIGHT_IMAGE_BY_ID: Record<string, string> = {
  'friture-royale': IMAGES.fritureRoyale,
  'dorade-charbon': IMAGES.poissonGrille,
  'paella-mariscos': IMAGES.paellaMariscos,
};

const CATEGORY_ICON_BY_ID: Record<MenuCategory, typeof Utensils> = {
  all: Utensils,
  fritures: Waves,
  grilles: Flame,
  paellas: Soup,
  desserts: Coffee,
};

export function MenuSection({ onReserveWithNote }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDish, setActiveDish] = useState<LocalizedSpotlightDish | null>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const { language, t, isRtl } = useLanguage();
  const { items: liveCatchItems } = useDailyCatch();
  const { items: liveMenuItems } = useMenuItems();
  const catchCopy = ADMIN_DB_COPY[language].catch;
  const menuCopy = ADMIN_DB_COPY[language].menu;

  useEffect(() => {
    if (!activeDish) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDish(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDish]);

  const toggleDishSelection = (label: string) => {
    setSelectedItems((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleReserveSelection = () => {
    if (selectedItems.length === 0) return;
    onReserveWithNote(selectedItems.join(', '));
  };

  const ORDERED_CATEGORIES = useMemo(
    () =>
      MENU_CATEGORIES.filter(
        (c): c is { id: Exclude<MenuCategory, 'all'>; label: string } => c.id !== 'all'
      ),
    []
  );

  const displayedMenuItems = useMemo<Array<LocalizedMenuItem & { available: boolean }>>(() => {
    if (liveMenuItems.length === 0) {
      return t.menu.items.map((item) => ({ ...item, available: true }));
    }
    return liveMenuItems.map((item) => {
      const name =
        language === 'ar'
          ? item.nameAr
          : language === 'es'
          ? item.nameEs
          : language === 'en'
          ? item.nameEn
          : item.nameFr;
      const description =
        language === 'ar'
          ? item.descriptionAr
          : language === 'es'
          ? item.descriptionEs
          : language === 'en'
          ? item.descriptionEn
          : item.descriptionFr;
      const note =
        language === 'ar'
          ? item.noteAr
          : language === 'es'
          ? item.noteEs
          : language === 'en'
          ? item.noteEn
          : item.noteFr;
      return {
        id: item.id,
        name: name || item.nameFr,
        category: item.category,
        description: description || item.descriptionFr,
        price: `${item.priceMad} DH`,
        note: note || undefined,
        glutenFree: item.glutenFree,
        shareable: item.shareable,
        available: item.available,
      };
    });
  }, [language, liveMenuItems, t.menu.items]);

  const matchesSearchAndDietary = (
    item: LocalizedMenuItem & { available: boolean },
    normalizedQuery: string
  ) => {
    if (dietaryFilter === 'glutenFree' && !item.glutenFree) return false;
    if (dietaryFilter === 'shareable' && !item.shareable) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  };

  const categoryCounts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const counts: Record<MenuCategory, number> = {
      all: 0,
      fritures: 0,
      grilles: 0,
      paellas: 0,
      desserts: 0,
    };
    for (const item of displayedMenuItems) {
      if (!matchesSearchAndDietary(item, normalizedQuery)) continue;
      counts.all += 1;
      counts[item.category] += 1;
    }
    return counts;
  }, [dietaryFilter, displayedMenuItems, searchQuery]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return displayedMenuItems.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      return matchesSearchAndDietary(item, normalizedQuery);
    });
  }, [dietaryFilter, displayedMenuItems, searchQuery, selectedCategory]);

  const groupedSections = useMemo(() => {
    const targetCategories =
      selectedCategory === 'all'
        ? ORDERED_CATEGORIES
        : ORDERED_CATEGORIES.filter((c) => c.id === selectedCategory);

    return targetCategories
      .map((cat, idx) => ({
        id: cat.id,
        chapterNumber: String(
          ORDERED_CATEGORIES.findIndex((o) => o.id === cat.id) + 1 || idx + 1
        ).padStart(2, '0'),
        label: t.menu.categories[cat.id],
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [ORDERED_CATEGORIES, filteredItems, selectedCategory, t.menu.categories]);

  return (
    <section id="carte" className="py-16 lg:py-24 bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-6 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-[#0C4A6E] tracking-wide">
              {t.menu.sectionEyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0C1B2A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.menu.headline}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.menu.intro}
            </p>
          </div>
        </div>

        {/* Spotlight Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.menu.spotlights.map((dish) => (
            <article
              key={dish.id}
              className="group bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveDish(dish)}
                className="aspect-[4/3] overflow-hidden bg-slate-100 block w-full text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0C4A6E]"
                aria-label={`${dish.title} — ${t.menu.viewDetails}`}
              >
                <SafeImage
                  src={SPOTLIGHT_IMAGE_BY_ID[dish.id] || IMAGES.fritureRoyale}
                  alt={dish.alt}
                  fallbackLabel={dish.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">{dish.origin}</span>
                    <span className="text-sm font-semibold text-[#0C4A6E] tabular-nums whitespace-nowrap shrink-0">
                      {dish.price}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0C1B2A]">
                    <button
                      type="button"
                      onClick={() => setActiveDish(dish)}
                      className="text-start hover:text-[#0C4A6E] transition-colors cursor-pointer"
                    >
                      {dish.title}
                    </button>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{dish.subtitle}</p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveDish(dish)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0C1B2A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Info className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.menu.viewDetails}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onReserveWithNote(dish.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C4A6E] hover:text-[#0C1B2A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.menu.reserveWithDish}</span>
                    <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? '-rotate-90' : ''}`} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Daily Catch Board */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-semibold text-[#0C1B2A] inline-flex items-center gap-2.5">
                <Fish className="w-5 h-5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                <span>{t.menu.dailyCatchTitle}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                {t.menu.dailyCatchSubtitle}
              </p>
            </div>
            <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
              {t.menu.dailyCatchNote}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveCatchItems.length > 0
              ? liveCatchItems.map((item) => {
                  const species =
                    language === 'ar'
                      ? item.speciesAr
                      : language === 'es'
                      ? item.speciesEs
                      : language === 'en'
                      ? item.speciesEn
                      : item.speciesFr;
                  const origin =
                    language === 'ar'
                      ? item.originAr
                      : language === 'es'
                      ? item.originEs
                      : language === 'en'
                      ? item.originEn
                      : item.originFr;
                  const preparation =
                    language === 'ar'
                      ? item.preparationAr
                      : language === 'es'
                      ? item.preparationEs
                      : language === 'en'
                      ? item.preparationEn
                      : item.preparationFr;
                  const isSoldOut = item.status === 'sold_out';
                  const isLimited = item.status === 'limited';
                  const isSelected = selectedItems.includes(species);

                  return (
                    <div
                      key={item.id}
                      className={`bg-white border rounded-xl p-4 flex flex-col justify-between gap-4 transition-colors ${
                        isSoldOut
                          ? 'border-slate-200 opacity-70'
                          : isSelected
                          ? 'border-[#0C4A6E]'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1 truncate">
                            <Anchor className="w-3 h-3 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                            <span className="truncate">{origin}</span>
                          </span>
                          <span className="font-semibold text-[#0C4A6E] tabular-nums whitespace-nowrap">
                            {item.priceMad} DH / {catchCopy.units[item.unit]}
                          </span>
                        </div>
                        <h4 className="font-display text-xl font-semibold text-[#0C1B2A]">
                          {species}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {preparation}
                          {' · '}
                          <span
                            className={
                              isSoldOut
                                ? 'font-medium text-rose-700'
                                : isLimited
                                ? 'font-medium text-amber-700'
                                : 'text-emerald-700'
                            }
                          >
                            {catchCopy.statuses[item.status]}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isSoldOut}
                        onClick={() => toggleDishSelection(species)}
                        className={`w-full py-2 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                          isSoldOut
                            ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#0C4A6E] text-white border-[#0C4A6E] cursor-pointer'
                            : 'text-[#0C4A6E] bg-[#F8FAFC] border-slate-200 hover:bg-[#0C4A6E] hover:text-white hover:border-[#0C4A6E] cursor-pointer'
                        }`}
                      >
                        {isSoldOut ? (
                          <span>{catchCopy.statuses.sold_out}</span>
                        ) : isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.menu.addedToTable}</span>
                          </>
                        ) : (
                          <span>{t.menu.preselectCatch}</span>
                        )}
                      </button>
                    </div>
                  );
                })
              : t.menu.dailyCatch.map((fish) => {
                  const isSelected = selectedItems.includes(fish.preselectNote);
                  return (
                    <div
                      key={fish.id}
                      className={`bg-white border rounded-xl p-4 flex flex-col justify-between gap-4 transition-colors ${
                        isSelected ? 'border-[#0C4A6E]' : 'border-slate-200'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Anchor className="w-3 h-3 text-[#0C4A6E]" aria-hidden="true" />
                            <span>{fish.origin}</span>
                          </span>
                          <span className="font-semibold text-[#0C4A6E] tabular-nums whitespace-nowrap">
                            {fish.priceGuide}
                          </span>
                        </div>
                        <h4 className="font-display text-xl font-semibold text-[#0C1B2A]">
                          {fish.species}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {fish.preparation} · {fish.availability}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleDishSelection(fish.preselectNote)}
                        className={`w-full py-2 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#0C4A6E] text-white border-[#0C4A6E]'
                            : 'text-[#0C4A6E] bg-[#F8FAFC] border-slate-200 hover:bg-[#0C4A6E] hover:text-white hover:border-[#0C4A6E]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.menu.addedToTable}</span>
                          </>
                        ) : (
                          <span>{t.menu.preselectCatch}</span>
                        )}
                      </button>
                    </div>
                  );
                })}
          </div>
        </div>

        {/* Full Menu */}
        <div className="space-y-8 pt-2">
          {/* Tier 1: Title + Search */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1">
              <h3 className="font-display text-3xl font-semibold text-[#0C1B2A]">
                {t.menu.fullMenuTitle}
              </h3>
              <p className="text-xs text-slate-500 tabular-nums">
                {filteredItems.length} / {displayedMenuItems.length}
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label={t.menu.searchAria}
                placeholder={t.menu.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 ps-9 pe-8 text-xs sm:text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0C1B2A] focus:outline-none focus:ring-2 focus:ring-[#0C4A6E] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label={t.menu.clearSearch}
                  onClick={() => setSearchQuery('')}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0C1B2A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Tier 2: Category Tabs + Culinary Preference Filter */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={t.menu.fullMenuTitle}
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl"
            >
              {MENU_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                const CategoryIcon = CATEGORY_ICON_BY_ID[category.id];
                const count = categoryCounts[category.id];
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0C1B2A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0C1B2A]'
                    }`}
                  >
                    <CategoryIcon className="w-3.5 h-3.5 text-[#0C4A6E] shrink-0" aria-hidden="true" />
                    <span>{t.menu.categories[category.id]}</span>
                    <span
                      dir="ltr"
                      className={`text-[11px] tabular-nums ${
                        active ? 'text-[#0C4A6E]' : 'text-slate-400'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label={t.menu.dietaryFilters.all}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl self-start xl:self-auto"
            >
              {(['all', 'glutenFree', 'shareable'] as DietaryFilter[]).map((key) => {
                const active = dietaryFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDietaryFilter(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0C4A6E] text-white'
                        : 'text-slate-600 hover:text-[#0C1B2A]'
                    }`}
                  >
                    {key === 'glutenFree' && <Leaf className="w-3 h-3 shrink-0" aria-hidden="true" />}
                    {key === 'shareable' && <Users className="w-3 h-3 shrink-0" aria-hidden="true" />}
                    <span>{t.menu.dietaryFilters[key]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {groupedSections.length === 0 ? (
            <div className="py-12 text-center bg-[#F8FAFC] border border-slate-200 rounded-2xl space-y-3">
              <p className="text-sm text-slate-600">{t.menu.emptySearch}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setDietaryFilter('all');
                }}
                className="px-4 py-2 text-xs font-medium text-[#0C4A6E] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                {t.menu.showAllMenu}
              </button>
            </div>
          ) : (
            <div className="space-y-12 pt-2">
              {groupedSections.map((section) => {
                const SectionIcon = CATEGORY_ICON_BY_ID[section.id];
                return (
                  <div key={section.id} className="space-y-4">
                    {/* Chapter Header */}
                    <div className="flex items-end justify-between gap-4 border-b border-[#0C1B2A]/15 pb-3">
                      <div className="flex items-center gap-3">
                        <span
                          dir="ltr"
                          className="text-xs font-semibold text-[#0C4A6E] tabular-nums"
                        >
                          {section.chapterNumber}.
                        </span>
                        <SectionIcon
                          className="w-4 h-4 text-[#0C4A6E] shrink-0"
                          aria-hidden="true"
                        />
                        <h4 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#0C1B2A] leading-none">
                          {section.label}
                        </h4>
                      </div>
                      <span
                        dir="ltr"
                        className="text-xs text-slate-500 tabular-nums shrink-0"
                      >
                        {section.items.length}
                      </span>
                    </div>

                    {/* Organized 2-Column Dish List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-1">
                      {section.items.map((item) => {
                        const isSelected = selectedItems.includes(item.name);
                        const isSoldOut = !item.available;
                        return (
                          <div
                            key={item.id}
                            className={`py-4 px-3 -mx-3 rounded-xl border-b transition-colors flex items-start justify-between gap-4 ${
                              isSoldOut
                                ? 'opacity-60 border-slate-200/70'
                                : isSelected
                                ? 'bg-[#F0F7FC] border-[#0C4A6E]/25'
                                : 'border-slate-200/80 hover:bg-[#F8FAFC]/80'
                            }`}
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <h5 className={`text-base font-semibold ${isSoldOut ? 'text-slate-500 line-through' : 'text-[#0C1B2A]'}`}>
                                  {item.name}
                                </h5>
                                {isSoldOut && (
                                  <span className="text-xs font-semibold text-rose-700">
                                    · {menuCopy.soldOutLabel}
                                  </span>
                                )}
                                {item.note && (
                                  <span className="text-xs text-[#0C4A6E] font-medium">
                                    · {item.note}
                                  </span>
                                )}
                                {item.glutenFree && (
                                  <span className="text-xs text-slate-500">
                                    · {t.menu.glutenFreeTag}
                                  </span>
                                )}
                                {item.shareable && (
                                  <span className="text-xs text-slate-500">
                                    · {t.menu.shareableTag}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-slate-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="flex items-center gap-3 shrink-0 pt-0.5">
                              <span
                                dir="ltr"
                                className="min-w-[4.75rem] text-end text-sm sm:text-base font-semibold text-[#0C1B2A] tabular-nums whitespace-nowrap"
                              >
                                {item.price}
                              </span>
                              <button
                                type="button"
                                disabled={isSoldOut}
                                onClick={() => toggleDishSelection(item.name)}
                                aria-label={
                                  isSoldOut
                                    ? `${menuCopy.soldOutLabel}: ${item.name}`
                                    : `${isSelected ? t.menu.addedToTable : t.menu.addToTable}: ${item.name}`
                                }
                                title={
                                  isSoldOut
                                    ? menuCopy.soldOutLabel
                                    : isSelected
                                    ? t.menu.addedToTable
                                    : t.menu.addToTable
                                }
                                className={`w-9 h-9 rounded-lg border inline-flex items-center justify-center transition-colors shrink-0 ${
                                  isSoldOut
                                    ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                                    : isSelected
                                    ? 'bg-[#0C4A6E] text-white border-[#0C4A6E] cursor-pointer'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#0C4A6E] hover:text-[#0C4A6E] cursor-pointer'
                                }`}
                              >
                                {isSelected ? (
                                  <Check className="w-4 h-4" />
                                ) : (
                                  <Plus className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Selection Action Summary Bar (floating on mobile above WhatsApp FAB, inline on desktop) */}
          {selectedItems.length > 0 && (
            <div className="fixed bottom-20 inset-x-4 z-30 md:static md:inset-x-auto md:z-auto p-3.5 sm:p-5 rounded-2xl bg-[#0C1B2A] text-white border border-slate-700/80 md:border-0 shadow-xl shadow-slate-900/25 md:shadow-none flex items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs sm:text-sm font-semibold truncate">
                  <span className="tabular-nums">{selectedItems.length}</span>{' '}
                  {selectedItems.length > 1
                    ? t.menu.selectionSummaryPlural
                    : t.menu.selectionSummarySingle}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300 line-clamp-1">
                  {selectedItems.join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedItems([])}
                  aria-label={t.menu.clearSelection}
                  className="p-2 md:px-3.5 md:py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <X className="w-4 h-4 md:hidden" aria-hidden="true" />
                  <span className="hidden md:inline">{t.menu.clearSelection}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReserveSelection}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium bg-white text-[#0C1B2A] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.menu.reserveWithSelection}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dish Provenance Lightbox Modal */}
      {activeDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0C1B2A]/70 backdrop-blur-sm"
          onClick={() => setActiveDish(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100">
              <SafeImage
                src={SPOTLIGHT_IMAGE_BY_ID[activeDish.id] || IMAGES.fritureRoyale}
                alt={activeDish.alt}
                fallbackLabel={activeDish.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={t.menu.closeDetails}
                onClick={() => setActiveDish(null)}
                className="absolute top-4 end-4 w-10 h-10 rounded-xl bg-white/95 text-[#0C1B2A] border border-slate-200 inline-flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">{activeDish.origin}</p>
                  <h3
                    id="dish-modal-title"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#0C1B2A]"
                  >
                    {activeDish.title}
                  </h3>
                </div>
                <span className="text-lg font-semibold text-[#0C4A6E] tabular-nums whitespace-nowrap">
                  {activeDish.price}
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{activeDish.subtitle}</p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs sm:text-sm">
                <div className="space-y-1">
                  <dt className="font-semibold text-[#0C1B2A] inline-flex items-center gap-1.5">
                    <Anchor className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                    <span>{t.menu.provenanceLabel}</span>
                  </dt>
                  <dd className="text-slate-600 leading-relaxed">{activeDish.provenance}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="font-semibold text-[#0C1B2A] inline-flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                    <span>{t.menu.preparationLabel}</span>
                  </dt>
                  <dd className="text-slate-600 leading-relaxed">{activeDish.preparation}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="font-semibold text-[#0C1B2A] inline-flex items-center gap-1.5">
                    <Coffee className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                    <span>{t.menu.pairingLabel}</span>
                  </dt>
                  <dd className="text-slate-600 leading-relaxed">{activeDish.pairing}</dd>
                </div>
                <div className="space-y-1">
                  <dt className="font-semibold text-[#0C1B2A] inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#0C4A6E]" aria-hidden="true" />
                    <span>{t.menu.portionLabel}</span>
                  </dt>
                  <dd className="text-slate-600 leading-relaxed">{activeDish.portionInfo}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveDish(null)}
                  className="px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0C1B2A] cursor-pointer"
                >
                  {t.menu.closeDetails}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const dishTitle = activeDish.title;
                    setActiveDish(null);
                    onReserveWithNote(dishTitle);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#0C4A6E] text-white rounded-lg hover:bg-[#075985] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Utensils className="w-4 h-4" aria-hidden="true" />
                  <span>{t.menu.reserveWithDish}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
