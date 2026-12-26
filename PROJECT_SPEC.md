# Sunrise Repairs — Project Spec & Verification Checklist

## 1. Core Goal
Build a mobile-first (360px wide) appliance repair booking page for **Sunrise Repairs** (a made-up shop in Pune). A first-time customer on a phone must be able to pick a service, pick a free time slot, enter their name and phone number, and see a booking confirmation without help.

## 2. Data & Simulated API Rules
- Copy the provided `slots.json` into `src/data/slots.json`.
- Load it through a dedicated helper (`src/lib/slotsApi.ts`) that:
  - Waits **1 second** before resolving (so loading state is always visible).
  - Randomly fails **~25% of the time** (1 in 4) so failed loading really happens.
  - Supports optional quiet demo overrides (Force Load Error / Force Slot Taken) for easy testing.
- Use the actual data from `slots.json`:
  - `visitFee`: ₹199 (`INR`)
  - 4 services: AC repair (₹499), Fridge repair (₹399), Washing machine repair (₹449), Geyser repair (₹349).
  - 4 days (`2027-01-04` to `2027-01-07`), 5 slots per day (`09:00` to `17:00`, formatted to 12-hour AM/PM).
  - Note: `2027-01-06` has 0 free slots (natural Empty Day).

## 3. Required Edge States (25 pts)
1. **Loading:** Clear skeleton placeholders during the 1-second fetch.
2. **Load Failed:** Clear red error card with a working "Try Again" button.
3. **Empty Day:** Clear calm state when a day has no free slots (e.g., Wed, 6 Jan) with an easy way to switch days.
4. **Slot Just Taken:** Simulated conflict right when the user clicks Confirm (~25% random chance + demo toggle). That slot immediately becomes Booked/disabled, an amber `role="alert"` banner appears, and focus moves cleanly so the user can pick another slot.
5. **GOLDEN RULE:** Never clear or lose the customer's typed **Name** or **Phone Number** when any error, retry, or slot-just-taken conflict happens.

## 4. UX, Accessibility & Design System (30 pts)
- **360px Mobile-First:** Zero horizontal scroll, minimum 48px height on all buttons/inputs, 16px input font size (no mobile auto-zoom).
- **Keyboard-Only:** Entire booking flow must work with `Tab`, `Shift+Tab`, `Enter`, and `Space`, with unmistakable `focus-visible` outlines.
- **Reduced Motion:** Respect `prefers-reduced-motion: reduce`.
- **Color System (60-30-10 Blue + Orange + White):**
  - 60% White/Light Slate (`#FFFFFF` cards on `#F8FAFC` background, `#E2E8F0` dividers).
  - 30% Trust Blue (`#1E3A8A` headers/active day tabs, `#2563EB` selected service/slot, `#EFF6FF` selected tint).
  - 10% Sunrise Orange (`#EA580C`) reserved ONLY for the Sunrise logo icon and the main "Confirm Booking" CTA button.
  - Semantic states: Green (`#15803D`/`#DCFCE7`) for Confirmed, Red (`#DC2626`/`#FEF2F2`) for Load Failed, Amber (`#D97706`/`#FFFBEB`) for Slot Taken.

## 5. Code Quality & Deliverables (45 pts)
- **Small, clearly named components (20 pts):** Single-purpose files (`Header`, `ServicePicker`, `DayTabs`, `SlotGrid`, `SlotsSkeleton`, `SlotsErrorCard`, `EmptyDayCard`, `SlotTakenBanner`, `BookingForm`, `BookingConfirmation`, `DemoControls`).
- **Git Hygiene:** Commit incrementally after each stage in a public repo.
- **README (10 pts):** Live Vercel link at top, exact setup commands that work first try, time spent, honest list of what is missing, and a transparent list of every AI tool used and for what.
- **Screen Recording (15 pts):** 2–3 min voice video linked in README.
