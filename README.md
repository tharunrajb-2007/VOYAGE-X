# VoyageX — Travel Package Management System

A full-stack travel platform: explore destinations by state, open a rich guide for
any place (famous temples/landmarks with photos, hotels & food, rooms & stays,
surroundings with districts, best time, how to reach, travel tips), browse tour
packages with day-wise itineraries, and send booking enquiries. A
password-protected Admin Dashboard manages all content dynamically — states,
places, surrounding spots, packages, hotels and customer enquiries — with no
code changes needed to grow the catalog.

## Coverage (all over India, by TJ_SPARK)

Every state has at least 5 destinations; Tamil Nadu is deepest with all
38 districts represented, and Goa covers all its famous spots:

- **Tamil Nadu** (46, all 38 districts): Rameswaram, Kanyakumari,
  Thiruchendur, Palani, Madurai, Thanjavur, Ooty, Kodaikanal, Mahabalipuram,
  Chennai, the six Arupadai Veedu temples, Trichy, Kumbakonam, Coimbatore,
  Yercaud, Kanchipuram, Velankanni, Valparai, Dindigul, Erode, Krishnagiri,
  Salem, Tirunelveli, Vellore, Hogenakkal, Theni, Gangaikonda Cholapuram,
  Pichavaram, Kalvarayan Hills, Karur, Mayiladuthurai, Namakkal, Perambalur,
  Pudukkottai, Arcot–Ranipet, Karaikudi, Courtallam, Yelagiri, Tiruppur,
  Tiruvannamalai, Tiruvarur, Gingee, Srivilliputhur
- **Goa** (9): Goa overview, Panaji, Palolem, Baga–Calangute, Old Goa,
  Dudhsagar, Anjuna–Vagator, Colva, Arambol
- **Karnataka** (9), **Kerala** (8), **Andhra Pradesh** (7)
- **5 each** in Gujarat, Telangana, Maharashtra, Rajasthan, Delhi,
  Uttar Pradesh, Uttarakhand, Himachal Pradesh, Punjab, West Bengal,
  Odisha, Madhya Pradesh, Jammu & Kashmir, Ladakh, Assam, Meghalaya, Sikkim

22 states, 164 destinations, 1,134 surrounding spots (6–7+ per destination;
Rameswaram has 13), 19 tour packages. In-app back navigation: every screen
has a history entry and a Back button, so Back returns to the previous
VoyageX screen instead of leaving the website. The TJ SPARK logo in the
header/footer is the owner's uploaded logo. Every
destination and every package names one specific recommended hotel to stay
at. The Arupadai Veedu package covers all six Murugan temples:
Thiruparankundram, Thiruchendur, Palani, Swamimalai, Thiruthani and
Pazhamudhircholai.

## Tech stack (this build)

| Concept in the original project idea | Implementation here |
|---|---|
| React + responsive UI | React 19 + TypeScript + Tailwind CSS, mobile-first |
| Node.js + Express API | Typed server actions (`server/src/actions.ts`) — the API layer |
| MongoDB | SQLite via Drizzle ORM (`server/src/schema.ts`, `drizzle/*.sql` migrations) |
| JWT authentication | Admin password login (no email/Gmail): salted PBKDF2 hash stored server-side only (no password or hash in source/file pack), session token issued on login, enforced in every admin action; site owner is also accepted |
| Cloudinary image management | Real destination/attraction photos bundled in `client/src/assets/` by image key; admin can also upload new photos from the dashboard (stored in blob storage) |

## Project structure

```
voyagex/
├── client/
│   ├── index.html
│   └── src/
│       ├── App.tsx        # All screens: Home, Explore, Destination guide,
│       │                  # Packages, Package detail, Enquiry, Contact, Admin
│       ├── api.ts         # Typed RPC client (types flow from server actions)
│       ├── images.ts      # Image-key → bundled photo map (generated)
│       ├── assets/        # 94 real photos (destinations + attractions)
│       ├── theme.css      # Design tokens (teal / marigold / ivory), dark mode
│       └── main.tsx       # React root + query client
├── server/src/
│   ├── actions.ts         # API: getCatalog, seedCatalog, submitEnquiry,
│   │                      # admin password login + CRUD for states/places/
│   │                      # spots/packages/hotels, photo upload, enquiries
│   ├── schema.ts          # DB tables: states, destinations, attractions,
│   │                      # packages, enquiries, admin_auth, admin_sessions
│   ├── seed.ts            # Starter catalog content (seeded once, then editable)
│   └── expand.ts          # All-India expansion: 43 more destinations,
│                          # Arupadai Veedu package, recommended hotels
├── drizzle/               # SQL migrations
├── space.json             # App metadata
└── DATA-PLAN.md           # Data sources & provenance notes
```

## How it works

1. **Catalog flow** — `getCatalog` returns states, destinations, attractions and
   packages in one typed response; the client renders search, filters and guides
   from it. Search matches English name, Tamil name, district and category.
2. **Destination guide** — hero photo + gallery, overview, attraction cards
   (photo, distance, timings, entry fee, maps link), "Hotels & food" and
   "Rooms & stays" guides, surroundings (nearby destinations with districts),
   related packages, and an enquiry form.
3. **Enquiries** — travellers submit name/phone/destination/dates; rows land in
   the `enquiries` table and appear in Admin with status workflow
   (new → contacted → confirmed → closed) and tap-to-call.
4. **Admin** — open **Admin** (header/footer) and type the admin password; no
   Gmail/email login. The password is stored only as a salted hash on the
   server (never in this README or the file pack) and can be changed in
   Admin → Password. Five wrong attempts lock login for 5 minutes. In the
   dashboard you can: add a place with all details and an uploaded photo,
   add surrounding spots, add/join a package with its places and hotel,
   add/edit the recommended hotel for any place or package (Hotels tab),
   add states, and manage enquiries. Guide text fields use `|` to separate
   bullet points.
5. **Seeding** — `seedCatalog` inserts the starter catalog once (idempotent),
   then `expandCatalog` adds the all-India catalog (22 states, 68
   destinations, recommended hotel for every destination and package);
   after that, the database is the source of truth and Admin edits win.

## Store this project on GitHub

1. Unzip `VoyageX-TJ_SPARK-GitHub-File-Pack.zip` — you get a `VoyageX/` folder
   with all source files (HTML entry in `client/index.html`, CSS in
   `client/src/theme.css`, TypeScript/React in `client/src/`, server actions
   in `server/src/`, SQL migrations in `drizzle/`, photos in
   `client/src/assets/`).
2. On github.com, create a new empty repository named `VoyageX`
   (no README/.gitignore — this pack already includes them).
3. Upload: either drag-and-drop the contents of `VoyageX/` into the repo's
   "uploading an existing file" page, or with git:
   `cd VoyageX && git init && git add . && git commit -m "VoyageX by TJ_SPARK" && git branch -M main && git remote add origin https://github.com/<your-username>/VoyageX.git && git push -u origin main`

## Notes for presenting / GitHub

- Prices are indicative "starting from" values, confirmed on enquiry — edit them
  in Admin → Packages.
- Timings/entry fees are written cautiously ("check locally") where they change
  often; the footer says so too.
- To port this to a classic MERN stack: `actions.ts` maps 1:1 to Express routes,
  `schema.ts` tables map to Mongoose models, `seed.ts` becomes a seed script,
  and image keys become Cloudinary URLs.
