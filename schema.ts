import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const states = sqliteTable("states", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tagline: text("tagline").notNull().default(""),
  description: text("description").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  sort: integer("sort").notNull().default(0),
});

export const destinations = sqliteTable("destinations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  stateId: integer("state_id").notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tamilName: text("tamil_name").notNull().default(""),
  district: text("district").notNull().default(""),
  category: text("category").notNull().default("Temple Town"),
  tagline: text("tagline").notNull().default(""),
  overview: text("overview").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  bestTime: text("best_time").notNull().default(""),
  idealDays: text("ideal_days").notNull().default(""),
  howToReach: text("how_to_reach").notNull().default(""),
  foodGuide: text("food_guide").notNull().default(""),
  stayGuide: text("stay_guide").notNull().default(""),
  tips: text("tips").notNull().default(""),
  featured: integer("featured").notNull().default(0),
  recommendedHotel: text("recommended_hotel").notNull().default(""),
  sort: integer("sort").notNull().default(0),
});

export const attractions = sqliteTable("attractions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  destinationId: integer("destination_id").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull().default("Landmark"),
  description: text("description").notNull().default(""),
  distance: text("distance").notNull().default(""),
  timings: text("timings").notNull().default(""),
  entryFee: text("entry_fee").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  sort: integer("sort").notNull().default(0),
});

export const packages = sqliteTable("packages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  destinationSlugs: text("destination_slugs").notNull().default("[]"),
  routeLabel: text("route_label").notNull().default(""),
  durationDays: integer("duration_days").notNull().default(2),
  priceFrom: integer("price_from").notNull().default(0),
  summary: text("summary").notNull().default(""),
  itinerary: text("itinerary").notNull().default(""),
  inclusions: text("inclusions").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  featured: integer("featured").notNull().default(0),
  recommendedHotel: text("recommended_hotel").notNull().default(""),
  sort: integer("sort").notNull().default(0),
});

export const adminAuth = sqliteTable("admin_auth", {
  id: integer("id").primaryKey(),
  passwordHash: text("password_hash").notNull(),
  salt: text("salt").notNull(),
  failedAttempts: integer("failed_attempts").notNull().default(0),
  lockedUntil: integer("locked_until").notNull().default(0),
  updatedAt: integer("updated_at").notNull().default(0),
});

export const adminSessions = sqliteTable("admin_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  createdAt: integer("created_at").notNull(),
  expiresAt: integer("expires_at").notNull(),
});

export const enquiries = sqliteTable("enquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  destination: text("destination").notNull().default(""),
  packageName: text("package_name").notNull().default(""),
  travelDate: text("travel_date").notNull().default(""),
  travellers: integer("travellers").notNull().default(2),
  message: text("message").notNull().default(""),
  status: text("status", { enum: ["new", "contacted", "confirmed", "closed"] })
    .notNull()
    .default("new"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
