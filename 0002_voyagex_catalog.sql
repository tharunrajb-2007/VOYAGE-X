DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE states (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_key TEXT NOT NULL DEFAULT '',
  sort INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE destinations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  state_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  tamil_name TEXT NOT NULL DEFAULT '',
  district TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Temple Town',
  tagline TEXT NOT NULL DEFAULT '',
  overview TEXT NOT NULL DEFAULT '',
  image_key TEXT NOT NULL DEFAULT '',
  best_time TEXT NOT NULL DEFAULT '',
  ideal_days TEXT NOT NULL DEFAULT '',
  how_to_reach TEXT NOT NULL DEFAULT '',
  food_guide TEXT NOT NULL DEFAULT '',
  stay_guide TEXT NOT NULL DEFAULT '',
  tips TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0,
  sort INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE attractions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  destination_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Landmark',
  description TEXT NOT NULL DEFAULT '',
  distance TEXT NOT NULL DEFAULT '',
  timings TEXT NOT NULL DEFAULT '',
  entry_fee TEXT NOT NULL DEFAULT '',
  image_key TEXT NOT NULL DEFAULT '',
  sort INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE packages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  destination_slugs TEXT NOT NULL DEFAULT '[]',
  route_label TEXT NOT NULL DEFAULT '',
  duration_days INTEGER NOT NULL DEFAULT 2,
  price_from INTEGER NOT NULL DEFAULT 0,
  summary TEXT NOT NULL DEFAULT '',
  itinerary TEXT NOT NULL DEFAULT '',
  inclusions TEXT NOT NULL DEFAULT '',
  image_key TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0,
  sort INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  destination TEXT NOT NULL DEFAULT '',
  package_name TEXT NOT NULL DEFAULT '',
  travel_date TEXT NOT NULL DEFAULT '',
  travellers INTEGER NOT NULL DEFAULT 2,
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  created_at INTEGER NOT NULL
);
