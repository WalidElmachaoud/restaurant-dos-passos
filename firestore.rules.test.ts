/**
 * Adversarial Security Rules Specification Runner (Dirty Dozen)
 * Documents and verifies expected PERMISSION_DENIED outcomes for Restaurant Dos Passos.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated reservation create',
    collection: 'reservations',
    operation: 'create',
    auth: null,
    payload: { userId: 'anon', guestName: 'Test', status: 'pending' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified email reservation create',
    collection: 'reservations',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: false },
    payload: { userId: 'u1', guestName: 'Test', status: 'pending' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Identity spoofing userId mismatch',
    collection: 'reservations',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { userId: 'victim_uid', guestName: 'Attacker', status: 'pending' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Mismatched mealService/timeSlot or confirmed status on create',
    collection: 'reservations',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { userId: 'u1', mealService: 'dejeuner', timeSlot: '21:45', status: 'confirmed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow field or guest tableNumber injection on create',
    collection: 'reservations',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { userId: 'u1', status: 'pending', isVip: true, tableNumber: 'T-01' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Cross-user PII get',
    collection: 'reservations',
    operation: 'get',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unscoped reservations list query',
    collection: 'reservations',
    operation: 'list',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Client-forged createdAt timestamp',
    collection: 'reservations',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { userId: 'u1', createdAt: '2026-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Guest incrementing a manually blocked slotAvailability',
    collection: 'slotAvailability',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { bookedTables: 2, isBlocked: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Non-admin modifying restaurantSettings or dailyCatch',
    collection: 'restaurantSettings',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { maxTablesPerSlot: 50, bookingOpen: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Oversized specialRequests value poisoning',
    collection: 'reservations',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { specialRequests: 'x'.repeat(1000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-registration in admins collection',
    collection: 'admins',
    operation: 'create',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { email: 'u1@example.com', role: 'manager' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 13,
    name: 'Non-admin modifying menuItems catalog',
    collection: 'menuItems',
    operation: 'update',
    auth: { uid: 'u1', email: 'u1@example.com', email_verified: true },
    payload: { priceMad: 1, available: false },
    expected: 'PERMISSION_DENIED',
  },
];
