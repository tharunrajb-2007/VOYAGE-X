# Data Plan

## Context provenance
- `VoyageX is a Full Stack Travel Package Management System... Users can select a state, choose a destination, and instantly view all the important tourist attractions` (verbatim request; defines states TN/Kerala/Karnataka/AP/Gujarat, destination detail fields, packages, enquiry, admin dashboard)
- Tamil voice note in request: pick a place like Rameswaram/Kanyakumari/Thiruchendur/Palani and show famous places around it, where to eat, what to see; cover all of Tamil Nadu plus parts of Kerala, Karnataka, Andhra Pradesh (shapes catalog weighting: TN deepest, others smaller; food notes per destination)
- User prefers Tamil conversation but the project spec is an English portfolio product; UI in English with Tamil place-name touches.

## Tested sources
### Image search CLI (destination photos)
**Used by**: build-time assets under client/src/assets/, imported by client; DB rows store an image slug key
**Test command**: `/opt/hatch/bin/image-search "Rameswaram Ramanathaswamy Temple" --max-results 3` (also Munnar, Hampi)
**Sample output**: Rameswaram result media_url https://www.revivaltravelsrameswaram.com/images/ramanathaswamy-temple.jpg with description confirming Ramanathaswamy Temple corridor/gopuram; Munnar tea gardens and Hampi stone chariot similarly confirmed by descriptions
**Processing**: For each seeded destination, search its landmark, prefer simple HTTPS media_url, preflight with curl cross-origin referer, download bytes into client/src/assets/, verify with gm identify + muse.read, reject watermarked/stock-preview (e.g. Shutterstock result rejected) or wrong-subject images; imageless fallback layout if a fetch fails

### Web search (destination facts)
**Used by**: seed catalog copy (attractions, best time, tips) written at build time
**Test command**: browser.search "Rameswaram famous tourist attractions Dhanushkodi Pamban Bridge best time to visit"
**Sample output**: Ramanathaswamy Temple (Char Dham/Jyotirlinga, 22 theerthams), Dhanushkodi ghost town destroyed 1964 cyclone ~18-20km, Arichal Munai, Pamban bridges (new vertical-lift opened Apr 2025), Kalam Memorial, best time Oct-Mar; sources https://travelindia.io/travel-to-rameswaram/ , https://voyonix.com/destinations/rameswaram
**Processing**: Seed copy grounded in well-established facts + spot web checks; volatile fields (entry fee, exact timings) phrased cautiously ('check locally / varies') rather than invented precision; distances approximate and labelled approx. All seeded content is editable in Admin, so the owner can correct/extend without code changes.

## Catalog plan (seeded once via idempotent seedCatalog action, post-submit)
- Tamil Nadu (deepest): Rameswaram, Kanyakumari, Thiruchendur, Palani, Madurai, Thanjavur, Ooty, Kodaikanal, Mahabalipuram, Chennai (10)
- Kerala: Munnar, Alleppey, Kochi, Wayanad (4)
- Karnataka: Hampi, Mysuru, Coorg, Bengaluru (4)
- Andhra Pradesh: Tirupati, Visakhapatnam, Araku Valley (3)
- Gujarat: Statue of Unity (Kevadia), Somnath, Dwarka, Rann of Kutch (4)
- Each destination: overview, hero image, best time, how to reach, food notes, travel tips, 4-6 attractions (name, category, description, approx distance, timing note, fee note, maps search link), nearby destinations
- Packages: ~8 starter packages linked to destinations with duration, indicative starting price labelled 'confirm on enquiry', inclusions, itinerary days — all admin-editable; presented as VoyageX's own offerings, not third-party prices
- Enquiries: user-submitted, stored, admin-managed with status

## Long-term data behavior
- **Refresh policy**: none; catalog is owner-managed content, not live data. No schedules.
- **Growth**: admin adds states/destinations/attractions/packages without code changes (scalable architecture as requested)
- **Ordering**: featured first, then name; attractions by sort order
- **Time semantics**: enquiry created_at viewer-local; travel dates are plain dates

## Rejected approaches
- **Tried**: per-attraction photos for ~120 attractions
  **Why rejected**: sourcing/verification cost too high and reuse would misdepict; destination hero + gallery-style cards carry the imagery, attractions get category icons and rich detail
- **Tried**: JWT auth / MongoDB / Cloudinary as named in spec
  **Why rejected**: platform provides viewer identity (owner-only admin via ctx.viewer.isOwner), SQLite via ctx.db, bundled/blob images; same product behaviour on this runtime
- **Interactive map**: destinations get outbound 'Open in maps' search links per place instead of an embedded map, keeping detail pages fast on phones; no invented coordinates

## Expansion 2026-12-29 (all-India + hotels + Arupadai + TJ_SPARK)
- User asked: all over India; many places in Tamil Nadu/Karnataka/Andhra Pradesh/Kerala, 1–2 in other states; one specific recommended hotel per destination and per package; full Arupadai Veedu (Thiruparankundram, Thiruchendur, Palani, Swamimalai, Thiruthani, Pazhamudhircholai); TJ_SPARK logo mark, VoyageX title unchanged; home "most popular" = most-visited across India (Agra, Varanasi, Jaipur, Goa, Alleppey, Srinagar).
- Added 43 destinations (TN +8 incl. 4 missing Arupadai temples, Kerala +4, Karnataka +5, Andhra Pradesh +4, 22 across 17 other states/UTs) and 4 packages; Arupadai package upgraded to all six temples, 6 days. Totals: 22 states, 68 destinations, 14 packages.
- Hero photos for the 43 new destinations sourced with the image-search CLI (same preflight/download/convert process as above; stock-watermark hosts rejected), stored in client/src/assets/<slug>.jpg.
- Recommended hotels are named real properties presented as VoyageX's recommendation, editable in Admin; availability confirmed on enquiry.
- Applied to existing data idempotently via the expandCatalog action (post-submit); seedCatalog also runs it for fresh installs.

## Round-2 corrections 2026-12-29 (logo, back nav, min 5/state, TN districts, Goa)
- User uploaded exact TJ SPARK logo (workspace/user/files/51046_0_0r24.png); emblem crop in header, full logo in footer.
- Back navigation fixed with hash/history entries per screen + visible Back button + scroll restore; mobile bottom nav added.
- Catalog expanded via expand2.ts (idempotent, applied by expandCatalog post-submit): every state minimum 5 destinations, Goa 9 famous spots, Tamil Nadu 46 destinations covering all 38 districts (Dindigul, Coimbatore, Salem, Yercaud, Krishnagiri, Erode etc.), every destination 6–7+ surrounding spots (Rameswaram 13), 5 new packages. Totals: 22 states, 164 destinations, 1134 attractions, 19 packages.
- New destination photos sourced with image-search CLI (same preflight/download/convert process), stored in client/src/assets/<slug>.jpg.
- Hotels unchanged per user; every new destination/package also names one specific recommended hotel.

## Admin password + photo upload + hotels tab (2026-12-29)
- User asked: Admin dashboard opens by typing a password (no Gmail/email login); dashboard ready to add a place with all details and photo, add/join a package, add a hotel, and add anything else; no other website changes.
- Implemented: salted PBKDF2-HMAC-SHA256 (600k iterations) password hash server-side only (admin_auth table set once by owner-authenticated bootstrap after submit; no password/hash in source or file pack; changeable in Admin → Password; 5 failed attempts = 5-minute lock), session tokens (admin_sessions, 7-day expiry), all admin actions accept owner identity or a valid session token. Admin link now visible to everyone; password gate in UI.
- Photo upload: admin forms upload/resize photos in-browser, stored via ctx.blobs under admin-img/, imageKey stored as blob:<key>, resolved to URLs in getCatalog imageUrls. Existing bundled photos remain selectable.
- Hotels tab: add/edit the specific recommended hotel for any destination or package via updateRecommendedHotel.
- The admin password itself is not recorded in code, README, DATA-PLAN or the GitHub file pack — only its salted PBKDF2 hash is in the server database.
