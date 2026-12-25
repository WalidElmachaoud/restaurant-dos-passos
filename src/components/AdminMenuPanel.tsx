import { useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Edit3,
  Plus,
  Save,
  Trash2,
  Upload,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { MENU_CATEGORIES, MenuCategory } from '../data/restaurantData';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { ADMIN_DB_COPY } from '../i18n/adminDbCopy';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  MenuItemCategory,
  MenuItemRecord,
  VALIDATION_RULES,
} from '../types/reservation';

interface AdminMenuPanelProps {
  items: MenuItemRecord[];
}

interface MenuDraft {
  id: string | null;
  category: MenuItemCategory;
  priceMad: number;
  sortOrder: number;
  glutenFree: boolean;
  shareable: boolean;
  available: boolean;
  nameFr: string;
  nameEn: string;
  nameEs: string;
  nameAr: string;
  descriptionFr: string;
  descriptionEn: string;
  descriptionEs: string;
  descriptionAr: string;
  noteFr: string;
  noteEn: string;
  noteEs: string;
  noteAr: string;
}

const EMPTY_DRAFT: MenuDraft = {
  id: null,
  category: 'fritures',
  priceMad: 90,
  sortOrder: 1,
  glutenFree: false,
  shareable: false,
  available: true,
  nameFr: '',
  nameEn: '',
  nameEs: '',
  nameAr: '',
  descriptionFr: '',
  descriptionEn: '',
  descriptionEs: '',
  descriptionAr: '',
  noteFr: '',
  noteEn: '',
  noteEs: '',
  noteAr: '',
};

function parsePriceMad(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, '');
  const parsed = Number(digits);
  if (!Number.isFinite(parsed) || parsed < VALIDATION_RULES.priceMadMin) {
    return 100;
  }
  return Math.min(VALIDATION_RULES.priceMadMax, Math.round(parsed));
}

function clampString(value: string, max: number): string {
  return value.trim().slice(0, max);
}

function ensureValidName(primary: string, fallback: string): string {
  const cleaned = clampString(primary || fallback, VALIDATION_RULES.menuNameMax);
  if (cleaned.length >= VALIDATION_RULES.menuNameMin) return cleaned;
  return clampString(`${cleaned} -`, VALIDATION_RULES.menuNameMax);
}

export function AdminMenuPanel({ items }: AdminMenuPanelProps) {
  const { language, t } = useLanguage();
  const copy = ADMIN_DB_COPY[language].menu;

  const [categoryFilter, setCategoryFilter] = useState<MenuCategory>('all');
  const [draft, setDraft] = useState<MenuDraft | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const orderedCategories = useMemo(
    () =>
      MENU_CATEGORIES.filter(
        (c): c is { id: MenuItemCategory; label: string } => c.id !== 'all'
      ),
    []
  );

  const filteredItems = useMemo(() => {
    if (categoryFilter === 'all') return items;
    return items.filter((item) => item.category === categoryFilter);
  }, [categoryFilter, items]);

  const countsByCategory = useMemo(() => {
    const counts: Record<MenuCategory, number> = {
      all: items.length,
      fritures: 0,
      grilles: 0,
      paellas: 0,
      desserts: 0,
    };
    for (const item of items) {
      counts[item.category] += 1;
    }
    return counts;
  }, [items]);

  const getLocalizedName = (item: MenuItemRecord): string =>
    language === 'ar'
      ? item.nameAr
      : language === 'es'
      ? item.nameEs
      : language === 'en'
      ? item.nameEn
      : item.nameFr;

  const getLocalizedDesc = (item: MenuItemRecord): string =>
    language === 'ar'
      ? item.descriptionAr
      : language === 'es'
      ? item.descriptionEs
      : language === 'en'
      ? item.descriptionEn
      : item.descriptionFr;

  const openNewDraft = () => {
    setFormError(null);
    setFeedback(null);
    setDraft({
      ...EMPTY_DRAFT,
      category: categoryFilter === 'all' ? 'fritures' : categoryFilter,
      sortOrder: Math.min(VALIDATION_RULES.sortOrderMax, items.length + 1),
    });
  };

  const openEditDraft = (item: MenuItemRecord) => {
    setFormError(null);
    setFeedback(null);
    setDraft({
      id: item.id,
      category: item.category,
      priceMad: item.priceMad,
      sortOrder: item.sortOrder,
      glutenFree: item.glutenFree,
      shareable: item.shareable,
      available: item.available,
      nameFr: item.nameFr,
      nameEn: item.nameEn,
      nameEs: item.nameEs,
      nameAr: item.nameAr,
      descriptionFr: item.descriptionFr,
      descriptionEn: item.descriptionEn,
      descriptionEs: item.descriptionEs,
      descriptionAr: item.descriptionAr,
      noteFr: item.noteFr,
      noteEn: item.noteEn,
      noteEs: item.noteEs,
      noteAr: item.noteAr,
    });
  };

  const handleImportDefaults = async () => {
    if (items.length > 0) return;
    setImporting(true);
    setFeedback(null);
    setFormError(null);
    try {
      const frList = TRANSLATIONS.fr.menu.items;
      const enMap = new Map(TRANSLATIONS.en.menu.items.map((i) => [i.id, i]));
      const esMap = new Map(TRANSLATIONS.es.menu.items.map((i) => [i.id, i]));
      const arMap = new Map(TRANSLATIONS.ar.menu.items.map((i) => [i.id, i]));

      const batch = writeBatch(db);
      frList.forEach((frItem, idx) => {
        const enItem = enMap.get(frItem.id);
        const esItem = esMap.get(frItem.id);
        const arItem = arMap.get(frItem.id);
        const docRef = doc(db, 'menuItems', frItem.id);
        batch.set(docRef, {
          nameFr: clampString(frItem.name, VALIDATION_RULES.menuNameMax),
          nameEn: ensureValidName(enItem?.name ?? '', frItem.name),
          nameEs: ensureValidName(esItem?.name ?? '', frItem.name),
          nameAr: ensureValidName(arItem?.name ?? '', frItem.name),
          descriptionFr: clampString(frItem.description, VALIDATION_RULES.menuDescMax),
          descriptionEn: clampString(
            enItem?.description ?? frItem.description,
            VALIDATION_RULES.menuDescMax
          ),
          descriptionEs: clampString(
            esItem?.description ?? frItem.description,
            VALIDATION_RULES.menuDescMax
          ),
          descriptionAr: clampString(
            arItem?.description ?? frItem.description,
            VALIDATION_RULES.menuDescMax
          ),
          noteFr: clampString(frItem.note ?? '', VALIDATION_RULES.menuNoteMax),
          noteEn: clampString(enItem?.note ?? '', VALIDATION_RULES.menuNoteMax),
          noteEs: clampString(esItem?.note ?? '', VALIDATION_RULES.menuNoteMax),
          noteAr: clampString(arItem?.note ?? '', VALIDATION_RULES.menuNoteMax),
          category: frItem.category,
          priceMad: parsePriceMad(frItem.price),
          glutenFree: Boolean(frItem.glutenFree),
          shareable: Boolean(frItem.shareable),
          available: true,
          sortOrder: idx + 1,
          updatedAt: serverTimestamp(),
        });
      });

      await batch.commit();
      setFeedback(copy.importedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'menuItems');
    } finally {
      setImporting(false);
    }
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setFormError(null);
    setFeedback(null);

    const baseName = clampString(draft.nameFr, VALIDATION_RULES.menuNameMax);
    const price = Math.round(Number(draft.priceMad));
    if (
      baseName.length < VALIDATION_RULES.menuNameMin ||
      !Number.isFinite(price) ||
      price < VALIDATION_RULES.priceMadMin ||
      price > VALIDATION_RULES.priceMadMax
    ) {
      setFormError(copy.validationError);
      return;
    }

    const sortOrder = Math.max(
      0,
      Math.min(VALIDATION_RULES.sortOrderMax, Math.round(Number(draft.sortOrder) || 0))
    );

    const payload = {
      nameFr: baseName,
      nameEn: ensureValidName(draft.nameEn, baseName),
      nameEs: ensureValidName(draft.nameEs, baseName),
      nameAr: ensureValidName(draft.nameAr, baseName),
      descriptionFr: clampString(draft.descriptionFr, VALIDATION_RULES.menuDescMax),
      descriptionEn: clampString(
        draft.descriptionEn || draft.descriptionFr,
        VALIDATION_RULES.menuDescMax
      ),
      descriptionEs: clampString(
        draft.descriptionEs || draft.descriptionFr,
        VALIDATION_RULES.menuDescMax
      ),
      descriptionAr: clampString(
        draft.descriptionAr || draft.descriptionFr,
        VALIDATION_RULES.menuDescMax
      ),
      noteFr: clampString(draft.noteFr, VALIDATION_RULES.menuNoteMax),
      noteEn: clampString(draft.noteEn, VALIDATION_RULES.menuNoteMax),
      noteEs: clampString(draft.noteEs, VALIDATION_RULES.menuNoteMax),
      noteAr: clampString(draft.noteAr, VALIDATION_RULES.menuNoteMax),
      category: draft.category,
      priceMad: price,
      glutenFree: draft.glutenFree,
      shareable: draft.shareable,
      available: draft.available,
      sortOrder,
      updatedAt: serverTimestamp(),
    };

    setSaving(true);
    const targetRef = draft.id
      ? doc(db, 'menuItems', draft.id)
      : doc(collection(db, 'menuItems'));

    try {
      await setDoc(targetRef, payload);
      setFeedback(copy.savedNotice);
      setDraft(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `menuItems/${targetRef.id}`);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleAvailable = async (item: MenuItemRecord) => {
    setBusyId(item.id);
    setFeedback(null);
    try {
      await updateDoc(doc(db, 'menuItems', item.id), {
        available: !item.available,
        updatedAt: serverTimestamp(),
      });
      setFeedback(copy.savedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `menuItems/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleInlinePriceUpdate = async (item: MenuItemRecord, rawValue: string) => {
    const parsed = Math.round(Number(rawValue));
    if (
      !Number.isFinite(parsed) ||
      parsed < VALIDATION_RULES.priceMadMin ||
      parsed > VALIDATION_RULES.priceMadMax ||
      parsed === item.priceMad
    ) {
      return;
    }
    setBusyId(item.id);
    setFeedback(null);
    try {
      await updateDoc(doc(db, 'menuItems', item.id), {
        priceMad: parsed,
        updatedAt: serverTimestamp(),
      });
      setFeedback(copy.savedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `menuItems/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: MenuItemRecord) => {
    setBusyId(item.id);
    setFeedback(null);
    try {
      await deleteDoc(doc(db, 'menuItems', item.id));
      setConfirmDeleteId(null);
      setFeedback(copy.deletedNotice);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `menuItems/${item.id}`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0C4A6E]/10 text-[#0C4A6E] flex items-center justify-center shrink-0">
            <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-semibold text-[#0C1B2A]">
              {copy.title}
            </h4>
            <p className="text-xs text-slate-500">{copy.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {items.length === 0 && (
            <button
              type="button"
              disabled={importing}
              onClick={() => void handleImportDefaults()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0C4A6E] bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 disabled:opacity-60 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{importing ? copy.importingBtn : copy.importDefaultsBtn}</span>
            </button>
          )}
          <button
            type="button"
            onClick={openNewDraft}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.addBtn}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            aria-label={copy.cancelBtn}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Editor Form */}
      {draft && (
        <form
          onSubmit={(e) => void handleSaveDraft(e)}
          className="bg-[#F8FAFC] border border-[#0C4A6E]/30 rounded-2xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h5 className="text-sm font-semibold text-[#0C1B2A]">
              {draft.id ? copy.formTitleEdit : copy.formTitleNew}
            </h5>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="text-slate-400 hover:text-[#0C1B2A] cursor-pointer"
              aria-label={copy.cancelBtn}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.categoryLabel}</span>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as MenuItemCategory })
                }
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              >
                {orderedCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {t.menu.categories[cat.id]}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.priceLabel}</span>
              <input
                type="number"
                dir="ltr"
                required
                min={VALIDATION_RULES.priceMadMin}
                max={VALIDATION_RULES.priceMadMax}
                value={draft.priceMad}
                onChange={(e) => setDraft({ ...draft, priceMad: Number(e.target.value) })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.orderLabel}</span>
              <input
                type="number"
                dir="ltr"
                min={0}
                max={VALIDATION_RULES.sortOrderMax}
                value={draft.sortOrder}
                onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.nameLabel} (FR) *</span>
              <input
                type="text"
                required
                minLength={VALIDATION_RULES.menuNameMin}
                maxLength={VALIDATION_RULES.menuNameMax}
                value={draft.nameFr}
                onChange={(e) => setDraft({ ...draft, nameFr: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.nameLabel} (EN)</span>
              <input
                type="text"
                maxLength={VALIDATION_RULES.menuNameMax}
                value={draft.nameEn}
                onChange={(e) => setDraft({ ...draft, nameEn: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.nameLabel} (ES)</span>
              <input
                type="text"
                maxLength={VALIDATION_RULES.menuNameMax}
                value={draft.nameEs}
                onChange={(e) => setDraft({ ...draft, nameEs: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.nameLabel} (AR)</span>
              <input
                type="text"
                dir="rtl"
                maxLength={VALIDATION_RULES.menuNameMax}
                value={draft.nameAr}
                onChange={(e) => setDraft({ ...draft, nameAr: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.descriptionLabel} (FR)</span>
              <textarea
                rows={2}
                maxLength={VALIDATION_RULES.menuDescMax}
                value={draft.descriptionFr}
                onChange={(e) => setDraft({ ...draft, descriptionFr: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] resize-none"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.descriptionLabel} (EN)</span>
              <textarea
                rows={2}
                maxLength={VALIDATION_RULES.menuDescMax}
                value={draft.descriptionEn}
                onChange={(e) => setDraft({ ...draft, descriptionEn: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] resize-none"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.descriptionLabel} (ES)</span>
              <textarea
                rows={2}
                maxLength={VALIDATION_RULES.menuDescMax}
                value={draft.descriptionEs}
                onChange={(e) => setDraft({ ...draft, descriptionEs: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] resize-none"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.descriptionLabel} (AR)</span>
              <textarea
                rows={2}
                dir="rtl"
                maxLength={VALIDATION_RULES.menuDescMax}
                value={draft.descriptionAr}
                onChange={(e) => setDraft({ ...draft, descriptionAr: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A] resize-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.noteLabel} (FR)</span>
              <input
                type="text"
                maxLength={VALIDATION_RULES.menuNoteMax}
                value={draft.noteFr}
                onChange={(e) => setDraft({ ...draft, noteFr: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.noteLabel} (EN)</span>
              <input
                type="text"
                maxLength={VALIDATION_RULES.menuNoteMax}
                value={draft.noteEn}
                onChange={(e) => setDraft({ ...draft, noteEn: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.noteLabel} (ES)</span>
              <input
                type="text"
                maxLength={VALIDATION_RULES.menuNoteMax}
                value={draft.noteEs}
                onChange={(e) => setDraft({ ...draft, noteEs: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-medium text-slate-700">{copy.noteLabel} (AR)</span>
              <input
                type="text"
                dir="rtl"
                maxLength={VALIDATION_RULES.menuNoteMax}
                value={draft.noteAr}
                onChange={(e) => setDraft({ ...draft, noteAr: e.target.value })}
                className="w-full h-9 px-2.5 text-xs bg-white border border-slate-300 rounded-lg text-[#0C1B2A]"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.available}
                onChange={(e) => setDraft({ ...draft, available: e.target.checked })}
                className="rounded border-slate-300 text-[#0C4A6E] focus:ring-[#0C4A6E]"
              />
              <span>{copy.availableLabel}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.glutenFree}
                onChange={(e) => setDraft({ ...draft, glutenFree: e.target.checked })}
                className="rounded border-slate-300 text-[#0C4A6E] focus:ring-[#0C4A6E]"
              />
              <span>{copy.glutenFreeLabel}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.shareable}
                onChange={(e) => setDraft({ ...draft, shareable: e.target.checked })}
                className="rounded border-slate-300 text-[#0C4A6E] focus:ring-[#0C4A6E]"
              />
              <span>{copy.shareableLabel}</span>
            </label>
          </div>

          {formError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="px-3.5 py-2 text-xs font-medium text-slate-600 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              {copy.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{saving ? copy.savingBtn : copy.saveBtn}</span>
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {MENU_CATEGORIES.map((category) => {
          const active = categoryFilter === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setCategoryFilter(category.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                active
                  ? 'bg-white text-[#0C1B2A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0C1B2A]'
              }`}
            >
              <span>{t.menu.categories[category.id]}</span>
              <span dir="ltr" className="text-[11px] text-slate-400 tabular-nums">
                ({countsByCategory[category.id]})
              </span>
            </button>
          );
        })}
      </div>

      {/* Menu List */}
      {items.length === 0 ? (
        <div className="p-8 text-center bg-[#F8FAFC] border border-dashed border-slate-300 rounded-2xl space-y-3">
          <p className="text-sm text-slate-600">{copy.empty}</p>
          <button
            type="button"
            disabled={importing}
            onClick={() => void handleImportDefaults()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] disabled:opacity-60 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{importing ? copy.importingBtn : copy.importDefaultsBtn}</span>
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {filteredItems.map((item) => {
            const isBusy = busyId === item.id;
            const isConfirmingDelete = confirmDeleteId === item.id;
            return (
              <div
                key={item.id}
                className={`p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                  item.available ? 'bg-white hover:bg-slate-50/70' : 'bg-slate-50/80 opacity-80'
                }`}
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span dir="ltr" className="text-[11px] font-mono text-slate-400 tabular-nums">
                      #{item.sortOrder}
                    </span>
                    <h5 className="text-sm font-semibold text-[#0C1B2A]">
                      {getLocalizedName(item)}
                    </h5>
                    <span className="text-[11px] text-slate-500">
                      · {t.menu.categories[item.category]}
                    </span>
                    {!item.available && (
                      <span className="text-[11px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                        {copy.soldOutLabel}
                      </span>
                    )}
                    {item.glutenFree && (
                      <span className="text-[11px] text-slate-500">
                        · {copy.glutenFreeLabel}
                      </span>
                    )}
                    {item.shareable && (
                      <span className="text-[11px] text-slate-500">
                        · {copy.shareableLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {getLocalizedDesc(item)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="inline-flex items-center gap-1">
                    <input
                      type="number"
                      dir="ltr"
                      key={`${item.id}-${item.priceMad}`}
                      defaultValue={item.priceMad}
                      min={VALIDATION_RULES.priceMadMin}
                      max={VALIDATION_RULES.priceMadMax}
                      disabled={isBusy}
                      aria-label={copy.priceLabel}
                      onBlur={(e) => void handleInlinePriceUpdate(item, e.target.value)}
                      className="w-20 h-8 px-2 text-xs font-semibold text-end bg-white border border-slate-300 rounded-lg text-[#0C1B2A] tabular-nums"
                    />
                    <span dir="ltr" className="text-xs text-slate-500 font-medium">
                      DH
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleAvailable(item)}
                    className={`h-8 px-2.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      item.available
                        ? 'text-emerald-800 bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                        : 'text-rose-800 bg-rose-50 border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    {item.available ? copy.availableLabel : copy.soldOutLabel}
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => openEditDraft(item)}
                    aria-label={`${copy.editBtn}: ${getLocalizedName(item)}`}
                    className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#0C4A6E] bg-white border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.editBtn}</span>
                  </button>

                  {isConfirmingDelete ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDelete(item)}
                        className="h-8 px-2.5 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 cursor-pointer"
                      >
                        {copy.confirmDeleteBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="h-8 px-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                      >
                        {copy.cancelBtn}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isBusy}
                      aria-label={`${copy.deleteBtn}: ${getLocalizedName(item)}`}
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="h-8 w-8 inline-flex items-center justify-center text-slate-400 hover:text-rose-700 rounded-lg hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
