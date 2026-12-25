import { useEffect, useState } from 'react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
} from 'firebase/firestore';
import { db } from '../firebase';
import {
  DEFAULT_RESTAURANT_SETTINGS,
  DailyCatchRecord,
  DailyCatchStatus,
  DailyCatchUnit,
  MenuItemCategory,
  MenuItemRecord,
  RestaurantSettings,
  SETTINGS_DOC_ID,
} from '../types/reservation';

export function useRestaurantSettings() {
  const [settings, setSettings] = useState<RestaurantSettings>(DEFAULT_RESTAURANT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const ref = doc(db, 'restaurantSettings', SETTINGS_DOC_ID);
    const unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          setSettings({
            maxTablesPerSlot: Number(d.maxTablesPerSlot ?? DEFAULT_RESTAURANT_SETTINGS.maxTablesPerSlot),
            maxPartySize: Number(d.maxPartySize ?? DEFAULT_RESTAURANT_SETTINGS.maxPartySize),
            bookingOpen: d.bookingOpen !== false,
            lunchOpen: d.lunchOpen !== false,
            dinnerOpen: d.dinnerOpen !== false,
            noticeFr: String(d.noticeFr ?? ''),
            noticeEn: String(d.noticeEn ?? ''),
            noticeEs: String(d.noticeEs ?? ''),
            noticeAr: String(d.noticeAr ?? ''),
            updatedAt: d.updatedAt ?? null,
            updatedBy: d.updatedBy ? String(d.updatedBy) : undefined,
          });
        } else {
          setSettings(DEFAULT_RESTAURANT_SETTINGS);
        }
        setLoaded(true);
      },
      () => {
        setLoaded(true);
      }
    );
    return unsubscribe;
  }, []);

  return { settings, loaded };
}

export function useDailyCatch() {
  const [items, setItems] = useState<DailyCatchRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'dailyCatch'), limit(20));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list: DailyCatchRecord[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            speciesFr: String(d.speciesFr ?? ''),
            speciesEn: String(d.speciesEn ?? ''),
            speciesEs: String(d.speciesEs ?? ''),
            speciesAr: String(d.speciesAr ?? ''),
            originFr: String(d.originFr ?? ''),
            originEn: String(d.originEn ?? ''),
            originEs: String(d.originEs ?? ''),
            originAr: String(d.originAr ?? ''),
            preparationFr: String(d.preparationFr ?? ''),
            preparationEn: String(d.preparationEn ?? ''),
            preparationEs: String(d.preparationEs ?? ''),
            preparationAr: String(d.preparationAr ?? ''),
            priceMad: Number(d.priceMad ?? 0),
            unit: (d.unit as DailyCatchUnit) || 'piece',
            status: (d.status as DailyCatchStatus) || 'available',
            sortOrder: Number(d.sortOrder ?? 0),
            updatedAt: d.updatedAt ?? null,
          };
        });
        list.sort((a, b) => a.sortOrder - b.sortOrder);
        setItems(list);
        setLoaded(true);
      },
      () => {
        setLoaded(true);
      }
    );
    return unsubscribe;
  }, []);

  return { items, loaded };
}

export function useMenuItems() {
  const [items, setItems] = useState<MenuItemRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'menuItems'), limit(60));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list: MenuItemRecord[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          const category = (d.category as MenuItemCategory) || 'fritures';
          return {
            id: docSnap.id,
            nameFr: String(d.nameFr ?? ''),
            nameEn: String(d.nameEn ?? ''),
            nameEs: String(d.nameEs ?? ''),
            nameAr: String(d.nameAr ?? ''),
            descriptionFr: String(d.descriptionFr ?? ''),
            descriptionEn: String(d.descriptionEn ?? ''),
            descriptionEs: String(d.descriptionEs ?? ''),
            descriptionAr: String(d.descriptionAr ?? ''),
            noteFr: String(d.noteFr ?? ''),
            noteEn: String(d.noteEn ?? ''),
            noteEs: String(d.noteEs ?? ''),
            noteAr: String(d.noteAr ?? ''),
            category,
            priceMad: Number(d.priceMad ?? 0),
            glutenFree: Boolean(d.glutenFree),
            shareable: Boolean(d.shareable),
            available: d.available !== false,
            sortOrder: Number(d.sortOrder ?? 0),
            updatedAt: d.updatedAt ?? null,
          };
        });
        list.sort((a, b) => {
          if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
          return a.nameFr.localeCompare(b.nameFr);
        });
        setItems(list);
        setLoaded(true);
      },
      () => {
        setLoaded(true);
      }
    );
    return unsubscribe;
  }, []);

  return { items, loaded };
}
