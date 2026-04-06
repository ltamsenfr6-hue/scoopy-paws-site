# CLAUDE.md — Scoopy Paws Website

## Project Overview
Pet waste removal company serving the Downriver Detroit area. Playful but professional brand. This is a marketing + booking site that lets customers check their service area, get a price, and sign up — all in one flow.

## Stack
- Next.js (App Router)
- Tailwind CSS
- TypeScript
- Mock API (no database yet — log bookings to console + return success JSON)
- Stripe placeholder (UI only, no real Stripe integration yet)
- Deployed to Vercel

---

## Brand & Design

### Tone
Slightly humorous, friendly, trustworthy. Think: a company that doesn't take itself too seriously but shows up every week without fail.

### Colors
```
Blue:       #1A7FE8  (primary)
Blue Dark:  #0D5BB5
Blue Light: #E6F1FB
Green:      #3B9E2A  (secondary / CTAs)
Green Dark: #27700E
Green Light:#EAF3DE
White:      #FFFFFF
Off White:  #F8FBFF  (page background)
Gray Text:  #5A6478
Dark Text:  #1A2340
```

### Typography
- Google Fonts: `Fredoka One` (display/headings) + `Nunito` (body)
- Load via `next/font/google`
- Headings: Fredoka One, bold, large
- Body: Nunito, 400/700

### Visual Style
- Rounded corners everywhere (rounded-2xl, rounded-full for buttons)
- Soft shadows on cards
- Paw print emoji used tastefully as accent
- Mobile-first, responsive at all breakpoints

---

## File Structure

```
/app
  layout.tsx              # root layout, fonts, nav, footer
  page.tsx                # Home page
  /pricing
    page.tsx
  /how-it-works
    page.tsx
  /service-area
    page.tsx
  /signup
    page.tsx              # multi-step booking flow
  /out-of-area
    page.tsx              # out-of-area request form
  /confirmation
    page.tsx
  /api
    /booking
      route.ts            # mock POST endpoint

/components
  Nav.tsx
  Footer.tsx
  AddressChecker.tsx      # geocode + radius validation
  PricingCalculator.tsx   # dog count → weekly price
  BookingFlow.tsx         # multi-step form wrapper
  StepIndicator.tsx       # progress bar for booking steps
  TrustBadges.tsx
  HowItWorks.tsx

/lib
  geo.ts                  # haversine distance, geocoding logic
  pricing.ts              # pricing constants + calc function
  types.ts                # shared TypeScript types
```

---

## Business Logic

### Service Area Validation (`/lib/geo.ts`)
- Center point: Taylor, MI → lat: 42.2403, lng: -83.2697
- Max radius: 15 miles
- Geocode user address using Nominatim (free, no API key):
  ```
  https://nominatim.openstreetmap.org/search?format=json&q=ADDRESS&limit=1&countrycodes=us
  ```
- `countrycodes=us` automatically excludes Canada
- Use Haversine formula to calculate distance
- If distance > 15 miles → redirect to `/out-of-area`
- If distance <= 15 miles → proceed to booking

```ts
// Haversine
function haversine(lat1, lng1, lat2, lng2): number {
  const R = 3958.8 // miles
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}
```

### Pricing (`/lib/pricing.ts`)
```ts
export const PRICING: Record<number, number> = {
  1: 20,
  2: 24,
  3: 28,
  4: 32,
}
// 5+ dogs → redirect to quote form (out-of-area page with "large pack" flag)
// Billed weekly every Monday
```

---

## Pages

### Home (`/app/page.tsx`)
Sections in order:
1. **Hero**
   - Headline: `"We Take the Crap Out of Pet Care"` (Fredoka One, large)
   - Subheadline: `"Professional weekly yard cleanup for dog owners in the Downriver Detroit area."`
   - CTA button: `"Get My Price"` → scrolls to address checker
   - Background: soft blue-to-green gradient, paw print pattern overlay (CSS, subtle)

2. **Address Checker** (inline on home page)
   - Input: street address
   - Button: "Check My Area"
   - On valid: reveal pricing calculator below
   - On invalid/out of area: show friendly message + link to `/out-of-area`

3. **Pricing Preview** (shown after valid address)
   - 4 cards: 1 dog / 2 dogs / 3 dogs / 4 dogs
   - Selected card highlights in blue
   - Shows: `$XX/week · Billed every Monday`
   - CTA: `"Start My Service"` → goes to `/signup` with address + dog count pre-filled
   - Note: `"5 or more dogs? Let's talk."` → `/out-of-area?reason=large-pack`

4. **How It Works** (3 steps)
   - Step 1: Enter your address
   - Step 2: Pick your plan
   - Step 3: We handle the rest 🐾

5. **Trust Section**
   - ✅ Equipment sanitized between every home
   - ✅ Gate photos provided after every visit
   - ✅ Reliable weekly service — Monday through Thursday
   - ✅ Dogs must be secured during service

6. **Business Rules callout** (accordion or simple list)
   - Service runs Monday–Thursday
   - Billing every Monday
   - $15 charge if yard is inaccessible on service day
   - Weather delays possible — we'll notify you
   - Holidays shift service by one day
   - Excessive buildup may incur a one-time cleanup fee

7. **Referral Banner**
   - `"Refer a friend and get $10 off your next service"`
   - Simple banner, no logic needed yet — just display

8. **Final CTA**
   - `"Ready to reclaim your yard?"` + `"Get Started"` button

---

### Pricing Page (`/app/pricing/page.tsx`)
- Full pricing table with all 4 tiers
- Callout for 5+ dogs
- Repeat trust badges
- Billing info: "Billed weekly every Monday via card on file"
- FAQ section:
  - "What if my dog count changes?" → Contact us
  - "Is there a contract?" → No, cancel anytime
  - "What if my yard has excessive buildup?" → One-time cleanup fee may apply
  - "What about bad weather?" → We'll notify you of any delays

---

### How It Works Page (`/app/how-it-works/page.tsx`)
- Expanded version of the home page section
- Include all business rules clearly
- Timeline/step visual showing the weekly cycle
- Equipment sanitization callout
- Gate photo feature callout

---

### Service Area Page (`/app/service-area/page.tsx`)
SEO-optimized. Include this city list with a brief sentence per city:

```
Taylor, Wyandotte, Lincoln Park, Southgate, Allen Park,
Riverview, Trenton, Woodhaven, Brownstown Township, Gibraltar,
Flat Rock, Rockwood, Romulus, Belleville, Westland,
Inkster, Garden City, Dearborn Heights, Dearborn, Detroit (South),
Melvindale, Ecorse, River Rouge, Grosse Ile, Monroe
```

- H1: `"Dog Waste Removal Services in Downriver Detroit"`
- Each city as an H2 with a short paragraph: `"Serving [City], MI — weekly dog waste removal starting at $20/week."`
- Include the address checker widget at the top
- Schema markup: LocalBusiness JSON-LD

---

### Signup Flow (`/app/signup/page.tsx`)
Multi-step form. Use URL params or React state to carry data between steps. Show a step indicator at the top.

**Steps:**

| Step | Fields |
|------|--------|
| 1 | Address (pre-filled if coming from home, re-validate) |
| 2 | Number of dogs (1–4, or "5+" → redirect out-of-area) |
| 3 | Requested start date (date picker) + Preferred service day (Mon/Tue/Wed/Thu, optional) |
| 4 | First name, Last name, Phone, Email |
| 5 | Yard access notes (textarea, optional) |
| 6 | Card on file (Stripe placeholder UI — show card fields, note: "Your card will be charged $XX every Monday") |
| 7 | Agreement checkbox + Submit |

Agreement text:
> "I understand that service runs Monday–Thursday, billing occurs every Monday, and a $15 fee applies if my yard is inaccessible on my service day. I agree to secure my dogs during service."

On submit → POST to `/api/booking` → redirect to `/confirmation`

**Form state shape:**
```ts
{
  address: string
  addressDisplay: string
  dogs: number
  startDate: string
  preferredDay: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | null
  firstName: string
  lastName: string
  phone: string
  email: string
  yardNotes: string
  cardPlaceholder: true   // Stripe not wired yet
  agreed: boolean
}
```

---

### Out-of-Area Page (`/app/out-of-area/page.tsx`)
- Friendly message: `"Looks like you're just outside our current zone — but we're growing!"`
- Request form fields:
  - Name
  - Email
  - Address
  - Phone (optional)
  - Message (optional)
  - Reason (hidden field: `out-of-area` or `large-pack`)
- On submit → POST to `/api/booking` with type: `"service-request"`
- Confirmation message shown inline

---

### Confirmation Page (`/app/confirmation/page.tsx`)
- Headline: `"You're on the list! 🐾"`
- Body: `"We'll review your info, assign your route day, and confirm your start date shortly. Keep an eye on your inbox."`
- Show summary of what they signed up for (pull from query params or session)
- CTA: `"Back to Home"`

---

## API Route (`/app/api/booking/route.ts`)

Mock POST endpoint. No real database. Log the booking and return success.

```ts
// POST /api/booking
// Accepts booking form data or service request
// Returns: { success: true, bookingId: string }

export async function POST(req: Request) {
  const body = await req.json()
  
  const booking = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    type: body.type || 'booking',         // 'booking' | 'service-request'
    status: 'pending',                     // pending | confirmed | active | cancelled
    routeDay: null,                        // assigned later by owner
    ...body
  }

  console.log('[Scoopy Paws Booking]', booking)

  return Response.json({ success: true, bookingId: booking.id })
}
```

**Booking schema fields (for future Supabase migration):**
```
id                uuid
created_at        timestamp
type              text          -- 'booking' | 'service-request'
status            text          -- 'pending' | 'confirmed' | 'active' | 'cancelled'
route_day         text          -- null until assigned by owner
first_name        text
last_name         text
email             text
phone             text
address           text
address_display   text
dogs              integer
start_date        text
preferred_day     text
yard_notes        text
agreed            boolean
```

---

## SEO

- Each page gets unique `<title>` and `<meta description>` via Next.js `generateMetadata`
- Service Area page gets LocalBusiness JSON-LD schema
- Use semantic HTML throughout (h1, h2, section, article, nav)
- Alt text on all images/icons

### Meta examples:
```
Home:         "Scoopy Paws | Dog Waste Removal in Downriver Detroit"
Pricing:      "Pricing | Weekly Dog Poop Cleanup Starting at $20 | Scoopy Paws"
Service Area: "Service Area | Dog Waste Removal Near Taylor, MI | Scoopy Paws"
How It Works: "How It Works | Scoopy Paws Dog Waste Removal"
```

---

## Component Notes

### `AddressChecker.tsx`
- Debounce geocoding call (300ms)
- Show loading spinner during fetch
- Error states: "Address not found", "Outside our area", "US addresses only"
- On success: emit `{ address, lat, lng, display }` to parent

### `BookingFlow.tsx`
- Track current step in React state
- Validate each step before advancing
- Show step indicator (e.g. "Step 3 of 7")
- Allow going back without losing data
- Pre-fill address + dogs if passed via query params from home page

### `PricingCalculator.tsx`
- Dog count buttons (1 / 2 / 3 / 4 / 5+)
- Live price display
- "Billed weekly every Monday" label
- "5+ dogs" → shows different CTA

---

## Build Order (follow this sequence)

1. `layout.tsx` — fonts, nav, footer, global styles
2. `/lib/geo.ts` + `/lib/pricing.ts` + `/lib/types.ts`
3. `AddressChecker.tsx` + `PricingCalculator.tsx` components
4. Home page — wire up components, all sections
5. `/signup` — full multi-step booking flow
6. `/api/booking/route.ts` — mock endpoint
7. `/confirmation` page
8. `/out-of-area` page
9. `/pricing`, `/how-it-works`, `/service-area` pages
10. SEO metadata on all pages
11. Final pass: mobile responsiveness, loading states, error states

---

## Notes for Claude Code

- Keep components small and focused — one job per file
- Use TypeScript strictly — no `any`
- All forms: controlled components with React state
- No third-party form libraries needed (react-hook-form is fine if preferred)
- Tailwind only — no inline styles, no CSS modules
- All colors defined as Tailwind config extensions or use arbitrary values consistently
- Test every page at mobile width (375px) before moving on
- The address checker is the most critical component — get it solid before building around it
