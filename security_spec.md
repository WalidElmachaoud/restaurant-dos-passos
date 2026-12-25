# Security Specification — Restaurant Dos Passos

## 1. Data Invariants
1. **Identity Ownership**: Every document in `/reservations/{reservationId}` created by a guest must have `userId == request.auth.uid`, and `userId` is immutable on update.
2. **Email Verification Gate**: All authenticated write operations require `request.auth.token.email_verified == true`.
3. **PII Isolation**: Guest contact details (`guestName`, `guestPhone`, `guestEmail`, `specialRequests`) reside exclusively in `/reservations/{reservationId}`, readable only by the owning guest (`resource.data.userId == request.auth.uid`) or verified restaurant manager (`isAdmin()`). Public collections (`/slotAvailability`, `/restaurantSettings`, `/dailyCatch`, `/menuItems`) contain zero PII.
4. **Meal Service & Slot Consistency**: `dejeuner` only allows `12:30`, `13:15`, `14:00`, `15:00`; `diner` only allows `19:30`, `20:15`, `21:00`, `21:45`. Every reservation's `slotKey` must match its `date` and `timeSlot`, verified atomically against `slotAvailability` via `getAfter()`.
5. **Initial Status & Terminal State Locking**: Guest-created reservations must start with `status == 'pending'`, cannot assign `tableNumber`, and cannot spoof offline `source`. Once a reservation reaches `cancelled` or `completed`, non-admin users cannot update it.
6. **Non-Destructive Slot Blocking**: `slotAvailability/{slotId}` supports an optional `isBlocked` boolean controlled strictly by admins so real `bookedTables` counts stay accurate. Non-admin users cannot increment a blocked slot or modify `maxTables`/`isBlocked`.
7. **Single Global Configuration**: `/restaurantSettings/{settingId}` enforces `settingId == 'config'`, forbids `list` and `delete`, is publicly readable via `get`, and writable strictly by verified admins.
8. **Live Catch & Full Menu Integrity**: `/dailyCatch/{catchId}` and `/menuItems/{itemId}` are publicly readable (zero PII) and writable/deletable strictly by verified admins with validated multilingual fields, `priceMad` in `[1, 5000]`, explicit enums/booleans, and `updatedAt == request.time`.
9. **Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
10. **Strict Schema & Bounds**: All IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), all strings enforce `size()` bounds, and shadow/extra keys are rejected via `hasOnly`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Reservation Create**: Anonymous client attempts `create` on `/reservations/res_1` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts `create` on `/reservations/res_2` -> `PERMISSION_DENIED`.
3. **Identity Spoofing on Create**: User A (`uid_a`) creates a reservation setting `userId: "uid_b"` -> `PERMISSION_DENIED`.
4. **Status Shortcutting / Mismatched Service**: Guest creates a reservation with `status: "confirmed"` or `mealService: "dejeuner"` + `timeSlot: "21:45"` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection / Guest tableNumber**: Guest includes extra key `isVip: true` or sets `tableNumber: "T-01"` on create -> `PERMISSION_DENIED`.
6. **PII Cross-Read (Get)**: User A attempts `get` on `/reservations/res_owned_by_b` -> `PERMISSION_DENIED`.
7. **Unscoped List Scraping**: User A queries `/reservations` without `where('userId', '==', 'uid_a')` -> `PERMISSION_DENIED`.
8. **Client Timestamp Forgery**: Guest submits static `createdAt: "2026-01-01T00:00:00Z"` instead of `request.time` -> `PERMISSION_DENIED`.
9. **Terminal State Mutation / Blocked Slot Booking**: Guest re-opens a `cancelled` reservation or increments a `slotAvailability` doc where `isBlocked == true` -> `PERMISSION_DENIED`.
10. **Privilege Escalation on Settings / Catch**: Non-admin attempts `set` on `/restaurantSettings/config` or `create` on `/dailyCatch/dorade` -> `PERMISSION_DENIED`.
11. **Path ID Poisoning / Oversized String**: Guest writes `/reservations/` + 300-char ID, 5KB `specialRequests`, or invalid `slotId` -> `PERMISSION_DENIED`.
12. **Admin Registry Self-Registration**: Non-admin attempts `set` on `/admins/{ownUid}` -> `PERMISSION_DENIED`.
