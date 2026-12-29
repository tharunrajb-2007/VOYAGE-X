import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { asc, desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { SEED_DESTINATIONS, SEED_PACKAGES, SEED_STATES } from "./seed";
import { applyExpansion } from "./expand";

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
/* ---- Admin password auth (no email/Gmail login) ----
   The admin password is set once by the site owner (bootstrapAdminPassword,
   run right after this build is submitted) and stored only as a salted
   PBKDF2-HMAC-SHA256 hash in the admin_auth table. No password or password
   hash exists in source code, the README, or the GitHub file pack. The
   password can be changed any time in Admin -> Password. */
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_FAILED = 5;
const LOCK_MS = 5 * 60 * 1000;
const PBKDF2_ITERATIONS = 600000;

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function randomHex(bytes: number): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Slow password KDF: PBKDF2-HMAC-SHA256, stored as pbkdf2$iterations$hashHex. */
async function hashPassword(password: string, saltHex: string, iterations = PBKDF2_ITERATIONS): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: hexToBytes(saltHex), iterations }, key, 256,
  );
  const hex = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `pbkdf2$${iterations}$${hex}`;
}
async function verifyPassword(password: string, saltHex: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "pbkdf2") return false;
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 1000) return false;
  return safeEqual(await hashPassword(password, saltHex, iterations), stored);
}

async function getAdminAuth(ctx: Ctx) {
  const rows = await ctx.db<typeof schema>().select().from(schema.adminAuth)
    .where(eq(schema.adminAuth.id, 1)).limit(1);
  return rows[0] ?? null;
}

/** Admin = site owner (in Muse) OR a valid password session token. */
async function requireAdmin(ctx: Ctx, token: string) {
  if (ctx.viewer?.isOwner) return;
  if (token) {
    const tokenHash = await sha256Hex(token);
    const rows = await ctx.db<typeof schema>().select().from(schema.adminSessions)
      .where(eq(schema.adminSessions.tokenHash, tokenHash)).limit(1);
    const session = rows[0];
    if (session && session.expiresAt > Date.now()) return;
  }
  throw new Error("Admin password required. Please open the Admin dashboard and enter the password.");
}

const adminTokenField = z.string().max(200).default("");

const stateOut = z.object({ id: z.number(), name: z.string(), slug: z.string(), tagline: z.string(), description: z.string(), imageKey: z.string() });
const destOut = z.object({
  id: z.number(), stateId: z.number(), name: z.string(), slug: z.string(), tamilName: z.string(),
  district: z.string(), category: z.string(), tagline: z.string(), overview: z.string(), imageKey: z.string(),
  bestTime: z.string(), idealDays: z.string(), howToReach: z.string(), foodGuide: z.string(),
  stayGuide: z.string(), tips: z.string(), featured: z.boolean(), recommendedHotel: z.string(),
});
const attrOut = z.object({
  id: z.number(), destinationId: z.number(), name: z.string(), category: z.string(), description: z.string(),
  distance: z.string(), timings: z.string(), entryFee: z.string(), imageKey: z.string(),
});
const pkgOut = z.object({
  id: z.number(), name: z.string(), slug: z.string(), destinations: z.array(z.string()), routeLabel: z.string(),
  durationDays: z.number(), priceFrom: z.number(), summary: z.string(), itinerary: z.string(),
  inclusions: z.string(), imageKey: z.string(), featured: z.boolean(), recommendedHotel: z.string(),
});
const enquiryOut = z.object({
  id: z.number(), name: z.string(), phone: z.string(), email: z.string(), destination: z.string(),
  packageName: z.string(), travelDate: z.string(), travellers: z.number(), message: z.string(),
  status: z.enum(["new", "contacted", "confirmed", "closed"]), createdAt: z.string(),
});

const okRes = z.object({ ok: z.literal(true) });
type Ok = z.infer<typeof okRes>;

export const Actions = {
  getCatalog: defineAction({
    description: "Returns all states, destinations, attractions and tour packages for the VoyageX site, plus whether the viewer is the owner (admin).",
    request: z.object({}),
    response: z.object({
      states: z.array(stateOut), destinations: z.array(destOut),
      attractions: z.array(attrOut), packages: z.array(pkgOut), isOwner: z.boolean(),
      imageUrls: z.record(z.string(), z.string()),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const [st, de, at, pk] = await Promise.all([
        db.select().from(schema.states).orderBy(asc(schema.states.sort), asc(schema.states.id)),
        db.select().from(schema.destinations).orderBy(asc(schema.destinations.sort), asc(schema.destinations.id)),
        db.select().from(schema.attractions).orderBy(asc(schema.attractions.sort), asc(schema.attractions.id)),
        db.select().from(schema.packages).orderBy(asc(schema.packages.sort), asc(schema.packages.id)),
      ]);
      // Photos uploaded from the Admin dashboard live in blob storage; their
      // imageKey is "blob:<key>". Resolve those to displayable URLs.
      const blobKeys = [...new Set(
        [...st, ...de, ...at, ...pk].map((r) => r.imageKey).filter((k) => k.startsWith("blob:")),
      )];
      const imageUrls: Record<string, string> = {};
      await Promise.all(blobKeys.map(async (k) => {
        try { imageUrls[k] = await ctx.blobs.getUrl(k.slice("blob:".length)); } catch { /* missing blob: imageless fallback */ }
      }));
      return {
        imageUrls,
        states: st.map((s) => ({ id: s.id, name: s.name, slug: s.slug, tagline: s.tagline, description: s.description, imageKey: s.imageKey })),
        destinations: de.map((d) => ({ ...d, featured: d.featured === 1 })),
        attractions: at,
        packages: pk.map((p) => ({
          id: p.id, name: p.name, slug: p.slug,
          destinations: safeParseList(p.destinationSlugs), routeLabel: p.routeLabel,
          durationDays: p.durationDays, priceFrom: p.priceFrom, summary: p.summary,
          itinerary: p.itinerary, inclusions: p.inclusions, imageKey: p.imageKey, featured: p.featured === 1, recommendedHotel: p.recommendedHotel,
        })),
        isOwner: !!ctx.viewer?.isOwner,
      };
    },
  }),

  seedCatalog: defineAction({
    description: "Seeds the starter VoyageX catalog (5 states, destinations, attractions, packages) once; does nothing if content already exists.",
    request: z.object({ adminToken: adminTokenField }),
    response: z.object({ seeded: z.boolean(), destinations: z.number() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.states).limit(1);
      if (existing.length > 0) {
        const r = await applyExpansion(ctx);
        ctx.invalidateQueries();
        return { seeded: false, destinations: r.destinations };
      }
      const stateIds = new Map<string, number>();
      for (const [i, s] of SEED_STATES.entries()) {
        const [row] = await db.insert(schema.states).values({ ...s, sort: i }).returning();
        if (row) stateIds.set(s.slug, row.id);
      }
      for (const [i, d] of SEED_DESTINATIONS.entries()) {
        const stateId = stateIds.get(d.state);
        if (!stateId) continue;
        const [row] = await db.insert(schema.destinations).values({
          stateId, name: d.name, slug: d.slug, tamilName: d.tamilName, district: d.district,
          category: d.category, tagline: d.tagline, overview: d.overview, imageKey: d.slug,
          bestTime: d.bestTime, idealDays: d.idealDays, howToReach: d.howToReach,
          foodGuide: d.food, stayGuide: d.stay, tips: d.tips,
          featured: d.featured ? 1 : 0, sort: i,
        }).returning();
        if (!row) continue;
        for (const [j, a] of d.attractions.entries()) {
          await db.insert(schema.attractions).values({
            destinationId: row.id, name: a.name, category: a.category, description: a.description,
            distance: a.distance, timings: a.timings, entryFee: a.entryFee,
            imageKey: a.q ? `${d.slug}-${slugify(a.name)}` : "", sort: j,
          });
        }
      }
      for (const [i, p] of SEED_PACKAGES.entries()) {
        await db.insert(schema.packages).values({
          name: p.name, slug: p.slug, destinationSlugs: JSON.stringify(p.destinations),
          routeLabel: p.route, durationDays: p.days, priceFrom: p.price, summary: p.summary,
          itinerary: p.itinerary, inclusions: p.inclusions, imageKey: p.imageKey,
          featured: p.featured ? 1 : 0, sort: i,
        });
      }
      const r = await applyExpansion(ctx);
      ctx.invalidateQueries();
      return { seeded: true, destinations: r.destinations };
    },
  }),

  expandCatalog: defineAction({
    description: "Expands VoyageX to all-India coverage: adds new states/destinations/packages (incl. all six Arupadai Veedu temples) and fills a specific recommended hotel for every destination and package. Idempotent; safe to run again.",
    request: z.object({ adminToken: adminTokenField }),
    response: z.object({ added: z.number(), destinations: z.number() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const r = await applyExpansion(ctx);
      ctx.invalidateQueries();
      return r;
    },
  }),

  submitEnquiry: defineAction({
    description: "Saves a traveller's booking enquiry for a destination or package.",
    request: z.object({
      name: z.string().trim().min(1).max(80),
      phone: z.string().trim().min(7).max(20),
      email: z.string().trim().max(120).default(""),
      destination: z.string().trim().max(80).default(""),
      packageName: z.string().trim().max(120).default(""),
      travelDate: z.string().trim().max(20).default(""),
      travellers: z.number().int().min(1).max(100).default(2),
      message: z.string().trim().max(1000).default(""),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [row] = await db.insert(schema.enquiries).values(args).returning();
      if (!row) throw new Error("Could not save your enquiry. Please try again.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  listEnquiries: defineAction({
    description: "Admin: lists booking enquiries, newest first. Admin password or site owner.",
    request: z.object({ adminToken: adminTokenField }),
    response: z.object({ enquiries: z.array(enquiryOut) }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const rows = await ctx.db<typeof schema>().select().from(schema.enquiries).orderBy(desc(schema.enquiries.id));
      return { enquiries: rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })) };
    },
  }),

  updateEnquiryStatus: defineAction({
    description: "Admin: updates an enquiry's status (new/contacted/confirmed/closed). Admin password or site owner.",
    request: z.object({ id: z.number(), status: z.enum(["new", "contacted", "confirmed", "closed"]), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db<typeof schema>().update(schema.enquiries).set({ status: args.status }).where(eq(schema.enquiries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteEnquiry: defineAction({
    description: "Admin: deletes an enquiry. Admin password or site owner.",
    request: z.object({ id: z.number(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db<typeof schema>().delete(schema.enquiries).where(eq(schema.enquiries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  saveState: defineAction({
    description: "Admin: creates a new state/region so new areas can be added without code changes. Admin password or site owner.",
    request: z.object({
      name: z.string().trim().min(1).max(60), tagline: z.string().trim().max(160).default(""),
      description: z.string().trim().max(600).default(""), imageKey: z.string().trim().max(120).default(""),
      adminToken: adminTokenField,
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      const { adminToken: _t, ...stateArgs } = args;
      const [row] = await db.insert(schema.states).values({ ...stateArgs, slug: slugify(args.name), sort: 99 }).returning();
      if (!row) throw new Error("Could not add state.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  saveDestination: defineAction({
    description: "Admin: creates or updates a destination with its overview, food guide, stay guide and tips. Admin password or site owner.",
    request: z.object({
      id: z.number().nullable().default(null),
      stateId: z.number(), name: z.string().trim().min(1).max(80),
      tamilName: z.string().trim().max(80).default(""), district: z.string().trim().max(80).default(""),
      category: z.string().trim().max(40).default("Temple Town"), tagline: z.string().trim().max(160).default(""),
      overview: z.string().trim().max(2000).default(""), imageKey: z.string().trim().max(120).default(""),
      bestTime: z.string().trim().max(80).default(""), idealDays: z.string().trim().max(40).default(""),
      howToReach: z.string().trim().max(1000).default(""), foodGuide: z.string().trim().max(2000).default(""),
      stayGuide: z.string().trim().max(2000).default(""), tips: z.string().trim().max(1000).default(""),
      featured: z.boolean().default(false), recommendedHotel: z.string().trim().max(300).default(""),
      adminToken: adminTokenField,
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      const { id, featured, adminToken: _t, ...rest } = args;
      const values = { ...rest, featured: featured ? 1 : 0 };
      if (id) {
        await db.update(schema.destinations).set(values).where(eq(schema.destinations.id, id));
        ctx.invalidateQueries();
        return { id };
      }
      const [row] = await db.insert(schema.destinations)
        .values({ ...values, slug: slugify(args.name), sort: 99 }).returning();
      if (!row) throw new Error("Could not add destination.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deleteDestination: defineAction({
    description: "Admin: deletes a destination and its attractions. Admin password or site owner.",
    request: z.object({ id: z.number(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      await db.delete(schema.attractions).where(eq(schema.attractions.destinationId, args.id));
      await db.delete(schema.destinations).where(eq(schema.destinations.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  saveAttraction: defineAction({
    description: "Admin: creates or updates an attraction under a destination. Admin password or site owner.",
    request: z.object({
      id: z.number().nullable().default(null),
      destinationId: z.number(), name: z.string().trim().min(1).max(120),
      category: z.string().trim().max(40).default("Landmark"),
      description: z.string().trim().max(1200).default(""), distance: z.string().trim().max(60).default(""),
      timings: z.string().trim().max(120).default(""), entryFee: z.string().trim().max(120).default(""),
      imageKey: z.string().trim().max(120).default(""),
      adminToken: adminTokenField,
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      const { id, adminToken: _t, ...values } = args;
      if (id) {
        await db.update(schema.attractions).set(values).where(eq(schema.attractions.id, id));
        ctx.invalidateQueries();
        return { id };
      }
      const [row] = await db.insert(schema.attractions).values({ ...values, sort: 99 }).returning();
      if (!row) throw new Error("Could not add attraction.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deleteAttraction: defineAction({
    description: "Admin: deletes an attraction. Admin password or site owner.",
    request: z.object({ id: z.number(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db<typeof schema>().delete(schema.attractions).where(eq(schema.attractions.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  savePackage: defineAction({
    description: "Admin: creates or updates a tour package with itinerary and inclusions. Admin password or site owner.",
    request: z.object({
      id: z.number().nullable().default(null),
      name: z.string().trim().min(1).max(120), destinations: z.array(z.string().max(60)).max(10).default([]),
      routeLabel: z.string().trim().max(160).default(""), durationDays: z.number().int().min(1).max(30).default(2),
      priceFrom: z.number().int().min(0).max(10000000).default(0),
      summary: z.string().trim().max(1200).default(""), itinerary: z.string().trim().max(3000).default(""),
      inclusions: z.string().trim().max(1200).default(""), imageKey: z.string().trim().max(120).default(""),
      featured: z.boolean().default(false), recommendedHotel: z.string().trim().max(300).default(""),
      adminToken: adminTokenField,
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      const { id, destinations, featured, adminToken: _t, ...rest } = args;
      const values = { ...rest, destinationSlugs: JSON.stringify(destinations), featured: featured ? 1 : 0 };
      if (id) {
        await db.update(schema.packages).set(values).where(eq(schema.packages.id, id));
        ctx.invalidateQueries();
        return { id };
      }
      const [row] = await db.insert(schema.packages)
        .values({ ...values, slug: slugify(args.name), sort: 99 }).returning();
      if (!row) throw new Error("Could not add package.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deletePackage: defineAction({
    description: "Admin: deletes a tour package. Admin password or site owner.",
    request: z.object({ id: z.number(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db<typeof schema>().delete(schema.packages).where(eq(schema.packages.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  adminSetupStatus: defineAction({
    description: "Admin: reports whether the admin password has been set up, and whether the viewer is the site owner.",
    request: z.object({}),
    response: z.object({ passwordSet: z.boolean(), isOwner: z.boolean() }),
    async handler(ctx) {
      const auth = await getAdminAuth(ctx);
      return { passwordSet: !!auth, isOwner: !!ctx.viewer?.isOwner };
    },
  }),

  bootstrapAdminPassword: defineAction({
    description: "Admin: one-time setup of the admin dashboard password by the site owner. Does nothing once a password is set.",
    request: z.object({ password: z.string().min(6).max(200) }),
    response: z.object({ created: z.boolean() }),
    async handler(ctx, args) {
      if (!ctx.viewer?.isOwner) throw new Error("Only the site owner can set up the admin password.");
      const existing = await getAdminAuth(ctx);
      if (existing) return { created: false };
      const salt = randomHex(16);
      await ctx.db<typeof schema>().insert(schema.adminAuth).values({
        id: 1, salt, passwordHash: await hashPassword(args.password, salt),
        failedAttempts: 0, lockedUntil: 0, updatedAt: Date.now(),
      });
      return { created: true };
    },
  }),

  resetAdminPasswordByOwner: defineAction({
    description: "Admin: site owner resets a forgotten admin password from inside Muse. All admin sessions are signed out.",
    request: z.object({ newPassword: z.string().min(6).max(200) }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      if (!ctx.viewer?.isOwner) throw new Error("Only the site owner can reset the admin password.");
      const db = ctx.db<typeof schema>();
      const salt = randomHex(16);
      const values = {
        salt, passwordHash: await hashPassword(args.newPassword, salt),
        failedAttempts: 0, lockedUntil: 0, updatedAt: Date.now(),
      };
      const existing = await getAdminAuth(ctx);
      if (existing) await db.update(schema.adminAuth).set(values).where(eq(schema.adminAuth.id, 1));
      else await db.insert(schema.adminAuth).values({ id: 1, ...values });
      const sessions = await db.select().from(schema.adminSessions);
      for (const session of sessions) {
        await db.delete(schema.adminSessions).where(eq(schema.adminSessions.tokenHash, session.tokenHash));
      }
      return { ok: true };
    },
  }),

  adminLogin: defineAction({
    description: "Admin: logs in to the Admin dashboard with the admin password (no email/Gmail needed) and returns a session token.",
    request: z.object({ password: z.string().min(1).max(200) }),
    response: z.object({ token: z.string(), expiresAt: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const auth = await getAdminAuth(ctx);
      if (!auth) throw new Error("Admin password is not set up yet. The site owner can set it from the Admin screen.");
      const now = Date.now();
      if (auth.lockedUntil > now) {
        const mins = Math.max(1, Math.ceil((auth.lockedUntil - now) / 60000));
        throw new Error(`Too many wrong attempts. Please wait ${mins} minute${mins === 1 ? "" : "s"} and try again.`);
      }
      if (!(await verifyPassword(args.password, auth.salt, auth.passwordHash))) {
        const failed = auth.failedAttempts + 1;
        await db.update(schema.adminAuth).set({
          failedAttempts: failed >= MAX_FAILED ? 0 : failed,
          lockedUntil: failed >= MAX_FAILED ? now + LOCK_MS : 0,
          updatedAt: now,
        }).where(eq(schema.adminAuth.id, 1));
        throw new Error(failed >= MAX_FAILED
          ? "Wrong password. Admin login is locked for 5 minutes."
          : "Wrong password. Please check and try again.");
      }
      await db.update(schema.adminAuth).set({ failedAttempts: 0, lockedUntil: 0, updatedAt: now })
        .where(eq(schema.adminAuth.id, 1));
      const token = randomHex(32);
      const expiresAt = now + SESSION_MS;
      await db.insert(schema.adminSessions).values({
        tokenHash: await sha256Hex(token), createdAt: now, expiresAt,
      });
      return { token, expiresAt };
    },
  }),

  checkAdminSession: defineAction({
    description: "Admin: checks whether an admin session token is still valid.",
    request: z.object({ adminToken: adminTokenField }),
    response: z.object({ valid: z.boolean() }),
    async handler(ctx, args) {
      if (!args.adminToken) return { valid: false };
      const tokenHash = await sha256Hex(args.adminToken);
      const rows = await ctx.db<typeof schema>().select().from(schema.adminSessions)
        .where(eq(schema.adminSessions.tokenHash, tokenHash)).limit(1);
      const session = rows[0];
      return { valid: !!session && session.expiresAt > Date.now() };
    },
  }),

  adminLogout: defineAction({
    description: "Admin: logs out and invalidates the admin session token.",
    request: z.object({ adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      if (args.adminToken) {
        await ctx.db<typeof schema>().delete(schema.adminSessions)
          .where(eq(schema.adminSessions.tokenHash, await sha256Hex(args.adminToken)));
      }
      return { ok: true };
    },
  }),

  changeAdminPassword: defineAction({
    description: "Admin: changes the admin dashboard password after verifying the current password. All other admin sessions are signed out.",
    request: z.object({
      adminToken: adminTokenField,
      currentPassword: z.string().min(1).max(200),
      newPassword: z.string().min(6).max(200),
    }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      const auth = await getAdminAuth(ctx);
      if (!auth) throw new Error("Admin password is not set up yet.");
      if (!(await verifyPassword(args.currentPassword, auth.salt, auth.passwordHash))) {
        throw new Error("Current password is wrong. Password was not changed.");
      }
      const salt = randomHex(16);
      await db.update(schema.adminAuth).set({
        salt, passwordHash: await hashPassword(args.newPassword, salt),
        failedAttempts: 0, lockedUntil: 0, updatedAt: Date.now(),
      }).where(eq(schema.adminAuth.id, 1));
      // Sign out every admin session; the admin logs in again with the new password.
      const sessions = await db.select().from(schema.adminSessions);
      for (const session of sessions) {
        await db.delete(schema.adminSessions).where(eq(schema.adminSessions.tokenHash, session.tokenHash));
      }
      return { ok: true };
    },
  }),

  uploadAdminImage: defineAction({
    description: "Admin: uploads a photo (destination, attraction, package, state or hotel) to VoyageX storage and returns its image key for use in admin forms.",
    request: z.object({
      adminToken: adminTokenField,
      dataBase64: z.string().min(100).max(9000000),
      mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
    }),
    response: z.object({ imageKey: z.string(), url: z.string() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const ext = args.mimeType === "image/png" ? "png" : args.mimeType === "image/webp" ? "webp" : "jpg";
      const key = `admin-img/${randomHex(16)}.${ext}`;
      const binary = atob(args.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      return { imageKey: `blob:${key}`, url: await ctx.blobs.getUrl(key) };
    },
  }),

  updateRecommendedHotel: defineAction({
    description: "Admin: adds or updates the specific recommended hotel for a destination or a package.",
    request: z.object({
      adminToken: adminTokenField,
      kind: z.enum(["destination", "package"]),
      id: z.number(),
      hotel: z.string().trim().max(300),
    }),
    response: okRes,
    async handler(ctx, args): Promise<Ok> {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db<typeof schema>();
      if (args.kind === "destination") {
        await db.update(schema.destinations).set({ recommendedHotel: args.hotel })
          .where(eq(schema.destinations.id, args.id));
      } else {
        await db.update(schema.packages).set({ recommendedHotel: args.hotel })
          .where(eq(schema.packages.id, args.id));
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),
} satisfies ActionsModule;

function safeParseList(s: string): string[] {
  try {
    const v: unknown = JSON.parse(s);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}
