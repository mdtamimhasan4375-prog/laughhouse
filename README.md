# LaughHouse — Comedy Club, Banani, Dhaka

A complete static website for LaughHouse, an original fictional comedy club in Banani, Dhaka: stand-up specials, improv, roasts, family matinees, musical comedy and a Tuesday open mic. Midnight-navy design with acid-yellow, coral and hot-pink accents, marquee bulbs and ticket-stub cards. Prices in Bangladeshi taka (৳).

## Pages (18)
- `index.html` — hero, next six shows, the room, headliners, resident comics, open-mic and membership banners, audience quotes
- `shows.html` — all 12 shows (Jan–Mar 2027) with search, format chips, language and max-price filters, sort, grid/list toggle
- `show.html?id=` — show detail: lineup, MC, age limit, running time, per-date seats left, reviews + write a review, similar shows, save/favourite
- `booking.html?id=&date=` — interactive seat map: front tables, booths, general admission and balcony with per-zone pricing, pre-sold seats, up to 12 seats held through checkout
- `checkout.html` — validated guest details, food/drink pre-order add-ons, promo `LAUGH10` (10% off), automatic member discount, bKash/Nagad/card payment validation, booking-reference confirmation
- `comedians.html` — 10 resident comedians with follow/unfollow and full profiles with upcoming dates
- `openmic.html` — how it works, six upcoming Tuesday nights with slots-left, signup form with slot picker and confirmation
- `classes.html` — 6 stand-up/improv/workshop courses with places-left and enrolment flow
- `menu.html` — 14-item food & drinks menu with category filter and pre-order cart (applies at checkout)
- `membership.html` — 3 tiers, savings calculator, join/cancel flow; discount applies automatically at checkout
- `about.html` — club story, rooms, group/private hire, house rules
- `contact.html` — validated contact form, address, box-office hours
- `faq.html` — accordion FAQ and house rules
- `login.html` / `signup.html` / `forgot.html` — local accounts; passwords stored only as salted SHA-256 hashes in the browser, never sent anywhere
- `dashboard.html` — my tickets (cancel + CSV export), open-mic signups, saved shows, followed comedians, my reviews, classes, profile edit
- `404.html` — not-found page

## How it works
- Static HTML/CSS/JS (`app.js` renders each page shell), relative paths, GitHub Pages compatible, phone-responsive, dark theme with light-theme toggle.
- Everything persists in `localStorage`: accounts/session, bookings (booked seats stay sold; cancelled seats return to sale), saved shows, follows, reviews, open-mic signups, class enrolments, membership, newsletter signups, contact messages and the food pre-order cart.
- 12 original shows across stand-up specials, improv, roast, family matinee, late show, musical comedy, open mic and a Valentine's special, in Bangla, English and Hindilish.

## Images
55 real photographs from Pexels (Pexels License), downloaded into `images/` (no hotlinking), max width 1100px, each recorded in `images/SOURCES.md` with subject, photo ID and source URL. Three generic stage/audience photos were copied from the StageLight Theatre project with their source entries carried over; the rest are fresh comedy/club/food/portrait photography. Every image was visually checked on contact sheets before use.

## Local test
Open `index.html` in a browser, or serve the folder: `python3 -m http.server` then visit `http://localhost:8000`.
