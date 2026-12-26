# Sunrise Repairs — Appliance Repair Booking

A mobile-first (`360px`) appliance repair booking page for **Sunrise Repairs** (a made-up shop in Pune), built with React, Vite, TypeScript, Tailwind CSS v4, and `lucide-react`.

## 1. Live Demo
[Sunrise-Repairs-Booking](https://sunrise-repairs-booking.vercel.app/)

## 2. Walkthrough Video (2–3 min)
[WALKTHROUUGH VIDEO](https://drive.google.com/file/d/1o60b4nyqHajGInp1JxlFLAwfNcKwO5R4/view?usp=drive_link)

## 3. How to Run Locally

Requires **Node.js** (v18+ recommended) and **npm**.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

(Optional) To preview the production build locally:

```bash
npm run preview
```

## 4. What Was Built & How Edge States Work

A single-page, mobile-first (`360px` wide, zero horizontal scroll) booking flow where a first-time customer can pick a service (`AC repair`, `Fridge repair`, `Washing machine repair`, or `Geyser repair`), choose a day and available 12-hour time slot, enter their name and 10-digit Indian mobile number, and receive a booking confirmation receipt.

- **Accessibility & UX:**
  - Full keyboard-only navigation using `Tab`, `Shift+Tab`, `Enter`, and `Space`, with crisp `focus-visible` outlines (`2px solid #2563EB`, `2px` offset) on every interactive element.
  - Minimum `48px` height on all buttons and inputs, `16px` input font size (prevents mobile auto-zoom), and digits-only 10-digit phone input enforcement.
  - Global `prefers-reduced-motion: reduce` support (collapses animations/transitions and switches programmatic scrolling to instant).
  - Inline validation errors without browser alert popups.
  - **Golden Rule:** Customer **Name** and **Phone Number** are held at the top level in `App.tsx` and are never cleared during load failures, retries, or slot-taken conflicts.
- **Small, Single-Purpose Components:**
  - `src/components/`: `Header`, `ServicePicker`, `DayTabs`, `SlotGrid`, `SlotsSkeleton`, `SlotsErrorCard`, `EmptyDayCard`, `SlotTakenBanner`, `BookingForm`, `BookingConfirmation`.
  - `src/lib/`: `slotsApi.ts` (simulated API), `formatters.ts` (date, 12-hour time, and INR formatting).
  - `src/types/booking.ts` and `src/data/slots.json`.

### Edge States & How to Trigger Them

- **Loading:** Every slot fetch waits `1000ms` before resolving, showing pulsing skeleton placeholders matching the 4 day tabs and 5 slot buttons.
- **Load Failed:** Powered by a deterministic `sessionStorage` counter (`sr_load_count`) in `src/lib/slotsApi.ts`. Every **4th** load/reload (`4, 8, 12…`) triggers a red error card with a working **"Try Again"** button. *(Note: in `npm run dev`, React `StrictMode` mounts twice on load, so the error appears every 2nd reload; in production builds it triggers strictly every 4th load.)*
- **Empty Day:** **`Wed, 6 Jan`** (`2027-01-06`) has `0` free slots in `src/data/slots.json`. Selecting that tab (or booking/losing the last slot on another day) displays a calm empty-day card with a one-tap button to jump to the next day with open slots.
- **Slot Just Taken:** Powered by a deterministic `sessionStorage` counter (`sr_confirm_count`) on **Confirm Booking** (`600ms` simulated check). It triggers on the **1st** booking attempt, then the **5th**, **9th**, and so on—immediately marking that slot as **Booked** (disabled), showing an amber `role="alert"` banner, scrolling and moving focus to the banner, and preserving the customer's typed **Name**, **Phone Number**, selected service, and selected day. *(If that was the last free slot on the day, the empty-day card appears automatically.)*

## 5. Time Spent
Time Spent: ~3.5 hours on the timer (~2.5 hours for staged development, manual 360px/keyboard testing, bug fixes, and Vercel deployment; ~1 hour for the walkthrough video and documentation), plus ~1 hour of upfront UI/architecture planning before starting.

## 6. What I Left Out (Honest List)

- **Customer address field:** Left out to match the brief and keep `360px` mobile booking fast; the shop confirms the address on the pre-arrival call.
- **Real backend / database persistence:** All bookings and slot updates live in React state only, so booked slots reset if you reload the page or clear the session.
- **SMS / OTP verification & multi-appliance booking:** Out of scope for this single-service booking flow.

## 7. AI Tools Used (Full Disclosure)

- **Gemini:** Brainstorming, color psychology (Blue + Orange complementary palette), component architecture, and breaking the build into staged prompts.
- **Google Stitch:** Initial mobile UI visual reference.
- **Antigravity:** Code generation across staged prompts.

Every stage was manually tested at `360px` width and with keyboard-only navigation, including manual bug fixes (strict 10-digit digits-only phone cap and deterministic 1-in-4 `sessionStorage` failure counters).
