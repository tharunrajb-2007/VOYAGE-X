import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
  BedDouble, CalendarDays, Car, CheckCircle2, ChevronRight, Clock, Compass, IndianRupee,
  ArrowLeft, Eye, EyeOff, Home as HomeIcon, ImagePlus, KeyRound, LayoutDashboard, Lock, LogOut, Luggage, Mail, MapPin, Menu, Mountain, Phone, Plus, Search, Send, Sparkles,
  Ticket, Trash2, UtensilsCrossed, X,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";

const FIELDS = actionFields<typeof Actions>();
import { IMAGES, IMAGE_KEYS } from "./images";
import tjEmblem from "./assets/tj-spark-emblem.jpg";
import tjLogoFull from "./assets/tj-spark-logo.jpg";

type Catalog = ApiResponse<typeof api, "getCatalog">;
type Destination = Catalog["destinations"][number];
type Attraction = Catalog["attractions"][number];
type TourPackage = Catalog["packages"][number];
type Enquiry = ApiResponse<typeof api, "listEnquiries">["enquiries"][number];

type View =
  | { name: "home" }
  | { name: "explore"; stateSlug?: string }
  | { name: "destination"; slug: string }
  | { name: "packages" }
  | { name: "package"; slug: string }
  | { name: "enquiry"; destination?: string; packageName?: string }
  | { name: "contact" }
  | { name: "admin" };

// Photos uploaded from the Admin dashboard are stored as blobs; the catalog
// response carries their display URLs keyed by imageKey ("blob:...").
let BLOB_URLS: Record<string, string> = {};
const img = (key: string) => IMAGES[key] ?? BLOB_URLS[key] ?? IMAGES["rameswaram"] ?? "";
const hasImg = (key: string) => !!(IMAGES[key] || BLOB_URLS[key]);

const ADMIN_TOKEN_KEY = "voyagex-admin-token";
const getAdminToken = () => {
  try { return sessionStorage.getItem(ADMIN_TOKEN_KEY) ?? ""; } catch { return ""; }
};
const setAdminToken = (token: string) => {
  try {
    if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    else sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch { /* private mode: login lasts for this screen only */ }
};
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const lines = (s: string) => s.split("|").map((x) => x.trim()).filter(Boolean);
const mapsLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function viewToHash(v: View): string {
  switch (v.name) {
    case "home": return "#/";
    case "explore": return v.stateSlug ? `#/explore/${v.stateSlug}` : "#/explore";
    case "destination": return `#/destination/${v.slug}`;
    case "packages": return "#/packages";
    case "package": return `#/package/${v.slug}`;
    case "enquiry": return "#/enquiry";
    case "contact": return "#/contact";
    case "admin": return "#/admin";
  }
}
function hashToView(hash: string): View {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [head, arg] = parts;
  if (head === "explore") return { name: "explore", stateSlug: arg };
  if (head === "destination" && arg) return { name: "destination", slug: arg };
  if (head === "packages") return { name: "packages" };
  if (head === "package" && arg) return { name: "package", slug: arg };
  if (head === "enquiry") return { name: "enquiry" };
  if (head === "contact") return { name: "contact" };
  if (head === "admin") return { name: "admin" };
  return { name: "home" };
}

export function App() {
  const [view, setView] = useState<View>(() =>
    typeof window !== "undefined" ? hashToView(window.location.hash) : { name: "home" });
  const depthRef = useRef(0);
  const catalog = useQuery({ queryKey: ["catalog"], queryFn: () => api.getCatalog({}) });
  if (catalog.data) BLOB_URLS = catalog.data.imageUrls;

  // In-app history: every screen gets a history entry, so the phone/browser
  // Back button returns to the previous VoyageX screen instead of leaving
  // the website. Scroll position is restored on the way back.
  useEffect(() => {
    try {
      window.history.replaceState({ view: hashToView(window.location.hash), scroll: 0 }, "", window.location.hash || "#/");
    } catch { /* sandboxed frame: internal back button still works */ }
    const onPop = (e: PopStateEvent) => {
      depthRef.current = Math.max(0, depthRef.current - 1);
      const st = e.state as { view?: View; scroll?: number } | null;
      setView(st?.view ?? hashToView(window.location.hash));
      const y = st?.scroll ?? 0;
      requestAnimationFrame(() => window.scrollTo({ top: y }));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = (v: View) => {
    try {
      window.history.replaceState({ view, scroll: window.scrollY }, "", viewToHash(view));
      window.history.pushState({ view: v, scroll: 0 }, "", viewToHash(v));
    } catch { /* ignore */ }
    depthRef.current += 1;
    setView(v);
    window.scrollTo({ top: 0 });
  };
  const goBack = () => {
    if (depthRef.current > 0) window.history.back();
    else go({ name: "home" });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-20 text-[var(--text)] md:pb-0">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <Header view={view} go={go} />
      {view.name !== "home" && (
        <div className="border-b border-[var(--border)] bg-[var(--surface)]/70">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2">
            <button type="button" onClick={goBack} aria-label="Back to previous page"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-white shadow-sm transition hover:opacity-90 active:scale-95">
              <ArrowLeft size={16} /> Back
            </button>
            <button type="button" onClick={() => go({ name: "home" })}
              className="rounded-full px-3 py-1.5 text-sm font-semibold text-[var(--dim)] hover:text-[var(--text)]">
              Home
            </button>
            <span className="truncate text-sm capitalize text-[var(--dim)]">
              / {view.name === "destination" || view.name === "package" ? view.slug.replace(/-/g, " ") : view.name}
            </span>
          </div>
        </div>
      )}
      {catalog.isPending && <p className="px-4 py-16 text-center text-[var(--dim)]">Loading VoyageX…</p>}
      {catalog.error && (
        <div className="px-4 py-16 text-center">
          <p className="text-[var(--terra)]">Could not load destinations.</p>
          <button type="button" className="mt-3 rounded-full bg-[var(--accent)] px-5 py-2 text-white" onClick={() => catalog.refetch()}>
            Try again
          </button>
        </div>
      )}
      {catalog.data && catalog.data.destinations.length === 0 && (
        <SeedPrompt />
      )}
      {catalog.data && catalog.data.destinations.length > 0 && (
        <>
          {view.name === "home" && <Home data={catalog.data} go={go} />}
          {view.name === "explore" && <Explore key={view.stateSlug ?? "all"} data={catalog.data} go={go} initialState={view.stateSlug} />}
          {view.name === "destination" && <DestinationPage key={view.slug} data={catalog.data} go={go} slug={view.slug} />}
          {view.name === "packages" && <PackagesPage data={catalog.data} go={go} />}
          {view.name === "package" && <PackagePage key={view.slug} data={catalog.data} go={go} slug={view.slug} />}
          {view.name === "enquiry" && (
            <main className="mx-auto max-w-3xl px-4 py-8">
              <h1 className="font-display text-3xl font-bold sm:text-4xl">Booking enquiry</h1>
              <p className="mt-2 text-[var(--dim)]">Tell us where you want to go — we will call you back with a plan and exact price.</p>
              <div className="mt-6"><EnquiryForm data={catalog.data} presetDest={view.destination} presetPkg={view.packageName} /></div>
            </main>
          )}
          {view.name === "contact" && <ContactPage data={catalog.data} go={go} />}
          {view.name === "admin" && <AdminPage data={catalog.data} go={go} />}
          <Footer data={catalog.data} go={go} />
          <MobileNav view={view} go={go} />
        </>
      )}
    </div>
  );
}

function MobileNav({ view, go }: { view: View; go: (v: View) => void }) {
  const items = [
    { label: "Home", icon: <HomeIcon size={20} />, v: { name: "home" } as View, active: view.name === "home" },
    { label: "Places", icon: <MapPin size={20} />, v: { name: "explore" } as View, active: view.name === "explore" || view.name === "destination" },
    { label: "Packages", icon: <Luggage size={20} />, v: { name: "packages" } as View, active: view.name === "packages" || view.name === "package" },
    { label: "Enquire", icon: <Send size={20} />, v: { name: "enquiry" } as View, active: view.name === "enquiry" },
  ];
  return (
    <nav aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur pb-safe md:hidden">
      <div className="grid grid-cols-4">
        {items.map((i) => (
          <button key={i.label} type="button" onClick={() => go(i.v)} aria-current={i.active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold transition active:scale-95 ${i.active ? "text-[var(--accent)]" : "text-[var(--dim)]"}`}>
            {i.icon}{i.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function SeedPrompt() {
  const qc = useQueryClient();
  const seed = useMutation({
    mutationFn: () => api.seedCatalog({ adminToken: getAdminToken() }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["catalog"] }),
    onError: () => {},
  });
  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <Compass className="mx-auto text-[var(--accent)]" size={44} />
      <h1 className="font-display mt-4 text-3xl font-bold">VoyageX is getting ready</h1>
      <p className="mt-2 text-[var(--dim)]">Load the all-India catalog — destinations across India, attractions and tour packages.</p>
      <button type="button" disabled={seed.isPending} onClick={() => seed.mutate()}
        className="mt-6 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white disabled:opacity-60">
        {seed.isPending ? "Loading destinations…" : "Load destinations"}
      </button>
      {seed.isError && <p className="mt-3 text-sm text-[var(--terra)]">Something went wrong. Please try again.</p>}
    </main>
  );
}

function LogoMark({ small }: { small?: boolean }) {
  return (
    <img src={tjEmblem} alt="TJ SPARK logo"
      className={`shrink-0 rounded-xl bg-white object-cover shadow-md ring-1 ring-black/10 ${small ? "h-10 w-12" : "h-11 w-[52px] sm:h-12 sm:w-14"}`} />
  );
}

function Header({ view, go }: { view: View; go: (v: View) => void }) {
  const [open, setOpen] = useState(false);
  const items: { label: string; v: View; active: boolean }[] = [
    { label: "Home", v: { name: "home" }, active: view.name === "home" },
    { label: "Destinations", v: { name: "explore" }, active: view.name === "explore" || view.name === "destination" },
    { label: "Tour Packages", v: { name: "packages" }, active: view.name === "packages" || view.name === "package" },
    { label: "Contact", v: { name: "contact" }, active: view.name === "contact" },
    { label: "Admin", v: { name: "admin" }, active: view.name === "admin" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur pt-safe">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <button type="button" aria-label="VoyageX home" onClick={() => go({ name: "home" })} className="flex items-center gap-2">
          <LogoMark />
          <span className="text-left leading-none">
            <span className="font-display block text-2xl font-bold tracking-tight">Voyage<span className="text-[var(--accent2)]">X</span></span>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--dim)]">by TJ SPARK • Travel India</span>
          </span>
        </button>
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Main">
          {items.map((i) => (
            <button key={i.label} type="button" onClick={() => go(i.v)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${i.active ? "bg-[var(--accent)] text-white" : "text-[var(--dim)] hover:text-[var(--text)]"}`}>
              {i.label}
            </button>
          ))}
          <button type="button" onClick={() => go({ name: "enquiry" })}
            className="ml-2 rounded-full bg-[var(--accent2)] px-5 py-2 text-sm font-bold text-[#231600]">
            Enquire Now
          </button>
        </nav>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          className="ml-auto rounded-full border border-[var(--border)] p-2 md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-[var(--border)] px-4 py-3 md:hidden" aria-label="Mobile">
          {items.map((i) => (
            <button key={i.label} type="button" onClick={() => { setOpen(false); go(i.v); }}
              className={`block w-full rounded-xl px-4 py-3 text-left font-semibold ${i.active ? "bg-[var(--accent)] text-white" : ""}`}>
              {i.label}
            </button>
          ))}
          <button type="button" onClick={() => { setOpen(false); go({ name: "enquiry" }); }}
            className="mt-2 w-full rounded-xl bg-[var(--accent2)] px-4 py-3 font-bold text-[#231600]">
            Enquire Now
          </button>
        </nav>
      )}
    </header>
  );
}

function SearchBox({ data, go, big }: { data: Catalog; go: (v: View) => void; big?: boolean }) {
  const [q, setQ] = useState("");
  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return data.destinations.filter((d) =>
      d.name.toLowerCase().includes(s) || d.tamilName.includes(q.trim()) ||
      d.district.toLowerCase().includes(s) || d.category.toLowerCase().includes(s)).slice(0, 6);
  }, [q, data]);
  const stateName = (id: number) => data.states.find((s) => s.id === id)?.name ?? "";
  return (
    <div className="relative">
      <div className={`flex items-center gap-2 rounded-full bg-white p-1.5 shadow-xl ${big ? "" : "border border-[var(--border)]"}`}>
        <Search className="ml-3 shrink-0 text-[var(--accent)]" size={20} />
        <input aria-label="Search destinations" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search Rameswaram, Palani, Agra, Jaipur, Goa…"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-[#1d2422] outline-none placeholder:text-[#7a8580]" />
        <button type="button" aria-label="Search"
          onClick={() => { const first = matches[0]; if (first) go({ name: "destination", slug: first.slug }); else go({ name: "explore" }); }}
          className="shrink-0 rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold text-white">
          Search
        </button>
      </div>
      {matches.length > 0 && (
        <ul className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl bg-white text-left shadow-2xl">
          {matches.map((d) => (
            <li key={d.id}>
              <button type="button" onClick={() => go({ name: "destination", slug: d.slug })}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-[#1d2422] hover:bg-[#f3ead9]">
                <img src={img(d.imageKey)} alt="" className="h-11 w-14 shrink-0 rounded-lg object-cover" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{d.name} <span className="font-normal text-[#5d6a66]">{d.tamilName}</span></span>
                  <span className="block truncate text-xs text-[#5d6a66]">{d.district} district • {stateName(d.stateId)} • {d.category}</span>
                </span>
                <ChevronRight className="ml-auto shrink-0 text-[#5d6a66]" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--terra)]">{kicker}</p>
      <h2 className="font-display mt-1 text-3xl font-bold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-2 max-w-2xl text-[var(--dim)]">{sub}</p>}
    </div>
  );
}

function DestinationCard({ d, stateName, go }: { d: Destination; stateName: string; go: (v: View) => void }) {
  return (
    <button type="button" onClick={() => go({ name: "destination", slug: d.slug })}
      className="card-hover group overflow-hidden rounded-3xl bg-[var(--surface)] text-left shadow-sm ring-1 ring-[var(--border)]">
      <span className="relative block">
        <img src={img(d.imageKey)} alt={`${d.name}, ${stateName}`} loading="lazy" className="h-52 w-full object-cover sm:h-56" />
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">{d.category}</span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#0b4f4a]">
          {d.bestTime}
        </span>
      </span>
      <span className="block p-4">
        <span className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold">{d.name}</span>
          <span className="text-sm text-[var(--dim)]">{d.tamilName}</span>
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-xs font-medium text-[var(--dim)]">
          <MapPin size={13} /> {d.district} district, {stateName}
        </span>
        <span className="mt-2 line-clamp-2 block text-sm text-[var(--dim)]">{d.tagline}</span>
        {d.recommendedHotel && (
          <span className="mt-2 flex items-start gap-1.5 text-[13px] font-semibold text-[var(--accent)]">
            <BedDouble size={15} className="mt-0.5 shrink-0" />
            <span className="line-clamp-1">Stay: {d.recommendedHotel.split(" — ")[0]}</span>
          </span>
        )}
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[var(--accent)]">
          Explore guide <ChevronRight size={16} />
        </span>
      </span>
    </button>
  );
}

function PackageCard({ p, go }: { p: TourPackage; go: (v: View) => void }) {
  return (
    <button type="button" onClick={() => go({ name: "package", slug: p.slug })}
      className="card-hover overflow-hidden rounded-3xl bg-[var(--surface)] text-left shadow-sm ring-1 ring-[var(--border)]">
      <span className="relative block">
        <img src={img(p.imageKey)} alt={p.name} loading="lazy" className="h-48 w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-[var(--accent2)] px-3 py-1 text-xs font-bold text-[#231600]">
          {p.durationDays} Days
        </span>
      </span>
      <span className="block p-4">
        <span className="font-display block text-xl font-bold leading-snug">{p.name}</span>
        <span className="mt-1 block text-xs font-medium text-[var(--dim)]">{p.routeLabel}</span>
        <span className="mt-2 line-clamp-2 block text-sm text-[var(--dim)]">{p.summary}</span>
        {p.recommendedHotel && (
          <span className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)]">
            <BedDouble size={15} className="shrink-0" /> Stay: {p.recommendedHotel}
          </span>
        )}
        <span className="mt-3 flex items-end justify-between">
          <span>
            <span className="block text-[11px] uppercase tracking-wide text-[var(--dim)]">Starting from</span>
            <span className="text-xl font-extrabold text-[var(--accent)]">{inr(p.priceFrom)}</span>
            <span className="text-xs text-[var(--dim)]"> /person</span>
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--terra)]">View plan <ChevronRight size={16} /></span>
        </span>
      </span>
    </button>
  );
}

function Home({ data, go }: { data: Catalog; go: (v: View) => void }) {
  const stateName = (id: number) => data.states.find((s) => s.id === id)?.name ?? "";
  const POPULAR_SLUGS = ["agra", "varanasi", "jaipur", "goa", "alleppey", "srinagar"];
  const featured = POPULAR_SLUGS
    .map((slug) => data.destinations.find((d) => d.slug === slug))
    .filter((d): d is Destination => !!d);
  const popular = featured.length >= 3 ? featured : data.destinations.filter((d) => d.featured).slice(0, 6);
  const ARUPADAI = [
    ["thiruparankundram", "1 · Thiruparankundram"], ["thiruchendur", "2 · Thiruchendur"],
    ["palani", "3 · Palani"], ["swamimalai", "4 · Swamimalai"],
    ["thiruthani", "5 · Thiruthani"], ["pazhamudhircholai", "6 · Pazhamudhircholai"],
  ] as const;
  const arupadai = ARUPADAI.flatMap(([slug, label]) => {
    const d = data.destinations.find((x) => x.slug === slug);
    return d ? [{ label: label as string, d }] : [];
  });
  const arupadaiPkg = data.packages.find((p) => p.slug === "murugan-circuit");
  const pkgs = data.packages.filter((p) => p.featured).slice(0, 3);
  return (
    <main>
      <section className="relative">
        <img src={img("rameswaram")} alt="Ramanathaswamy Temple gopuram, Rameswaram" className="h-[520px] w-full object-cover sm:h-[560px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent2)]">All over India • {data.states.length} states • {data.destinations.length} destinations</p>
            <h1 className="font-display mt-2 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Pick a place. We show you everything around it.
            </h1>
            <p className="mt-3 max-w-2xl text-white/90 sm:text-lg">
              Famous temples, where to eat, the specific hotel to stay in, what to see nearby — complete guides and tour packages across India, deepest in Tamil Nadu, Kerala, Karnataka and Andhra Pradesh.
            </p>
            <div className="mt-6 max-w-2xl"><SearchBox data={data} go={go} big /></div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {["Rameswaram", "Palani", "Agra", "Jaipur", "Goa", "Varanasi"].map((n) => {
                const d = data.destinations.find((x) => x.name === n);
                return d ? (
                  <button key={n} type="button" onClick={() => go({ name: "destination", slug: d.slug })}
                    className="rounded-full bg-white/15 px-4 py-1.5 font-medium backdrop-blur hover:bg-white/30">
                    {n}
                  </button>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle kicker="Start with a state" title="Explore by state" sub="Many places in Tamil Nadu, Kerala, Karnataka and Andhra Pradesh — plus the best of every other corner of India." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {[...data.states]
            .sort((a, b) => data.destinations.filter((d) => d.stateId === b.id).length - data.destinations.filter((d) => d.stateId === a.id).length)
            .map((s) => {
            const count = data.destinations.filter((d) => d.stateId === s.id).length;
            return (
              <button key={s.id} type="button" onClick={() => go({ name: "explore", stateSlug: s.slug })}
                className="card-hover relative overflow-hidden rounded-3xl text-left">
                <img src={img(s.imageKey)} alt={s.name} loading="lazy" className="h-44 w-full object-cover sm:h-56" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                  <span className="font-display block text-lg font-bold leading-tight sm:text-xl">{s.name}</span>
                  <span className="text-xs text-white/85">{count} destinations</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--surface2)]/60 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionTitle kicker="Most visited in India" title="India's most popular places" />
            <button type="button" onClick={() => go({ name: "explore" })} className="mb-6 font-bold text-[var(--accent)]">
              View all {data.destinations.length} →
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((d) => <DestinationCard key={d.id} d={d} stateName={stateName(d.stateId)} go={go} />)}
          </div>
        </div>
      </section>

      {arupadai.length === 6 && (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionTitle kicker="அறுபடை வீடு · Arupadai Veedu" title="Six abodes of Lord Murugan"
              sub="All six sacred Murugan temples in one circuit — Thiruparankundram, Thiruchendur, Palani, Swamimalai, Thiruthani and Pazhamudhircholai." />
            {arupadaiPkg && (
              <button type="button" onClick={() => go({ name: "package", slug: arupadaiPkg.slug })}
                className="mb-6 rounded-full bg-[var(--accent2)] px-6 py-3 font-bold text-[#231600]">
                View Arupadai package · {arupadaiPkg.durationDays} days · {inr(arupadaiPkg.priceFrom)}
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
            {arupadai.map(({ label, d }) => (
              <button key={d.id} type="button" onClick={() => go({ name: "destination", slug: d.slug })}
                className="card-hover relative overflow-hidden rounded-3xl text-left">
                <img src={img(d.imageKey)} alt={`${d.name} Murugan temple`} loading="lazy" className="h-44 w-full object-cover sm:h-52" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-white">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--accent2)]">{label}</span>
                  <span className="font-display block text-base font-bold leading-tight">{d.name}</span>
                  <span className="text-xs text-white/85">{d.tamilName} · {d.district}</span>
                </span>
              </button>
            ))}
          </div>
          {arupadaiPkg?.recommendedHotel && (
            <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
              <BedDouble size={17} /> Recommended stay for this circuit: {arupadaiPkg.recommendedHotel}
            </p>
          )}
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionTitle kicker="Ready-made journeys" title="Popular tour packages" sub="Indicative starting prices per person — send an enquiry for your exact dates and group size." />
          <button type="button" onClick={() => go({ name: "packages" })} className="mb-6 font-bold text-[var(--accent)]">All packages →</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pkgs.map((p) => <PackageCard key={p.id} p={p} go={go} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="grid gap-4 rounded-3xl bg-[var(--accent)] p-6 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Planning a temple trip or family holiday?</h2>
            <p className="mt-2 text-white/85">Tell us the place and dates. We arrange stays, cabs, darshan guidance and a day-wise plan — one enquiry, everything handled.</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={18} /> {data.destinations.length} destination guides</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={18} /> {data.attractions.length} attractions with details</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={18} /> {data.packages.length} tour packages</span>
            </div>
          </div>
          <button type="button" onClick={() => go({ name: "enquiry" })}
            className="rounded-full bg-[var(--accent2)] px-8 py-4 text-lg font-bold text-[#231600] lg:justify-self-end">
            Send booking enquiry
          </button>
        </div>
      </section>
    </main>
  );
}

function Explore({ data, go, initialState }: { data: Catalog; go: (v: View) => void; initialState?: string }) {
  const [q, setQ] = useState("");
  const [stateSlug, setStateSlug] = useState(initialState ?? "all");
  const [category, setCategory] = useState("all");
  const categories = useMemo(() => [...new Set(data.destinations.map((d) => d.category))].sort(), [data]);
  const stateName = (id: number) => data.states.find((s) => s.id === id)?.name ?? "";
  const filtered = data.destinations.filter((d) => {
    const st = data.states.find((s) => s.id === d.stateId);
    if (stateSlug !== "all" && st?.slug !== stateSlug) return false;
    if (category !== "all" && d.category !== category) return false;
    const s = q.trim().toLowerCase();
    if (s && !(d.name.toLowerCase().includes(s) || d.tamilName.includes(q.trim()) ||
      d.district.toLowerCase().includes(s) || d.tagline.toLowerCase().includes(s))) return false;
    return true;
  });
  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold ring-1 ${active ? "bg-[var(--accent)] text-white ring-[var(--accent)]" : "bg-[var(--surface)] ring-[var(--border)]"}`;
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <SectionTitle kicker="Destination guides" title="Where do you want to go?"
        sub="Every guide covers famous places, food, stays, surroundings and packages." />
      <div className="max-w-2xl"><SearchBox data={data} go={go} /></div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by state">
        <button type="button" className={chip(stateSlug === "all")} onClick={() => setStateSlug("all")}>All states</button>
        {data.states.map((s) => (
          <button key={s.id} type="button" className={chip(stateSlug === s.slug)} onClick={() => setStateSlug(s.slug)}>{s.name}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
        <button type="button" className={chip(category === "all")} onClick={() => setCategory("all")}>All types</button>
        {categories.map((c) => (
          <button key={c} type="button" className={chip(category === c)} onClick={() => setCategory(c)}>{c}</button>
        ))}
        <label className="sr-only" htmlFor="explore-filter-text">Filter text</label>
        <input id="explore-filter-text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name or district…"
          className="min-w-44 flex-1 rounded-full bg-[var(--surface)] px-4 py-2 text-sm ring-1 ring-[var(--border)] outline-none sm:max-w-64" />
      </div>
      <p className="mt-5 text-sm text-[var(--dim)]">{filtered.length} destination{filtered.length === 1 ? "" : "s"} found</p>
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface)] p-10 text-center ring-1 ring-[var(--border)]">
          <Mountain className="mx-auto text-[var(--dim)]" size={36} />
          <p className="mt-3 font-semibold">No destinations match that filter.</p>
          <button type="button" className="mt-3 font-bold text-[var(--accent)]"
            onClick={() => { setQ(""); setStateSlug("all"); setCategory("all"); }}>Clear filters</button>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((d) => <DestinationCard key={d.id} d={d} stateName={stateName(d.stateId)} go={go} />)}
        </div>
      )}
    </main>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)]">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--terra)]">{icon}{label}</div>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function GuideLines({ text }: { text: string }) {
  return (
    <ul className="space-y-3">
      {lines(text).map((l, i) => {
        const idx = l.indexOf(":");
        return (
          <li key={i} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={18} />
            <span className="text-[15px] leading-relaxed">
              {idx > 0 ? <><strong>{l.slice(0, idx)}:</strong>{l.slice(idx + 1)}</> : l}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function AttractionCard({ a, destName }: { a: Attraction; destName: string }) {
  const showImg = hasImg(a.imageKey);
  return (
    <article className="card-hover overflow-hidden rounded-3xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]">
      {showImg ? (
        <img src={img(a.imageKey)} alt={a.name} loading="lazy" className="h-48 w-full object-cover" />
      ) : (
        <div className="flex h-24 items-center justify-center bg-[var(--surface2)] text-[var(--accent)]">
          <Sparkles size={30} />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug">{a.name}</h3>
          <span className="shrink-0 rounded-full bg-[var(--surface2)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]">{a.category}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{a.description}</p>
        <dl className="mt-3 space-y-1.5 text-[13px]">
          {a.distance && <div className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-[var(--terra)]" /><span><strong>Distance:</strong> {a.distance}</span></div>}
          {a.timings && <div className="flex gap-2"><Clock size={15} className="mt-0.5 shrink-0 text-[var(--terra)]" /><span><strong>Timings:</strong> {a.timings}</span></div>}
          {a.entryFee && <div className="flex gap-2"><Ticket size={15} className="mt-0.5 shrink-0 text-[var(--terra)]" /><span><strong>Entry:</strong> {a.entryFee}</span></div>}
        </dl>
        <a href={mapsLink(`${a.name}, ${destName}`)} target="_blank" rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 py-1 text-sm font-bold text-[var(--accent)]">
          Open in maps <ChevronRight size={15} />
        </a>
      </div>
    </article>
  );
}

function DestinationPage({ data, go, slug }: { data: Catalog; go: (v: View) => void; slug: string }) {
  const d = data.destinations.find((x) => x.slug === slug);
  if (!d) return <main className="px-4 py-16 text-center">Destination not found.</main>;
  const state = data.states.find((s) => s.id === d.stateId);
  const attrs = data.attractions.filter((a) => a.destinationId === d.id);
  const gallery = [d.imageKey, ...attrs.map((a) => a.imageKey).filter((k) => hasImg(k))].slice(0, 5);
  const pkgs = data.packages.filter((p) => p.destinations.includes(d.slug));
  const nearbySame = data.destinations
    .filter((x) => x.stateId === d.stateId && x.id !== d.id)
    .sort((a, b) => Number(b.featured) - Number(a.featured));
  const nearbyFill = data.destinations
    .filter((x) => x.stateId !== d.stateId && x.featured)
    .sort((a, b) => a.name.localeCompare(b.name));
  const nearby = nearbySame.slice(0, 7);
  const popularFill = nearby.length < 7 ? nearbyFill.slice(0, 7 - nearby.length) : [];
  return (
    <main>
      <section className="relative">
        <img src={img(d.imageKey)} alt={`${d.name}, ${state?.name ?? ""}`} className="h-[420px] w-full object-cover sm:h-[500px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 pb-8 text-white">
            <p className="text-sm font-medium text-white/85">
              <button type="button" className="underline-offset-2 hover:underline" onClick={() => go({ name: "explore" })}>Destinations</button>
              {" / "}
              <button type="button" className="underline-offset-2 hover:underline"
                onClick={() => go({ name: "explore", stateSlug: state?.slug })}>{state?.name}</button>
              {" / "}{d.name}
            </p>
            <h1 className="font-display mt-2 text-4xl font-bold sm:text-6xl">{d.name} <span className="text-2xl font-medium text-white/85 sm:text-3xl">{d.tamilName}</span></h1>
            <p className="mt-2 max-w-2xl text-lg text-white/90">{d.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => go({ name: "enquiry", destination: d.name })}
                className="rounded-full bg-[var(--accent2)] px-6 py-3 font-bold text-[#231600]">Plan my {d.name} trip</button>
              <a href={mapsLink(`${d.name}, ${state?.name ?? ""}`)} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3 font-semibold backdrop-blur hover:bg-white/30">
                <MapPin size={18} /> Open in maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-bold">About {d.name}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-[var(--dim)]">{d.overview}</p>

            <h2 className="font-display mt-12 text-3xl font-bold">Famous places in & around {d.name}</h2>
            <p className="mt-2 text-[var(--dim)]">Temples, landmarks and must-see spots — with distance, timings and entry details.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {attrs.map((a) => <AttractionCard key={a.id} a={a} destName={d.name} />)}
            </div>

            {d.recommendedHotel && (
              <section className="mt-12 rounded-3xl bg-[#0b2e2b] p-6 text-white">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent2)]">
                  <BedDouble size={16} /> VoyageX recommended hotel in {d.name}
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{d.recommendedHotel.split(" — ")[0]}</h2>
                {d.recommendedHotel.includes(" — ") && (
                  <p className="mt-1 text-white/85">{d.recommendedHotel.split(" — ").slice(1).join(" — ")}</p>
                )}
                <p className="mt-3 text-sm text-white/70">Stay here for a better trip — mention it in your enquiry and we will book this hotel for you (subject to availability).</p>
              </section>
            )}

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <section className="rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
                <h2 className="font-display flex items-center gap-2 text-2xl font-bold">
                  <UtensilsCrossed className="text-[var(--terra)]" /> Hotels & food
                </h2>
                <p className="mb-4 mt-1 text-sm text-[var(--dim)]">What to eat in {d.name}, signature items and where locals go.</p>
                <GuideLines text={d.foodGuide} />
              </section>
              <section className="rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
                <h2 className="font-display flex items-center gap-2 text-2xl font-bold">
                  <BedDouble className="text-[var(--terra)]" /> Rooms & stays
                </h2>
                <p className="mb-4 mt-1 text-sm text-[var(--dim)]">Famous stay options in {d.name} and how they are.</p>
                <GuideLines text={d.stayGuide} />
              </section>
            </div>

            <h2 className="font-display mt-12 text-3xl font-bold">Photo gallery</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((k, i) => (
                <img key={k + i} src={img(k)} alt={`${d.name} photo ${i + 1}`} loading="lazy"
                  className={`w-full rounded-2xl object-cover ${i === 0 ? "col-span-2 h-64 sm:col-span-2" : "h-40 sm:h-44"}`} />
              ))}
            </div>

            {nearby.length > 0 && (
              <>
                <h2 className="font-display mt-12 text-3xl font-bold">Surroundings — nearby places</h2>
                <p className="mt-2 text-[var(--dim)]">Best places around {d.name} in {state?.name}, with their districts.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {nearby.map((n) => (
                    <button key={n.id} type="button" onClick={() => go({ name: "destination", slug: n.slug })}
                      className="card-hover flex items-center gap-4 rounded-3xl bg-[var(--surface)] p-3 text-left ring-1 ring-[var(--border)]">
                      <img src={img(n.imageKey)} alt={n.name} loading="lazy" className="h-20 w-24 shrink-0 rounded-2xl object-cover" />
                      <span className="min-w-0">
                        <span className="font-display block truncate text-lg font-bold">{n.name} <span className="text-sm font-medium text-[var(--dim)]">{n.tamilName}</span></span>
                        <span className="block text-xs font-medium text-[var(--dim)]">{n.district} district, {data.states.find((x) => x.id === n.stateId)?.name} • {n.category} • Best: {n.bestTime}</span>
                        <span className="mt-1 line-clamp-1 block text-sm text-[var(--dim)]">{n.tagline}</span>
                      </span>
                      <ChevronRight className="ml-auto shrink-0 text-[var(--dim)]" />
                    </button>
                  ))}
                </div>
                {popularFill.length > 0 && (
                  <>
                    <h3 className="font-display mt-10 text-2xl font-bold">More popular places in India</h3>
                    <p className="mt-1 text-sm text-[var(--dim)]">Traveller favourites in other states, if you are planning a longer trip.</p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {popularFill.map((n) => (
                        <button key={n.id} type="button" onClick={() => go({ name: "destination", slug: n.slug })}
                          className="card-hover flex items-center gap-4 rounded-3xl bg-[var(--surface)] p-3 text-left ring-1 ring-[var(--border)]">
                          <img src={img(n.imageKey)} alt={n.name} loading="lazy" className="h-20 w-24 shrink-0 rounded-2xl object-cover" />
                          <span className="min-w-0">
                            <span className="font-display block truncate text-lg font-bold">{n.name} <span className="text-sm font-medium text-[var(--dim)]">{n.tamilName}</span></span>
                            <span className="block text-xs font-medium text-[var(--dim)]">{n.district} district, {data.states.find((x) => x.id === n.stateId)?.name} • {n.category}</span>
                            <span className="mt-1 line-clamp-1 block text-sm text-[var(--dim)]">{n.tagline}</span>
                          </span>
                          <ChevronRight className="ml-auto shrink-0 text-[var(--dim)]" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          <aside className="min-w-0">
            <div className="grid grid-cols-2 gap-3 lg:sticky lg:top-24">
              <Fact icon={<CalendarDays size={15} />} label="Best time" value={d.bestTime} />
              <Fact icon={<Clock size={15} />} label="Ideal stay" value={d.idealDays} />
              <Fact icon={<MapPin size={15} />} label="District" value={`${d.district}, ${state?.name ?? ""}`} />
              <Fact icon={<Sparkles size={15} />} label="Type" value={d.category} />
              <div className="col-span-2 rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--terra)]"><Car size={15} /> How to reach</div>
                <p className="mt-1 text-sm leading-relaxed">{d.howToReach}</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-[var(--surface2)] p-4 ring-1 ring-[var(--border)]">
                <div className="text-xs font-bold uppercase tracking-wide text-[var(--terra)]">Travel tips</div>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed">
                  {lines(d.tips).map((t, i) => <li key={i} className="flex gap-2"><span aria-hidden>•</span>{t}</li>)}
                </ul>
              </div>
              <div className="col-span-2 rounded-3xl bg-[var(--accent)] p-5 text-white">
                <h3 className="font-display text-xl font-bold">Book a {d.name} trip</h3>
                <p className="mt-1 text-sm text-white/85">Stays, cab, darshan guidance and a day-wise plan.</p>
                <div className="mt-4"><EnquiryForm data={data} presetDest={d.name} compact /></div>
              </div>
            </div>
          </aside>
        </div>

        {pkgs.length > 0 && (
          <section className="mt-14">
            <SectionTitle kicker="Tour packages" title={`${d.name} packages`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((p) => <PackageCard key={p.id} p={p} go={go} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function PackagesPage({ data, go }: { data: Catalog; go: (v: View) => void }) {
  const [days, setDays] = useState("all");
  const filtered = data.packages.filter((p) =>
    days === "all" ? true : days === "short" ? p.durationDays <= 3 : p.durationDays >= 4);
  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold ring-1 ${active ? "bg-[var(--accent)] text-white ring-[var(--accent)]" : "bg-[var(--surface)] ring-[var(--border)]"}`;
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <SectionTitle kicker="Tour packages" title="Journeys, planned end to end"
        sub="Prices are indicative starting points per person. Send an enquiry and we confirm the exact price for your dates and group." />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter packages by duration">
        <button type="button" className={chip(days === "all")} onClick={() => setDays("all")}>All packages</button>
        <button type="button" className={chip(days === "short")} onClick={() => setDays("short")}>2–3 days</button>
        <button type="button" className={chip(days === "long")} onClick={() => setDays("long")}>4+ days</button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => <PackageCard key={p.id} p={p} go={go} />)}
      </div>
      <div className="mt-10 rounded-3xl bg-[var(--surface2)] p-6 text-center ring-1 ring-[var(--border)] sm:p-8">
        <h2 className="font-display text-2xl font-bold">Want a custom package?</h2>
        <p className="mx-auto mt-2 max-w-xl text-[var(--dim)]">Family trip, temple circuit, honeymoon or group tour — tell us the places and we build the plan around you.</p>
        <button type="button" onClick={() => go({ name: "enquiry" })}
          className="mt-4 rounded-full bg-[var(--accent)] px-7 py-3 font-bold text-white">Request custom package</button>
      </div>
    </main>
  );
}

function PackagePage({ data, go, slug }: { data: Catalog; go: (v: View) => void; slug: string }) {
  const p = data.packages.find((x) => x.slug === slug);
  if (!p) return <main className="px-4 py-16 text-center">Package not found.</main>;
  const dests = p.destinations
    .map((s) => data.destinations.find((d) => d.slug === s))
    .filter((d): d is Destination => !!d);
  return (
    <main>
      <section className="relative">
        <img src={img(p.imageKey)} alt={p.name} className="h-[380px] w-full object-cover sm:h-[440px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-4 pb-8 text-white">
            <p className="text-sm font-medium text-white/85">{p.routeLabel}</p>
            <h1 className="font-display mt-1 max-w-3xl text-4xl font-bold sm:text-5xl">{p.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--accent2)] px-4 py-1.5 font-bold text-[#231600]">{p.durationDays} Days</span>
              <span className="rounded-full bg-white/15 px-4 py-1.5 font-semibold backdrop-blur">From {inr(p.priceFrom)} /person</span>
              <button type="button" onClick={() => go({ name: "enquiry", packageName: p.name })}
                className="rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-white">Enquire for this package</button>
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1.7fr_1fr]">
        <div className="min-w-0">
          <p className="text-[17px] leading-relaxed text-[var(--dim)]">{p.summary}</p>
          <h2 className="font-display mt-10 text-3xl font-bold">Day-wise itinerary</h2>
          <ol className="mt-5 space-y-4">
            {lines(p.itinerary).map((l, i) => {
              const idx = l.indexOf(":");
              return (
                <li key={i} className="flex gap-4 rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-display text-lg font-bold text-white">{i + 1}</span>
                  <span className="leading-relaxed">
                    {idx > 0 ? <><strong>{l.slice(0, idx)}:</strong>{l.slice(idx + 1)}</> : l}
                  </span>
                </li>
              );
            })}
          </ol>
          <h2 className="font-display mt-10 text-3xl font-bold">What's included</h2>
          <div className="mt-4 rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
            <GuideLines text={p.inclusions} />
            <p className="mt-4 text-sm text-[var(--dim)]">Final inclusions and price are confirmed on your enquiry, based on dates, hotel category and group size.</p>
          </div>
          {p.recommendedHotel && (
            <section className="mt-10 rounded-3xl bg-[#0b2e2b] p-6 text-white">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent2)]">
                <BedDouble size={16} /> Recommended hotel for this package
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{p.recommendedHotel.split(" — ")[0]}</h2>
              {p.recommendedHotel.includes(" — ") && (
                <p className="mt-1 text-white/85">{p.recommendedHotel.split(" — ").slice(1).join(" — ")}</p>
              )}
              <p className="mt-3 text-sm text-white/70">This is the specific hotel we recommend for this package — send an enquiry and we will confirm rooms for your dates.</p>
            </section>
          )}
          {dests.length > 0 && (
            <>
              <h2 className="font-display mt-10 text-3xl font-bold">Places in this package</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {dests.map((d) => (
                  <DestinationCard key={d.id} d={d}
                    stateName={data.states.find((s) => s.id === d.stateId)?.name ?? ""} go={go} />
                ))}
              </div>
            </>
          )}
        </div>
        <aside>
          <div className="rounded-3xl bg-[var(--accent)] p-5 text-white lg:sticky lg:top-24">
            <h3 className="font-display text-xl font-bold">Enquire — {p.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-white/85"><IndianRupee size={15} /> From {inr(p.priceFrom)} per person • {p.durationDays} days</p>
            <div className="mt-4"><EnquiryForm data={data} presetPkg={p.name} compact /></div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function EnquiryForm({ data, presetDest, presetPkg, compact }: {
  data: Catalog; presetDest?: string; presetPkg?: string; compact?: boolean;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState(presetDest ?? "");
  const [packageName, setPackageName] = useState(presetPkg ?? "");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState(2);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const submit = useMutation({
    mutationFn: () => api.submitEnquiry({ name, phone, email, destination, packageName, travelDate, travellers, message }),
    onSuccess: () => setDone(true),
    onError: (e) => setError(e instanceof Error ? e.message : "Could not send. Please try again."),
  });
  if (done) {
    return (
      <div className={`rounded-3xl p-6 text-center ${compact ? "bg-white/10 text-white" : "bg-[var(--surface)] ring-1 ring-[var(--border)]"}`} role="status">
        <CheckCircle2 className="mx-auto" size={40} />
        <h3 className="font-display mt-2 text-2xl font-bold">Enquiry received!</h3>
        <p className={`mt-1 text-sm ${compact ? "text-white/85" : "text-[var(--dim)]"}`}>
          Thank you, {name}. We will call {phone} shortly with your plan and exact price.
        </p>
      </div>
    );
  }
  const inputCls = compact
    ? "w-full rounded-xl bg-white px-3.5 py-2.5 text-[15px] text-[#1d2422] outline-none placeholder:text-[#7a8580]"
    : "w-full rounded-xl bg-[var(--surface)] px-3.5 py-2.5 text-[15px] ring-1 ring-[var(--border)] outline-none";
  const labelCls = `mb-1 block text-xs font-bold uppercase tracking-wide ${compact ? "text-white/80" : "text-[var(--dim)]"}`;
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (phone.trim().length < 7) { setError("Please enter a valid phone number."); return; }
    setError("");
    submit.mutate();
  };
  return (
    <form onSubmit={onSubmit} className={compact ? "" : "rounded-3xl bg-[var(--surface2)]/60 p-5 ring-1 ring-[var(--border)] sm:p-7"}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor={`enq-name-${compact ? "c" : "f"}`}>Your name *</label>
          <input id={`enq-name-${compact ? "c" : "f"}`} aria-label="Your name" className={inputCls} value={name}
            onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya Sharma" {...FIELDS.submitEnquiry.name} />
        </div>
        <div>
          <label className={labelCls} htmlFor={`enq-phone-${compact ? "c" : "f"}`}>Phone / WhatsApp *</label>
          <input id={`enq-phone-${compact ? "c" : "f"}`} aria-label="Phone number" className={inputCls} value={phone}
            onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" inputMode="tel" {...FIELDS.submitEnquiry.phone} />
        </div>
        {!compact && (
          <div>
            <label className={labelCls} htmlFor="enq-email">Email (optional)</label>
            <input id="enq-email" aria-label="Email" className={inputCls} value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" inputMode="email" {...FIELDS.submitEnquiry.email} />
          </div>
        )}
        <div>
          <label className={labelCls} htmlFor={`enq-dest-${compact ? "c" : "f"}`}>Destination</label>
          <select id={`enq-dest-${compact ? "c" : "f"}`} aria-label="Destination" className={inputCls} value={destination}
            onChange={(e) => setDestination(e.target.value)}>
            <option value="">Select destination…</option>
            {data.destinations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
        </div>
        {!compact && (
          <div>
            <label className={labelCls} htmlFor="enq-pkg">Tour package (optional)</label>
            <select id="enq-pkg" aria-label="Tour package" className={inputCls} value={packageName}
              onChange={(e) => setPackageName(e.target.value)}>
              <option value="">No package — custom trip</option>
              {data.packages.map((p) => <option key={p.id} value={p.name}>{p.name} ({p.durationDays} days)</option>)}
            </select>
          </div>
        )}
        <div>
          <label className={labelCls} htmlFor={`enq-date-${compact ? "c" : "f"}`}>Travel date</label>
          <input id={`enq-date-${compact ? "c" : "f"}`} aria-label="Travel date" type="date" className={inputCls}
            value={travelDate} onChange={(e) => setTravelDate(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor={`enq-trav-${compact ? "c" : "f"}`}>Travellers</label>
          <input id={`enq-trav-${compact ? "c" : "f"}`} aria-label="Number of travellers" type="number" {...FIELDS.submitEnquiry.travellers}
            className={inputCls} value={travellers}
            onChange={(e) => setTravellers(Math.max(1, Number(e.target.value) || 1))} />
        </div>
        {!compact && (
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="enq-msg">Anything we should know?</label>
            <textarea id="enq-msg" aria-label="Message" className={inputCls} rows={3} value={message}
              onChange={(e) => setMessage(e.target.value)} {...FIELDS.submitEnquiry.message}
              placeholder="Hotel preference, darshan needs, senior citizens travelling…" />
          </div>
        )}
      </div>
      {error && <p className={`mt-3 text-sm font-medium ${compact ? "text-[#ffd9a8]" : "text-[var(--terra)]"}`} role="alert">{error}</p>}
      <button type="submit" disabled={submit.isPending}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent2)] px-6 py-3.5 font-bold text-[#231600] disabled:opacity-60">
        <Send size={18} /> {submit.isPending ? "Sending…" : "Send enquiry"}
      </button>
      <p className={`mt-2 text-center text-xs ${compact ? "text-white/70" : "text-[var(--dim)]"}`}>No payment now — we confirm the plan and price first.</p>
    </form>
  );
}

function ContactPage({ data, go }: { data: Catalog; go: (v: View) => void }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle kicker="Contact VoyageX" title="Talk to our travel team"
        sub="Send an enquiry and we call you back. For faster planning, mention your destination, dates and group size." />
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: <Phone />, t: "Call-back enquiry", s: "Fill the form — we ring you with a plan and exact price." },
          { icon: <Mail />, t: "Trip planning help", s: "Temple circuits, family holidays, group tours and honeymoons." },
          { icon: <MapPin />, t: "We cover", s: `${data.destinations.length} destinations across ${data.states.length} states — all over India, deepest in Tamil Nadu, Kerala, Karnataka & Andhra Pradesh.` },
        ].map((c) => (
          <div key={c.t} className="rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
            <span className="text-[var(--accent)]">{c.icon}</span>
            <h3 className="font-display mt-2 text-xl font-bold">{c.t}</h3>
            <p className="mt-1 text-sm text-[var(--dim)]">{c.s}</p>
          </div>
        ))}
      </div>
      <div className="mt-8"><EnquiryForm data={data} /></div>
      <div className="mt-10">
        <h2 className="font-display text-3xl font-bold">Common questions</h2>
        <div className="mt-4 space-y-3">
          {[
            ["How does booking work?", "Send an enquiry with your destination and dates. We call back with a day-wise plan, hotel options and exact price. You confirm, then we book stays and cab."],
            ["Are package prices final?", "Prices shown are indicative starting prices per person. Final price depends on dates, hotel category and group size — always confirmed before you pay anything."],
            ["Can you plan a custom temple circuit?", "Yes — Murugan Arupadai, Char Dham, Jyotirlinga and Navagraha circuits are our speciality. Mention the temples in your enquiry."],
            ["Do you arrange only cab or only hotel?", "Yes, tell us in the enquiry message and we will quote just what you need."],
          ].map(([q, a]) => (
            <details key={q} className="rounded-2xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--dim)]">{a}</p>
            </details>
          ))}
        </div>
        <button type="button" onClick={() => go({ name: "explore" })} className="mt-8 font-bold text-[var(--accent)]">
          ← Browse destinations
        </button>
      </div>
    </main>
  );
}

function Footer({ data, go }: { data: Catalog; go: (v: View) => void }) {
  return (
    <footer className="bg-[#0b2e2b] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={tjLogoFull} alt="TJ SPARK — Ignite Ideas. Inspire Futures."
              className="h-20 w-20 rounded-2xl bg-white object-cover shadow-md" />
            <div>
              <p className="font-display text-3xl font-bold">Voyage<span className="text-[var(--accent2)]">X</span></p>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">TJ SPARK</p>
              <p className="text-[11px] text-white/60">Ignite Ideas. Inspire Futures.</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            A TJ SPARK travel brand. Complete destination guides and tour packages all over India — temples, hills, backwaters and beaches, with a specific recommended hotel for every place.
          </p>
        </div>
        <nav aria-label="States">
          <p className="font-bold">States</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-white/80">
            {data.states.map((s) => (
              <li key={s.id}>
                <button type="button" className="py-0.5 hover:text-white" onClick={() => go({ name: "explore", stateSlug: s.slug })}>{s.name}</button>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Popular destinations">
          <p className="font-bold">Popular destinations</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {data.destinations.filter((d) => d.featured).slice(0, 5).map((d) => (
              <li key={d.id}>
                <button type="button" className="py-0.5 hover:text-white" onClick={() => go({ name: "destination", slug: d.slug })}>{d.name}</button>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="font-bold">VoyageX</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><button type="button" className="py-0.5 hover:text-white" onClick={() => go({ name: "packages" })}>Tour packages</button></li>
            <li><button type="button" className="py-0.5 hover:text-white" onClick={() => go({ name: "enquiry" })}>Booking enquiry</button></li>
            <li><button type="button" className="py-0.5 hover:text-white" onClick={() => go({ name: "contact" })}>Contact & FAQ</button></li>
            <li><button type="button" className="inline-flex items-center gap-1 py-0.5 hover:text-white" onClick={() => go({ name: "admin" })}>
              <LayoutDashboard size={15} /> Admin dashboard</button></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-white/60">
        VoyageX by TJ_SPARK — Travel • Explore • Experience. Timings, fees & hotel availability can change; please confirm locally before travel.
      </div>
    </footer>
  );
}

/* ---------------- Admin dashboard (password protected) ---------------- */

const adminInput = "w-full rounded-xl bg-[var(--surface)] px-3 py-2.5 text-sm ring-1 ring-[var(--border)] outline-none";
const adminLabel = "mb-1 block text-xs font-bold uppercase tracking-wide text-[var(--dim)]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div><span className={adminLabel}>{label}</span>{children}</div>;
}

/** Resize a picked photo in the browser so uploads stay small and fast. */
async function photoToBase64(file: File): Promise<{ dataBase64: string; mimeType: "image/jpeg" | "image/png" | "image/webp" }> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (bitmap) {
    const maxSide = 1600;
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx2d = canvas.getContext("2d");
    if (ctx2d) {
      ctx2d.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      return { dataBase64: dataUrl.split(",")[1] ?? "", mimeType: "image/jpeg" };
    }
  }
  const buf = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  for (let i = 0; i < buf.length; i += 0x8000) {
    binary += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  }
  const mimeType = file.type === "image/png" ? "image/png" : file.type === "image/webp" ? "image/webp" : "image/jpeg";
  return { dataBase64: btoa(binary), mimeType };
}

/** Photo picker for admin forms: upload a new photo, or reuse an existing one. */
function ImageSelect({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const { dataBase64, mimeType } = await photoToBase64(file);
      const res = await api.uploadAdminImage({ adminToken: getAdminToken(), dataBase64, mimeType });
      BLOB_URLS = { ...BLOB_URLS, [res.imageKey]: res.url };
      setPreviewUrl(res.url);
      onChange(res.imageKey);
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Photo upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const preview = previewUrl || (hasImg(value) ? img(value) : "");
  return (
    <Field label={label}>
      <div className="flex flex-wrap items-center gap-3">
        {preview && <img src={preview} alt="" className="h-14 w-20 rounded-lg object-cover ring-1 ring-[var(--border)]" />}
        <div className="min-w-0 flex-1 space-y-2">
          <input ref={fileRef} type="file" accept="image/*" aria-label={`Upload ${label} photo`} className="hidden"
            onChange={(e) => void onFile(e.target.files?.[0])} />
          <button type="button" disabled={uploading} onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
            <ImagePlus size={16} /> {uploading ? "Uploading photo…" : "Upload photo"}
          </button>
          <select aria-label={`${label} (existing photos)`} className={adminInput}
            value={IMAGES[value] ? value : ""} onChange={(e) => { setPreviewUrl(""); onChange(e.target.value); }}>
            <option value="">{value && !IMAGES[value] ? "Uploaded photo (selected)" : "Or choose an existing photo…"}</option>
            {IMAGE_KEYS.map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
      </div>
      {uploadError && <p className="mt-2 text-sm font-medium text-[var(--terra)]" role="alert">{uploadError}</p>}
    </Field>
  );
}

function AdminLogin({ onUnlocked }: { onUnlocked: () => void }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const setup = useQuery({ queryKey: ["admin-setup"], queryFn: () => api.adminSetupStatus({}) });
  const login = useMutation({
    mutationFn: (pw: string) => api.adminLogin({ password: pw }),
    onSuccess: (res) => { setAdminToken(res.token); setPassword(""); setConfirm(""); onUnlocked(); },
    onError: (e) => setError(e instanceof Error ? e.message : "Login failed. Please try again."),
  });
  const bootstrap = useMutation({
    mutationFn: () => api.bootstrapAdminPassword({ password }),
    onSuccess: () => login.mutate(password),
    onError: (e) => setError(e instanceof Error ? e.message : "Password setup failed. Please try again."),
  });
  const [resetMode, setResetMode] = useState(false);
  const reset = useMutation({
    mutationFn: () => api.resetAdminPasswordByOwner({ newPassword: password }),
    onSuccess: () => login.mutate(password),
    onError: (e) => setError(e instanceof Error ? e.message : "Password reset failed. Please try again."),
  });
  const needsSetup = setup.data && !setup.data.passwordSet;
  const canSetup = (needsSetup && setup.data.isOwner) || resetMode;
  const busy = login.isPending || bootstrap.isPending || reset.isPending;
  return (
    <main className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl bg-[var(--surface)] p-7 text-center shadow-sm ring-1 ring-[var(--border)]">
        <img src={tjEmblem} alt="TJ SPARK logo" className="mx-auto h-16 w-20 rounded-2xl bg-white object-cover ring-1 ring-black/10" />
        <h1 className="font-display mt-4 text-3xl font-bold">Admin dashboard</h1>
        <p className="mt-2 text-sm text-[var(--dim)]">
          {resetMode
            ? "Set a new admin password. After that, typing this password opens the dashboard."
            : canSetup
              ? "Set your admin password once. After that, typing this password opens the dashboard — no Gmail or email login needed."
              : "Enter the admin password to open the dashboard. No Gmail or email login needed."}
        </p>
        {setup.isPending ? (
          <p className="mt-6 text-sm text-[var(--dim)]">Checking admin setup…</p>
        ) : needsSetup && !setup.data.isOwner ? (
          <p className="mt-6 rounded-2xl bg-[var(--surface2)]/70 p-4 text-sm font-medium">
            Admin password is not set up yet. The site owner can set it by opening Admin inside Muse.
          </p>
        ) : (
          <form className="mt-6 text-left"
            onSubmit={(e) => {
              e.preventDefault();
              if (!password) { setError(canSetup ? "Please type a new admin password." : "Please type the admin password."); return; }
              if (canSetup && password.length < 6) { setError("Password must be at least 6 characters."); return; }
              if (canSetup && password !== confirm) { setError("Password and confirm password do not match."); return; }
              setError("");
              if (resetMode) reset.mutate(); else if (canSetup) bootstrap.mutate(); else login.mutate(password);
            }}>
            <label className={adminLabel} htmlFor="admin-password">{canSetup ? "New admin password" : "Admin password"}</label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Lock size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
                <input id="admin-password" aria-label="Admin password" {...FIELDS.adminLogin.password} type={show ? "text" : "password"}
                  autoComplete={canSetup ? "new-password" : "current-password"} value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder={canSetup ? "Set admin password" : "Type admin password"}
                  className="w-full rounded-xl bg-[var(--surface2)]/60 py-3 pl-10 pr-3 text-base ring-1 ring-[var(--border)] outline-none focus:ring-[var(--accent)]" />
              </div>
              <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}
                className="rounded-xl px-3 py-3 ring-1 ring-[var(--border)]">
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {canSetup && (
              <div className="mt-4">
                <label className={adminLabel} htmlFor="admin-password-confirm">Confirm password</label>
                <input id="admin-password-confirm" aria-label="Confirm admin password" {...FIELDS.bootstrapAdminPassword.password}
                  type={show ? "text" : "password"} autoComplete="new-password" value={confirm}
                  onChange={(e) => setConfirm(e.target.value)} placeholder="Type the password again"
                  className="w-full rounded-xl bg-[var(--surface2)]/60 px-3 py-3 text-base ring-1 ring-[var(--border)] outline-none focus:ring-[var(--accent)]" />
              </div>
            )}
            {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
            <button type="submit" disabled={busy}
              className="mt-5 w-full rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-white disabled:opacity-60">
              {busy ? "Opening dashboard…" : canSetup ? "Set password & open dashboard" : "Open Admin dashboard"}
            </button>
            {setup.data?.isOwner && !canSetup && (
              <button type="button" onClick={() => { setError(""); setResetMode(true); }}
                className="mt-3 w-full text-center text-sm font-semibold text-[var(--accent)]">
                Forgot password? Reset it as site owner
              </button>
            )}
          </form>
        )}
      </div>
    </main>
  );
}

function AdminPage({ data, go }: { data: Catalog; go: (v: View) => void }) {
  const [tab, setTab] = useState<"enquiries" | "destinations" | "attractions" | "packages" | "hotels" | "states" | "settings">("destinations");
  const [unlocked, setUnlocked] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let alive = true;
    const token = getAdminToken();
    if (!token) { setChecking(false); return; }
    api.checkAdminSession({ adminToken: token })
      .then((res) => { if (!alive) return; setUnlocked(res.valid); if (!res.valid) setAdminToken(""); })
      .catch(() => { if (alive) setUnlocked(false); })
      .finally(() => { if (alive) setChecking(false); });
    return () => { alive = false; };
  }, []);

  const lock = () => {
    const token = getAdminToken();
    setAdminToken("");
    setUnlocked(false);
    if (token) void api.adminLogout({ adminToken: token }).catch(() => {});
  };

  if (checking) return <main className="px-4 py-16 text-center text-[var(--dim)]">Opening Admin dashboard…</main>;
  if (!unlocked) return <AdminLogin onUnlocked={() => setUnlocked(true)} />;

  const tabs = [
    ["destinations", "Places"], ["attractions", "Surrounding spots"], ["packages", "Packages"],
    ["hotels", "Hotels"], ["states", "States"], ["enquiries", "Enquiries"], ["settings", "Password"],
  ] as const;
  const hotelCount = data.destinations.filter((d) => d.recommendedHotel).length
    + data.packages.filter((p) => p.recommendedHotel).length;
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-wrap items-center gap-3">
        <LayoutDashboard className="text-[var(--accent)]" size={30} />
        <div>
          <h1 className="font-display text-3xl font-bold">Admin dashboard</h1>
          <p className="text-sm text-[var(--dim)]">Add places, photos, packages and hotels — changes appear on the site immediately.</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={() => go({ name: "home" })} className="font-bold text-[var(--accent)]">View site →</button>
          <button type="button" onClick={lock}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-[var(--border)]">
            <LogOut size={15} /> Lock
          </button>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          [`${data.states.length}`, "States"], [`${data.destinations.length}`, "Places"],
          [`${data.attractions.length}`, "Surrounding spots"], [`${data.packages.length}`, "Packages"],
          [`${hotelCount}`, "Hotels added"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-2xl bg-[var(--surface)] p-4 text-center ring-1 ring-[var(--border)]">
            <p className="font-display text-3xl font-bold text-[var(--accent)]">{n}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Admin sections">
        {tabs.map(([k, l]) => (
          <button key={k} type="button" onClick={() => setTab(k)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 ${tab === k ? "bg-[var(--accent)] text-white ring-[var(--accent)]" : "bg-[var(--surface)] ring-[var(--border)]"}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "destinations" && <AdminDestinations data={data} />}
        {tab === "attractions" && <AdminAttractions data={data} />}
        {tab === "packages" && <AdminPackages data={data} />}
        {tab === "hotels" && <AdminHotels data={data} />}
        {tab === "states" && <AdminStates data={data} />}
        {tab === "enquiries" && <AdminEnquiries />}
        {tab === "settings" && <AdminSettings onPasswordChanged={lock} />}
      </div>
    </main>
  );
}

function AdminHotels({ data }: { data: Catalog }) {
  const invalidate = useInvalidate();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<{ kind: "destination" | "package"; id: number; hotel: string } | null>(null);
  const [error, setError] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const save = useMutation({
    mutationFn: (a: { kind: "destination" | "package"; id: number; hotel: string }) =>
      api.updateRecommendedHotel({ ...a, adminToken: getAdminToken() }),
    onSuccess: () => { setEditing(null); setSavedNote("Hotel saved — it now shows on the website."); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "Save failed."),
  });
  const q = query.trim().toLowerCase();
  const dests = data.destinations.filter((d) => !q || d.name.toLowerCase().includes(q) || d.recommendedHotel.toLowerCase().includes(q));
  const pkgs = data.packages.filter((p) => !q || p.name.toLowerCase().includes(q) || p.recommendedHotel.toLowerCase().includes(q));

  const row = (kind: "destination" | "package", id: number, name: string, hotel: string, imageKey: string) => {
    const isEditing = editing?.kind === kind && editing.id === id;
    return (
      <div key={`${kind}-${id}`} className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
        <div className="flex items-center gap-3">
          <img src={img(imageKey)} alt="" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold">{name}</p>
            <p className="text-sm text-[var(--dim)]">
              {hotel ? <><BedDouble size={14} className="mr-1 inline" />{hotel}</> : "No hotel added yet"}
            </p>
          </div>
          {!isEditing && (
            <button type="button" aria-label={`${hotel ? "Edit" : "Add"} hotel for ${name}`}
              onClick={() => { setError(""); setSavedNote(""); setEditing({ kind, id, hotel }); }}
              className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white">
              {hotel ? "Edit hotel" : "Add hotel"}
            </button>
          )}
        </div>
        {isEditing && editing && (
          <form className="mt-3 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => { e.preventDefault(); setError(""); save.mutate(editing); }}>
            <input aria-label={`Recommended hotel for ${name}`} {...FIELDS.updateRecommendedHotel.hotel} value={editing.hotel}
              onChange={(e) => setEditing({ ...editing, hotel: e.target.value })}
              placeholder="Hotel Name, City — why we recommend it" className={adminInput} />
            <div className="flex shrink-0 gap-2">
              <button type="submit" disabled={save.isPending}
                className="rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-white disabled:opacity-60">
                {save.isPending ? "Saving…" : "Save hotel"}
              </button>
              <button type="button" onClick={() => setEditing(null)}
                className="rounded-full px-4 py-2.5 font-semibold ring-1 ring-[var(--border)]">Cancel</button>
            </div>
          </form>
        )}
      </div>
    );
  };

  return (
    <div>
      <p className="text-sm text-[var(--dim)]">
        Add one specific recommended hotel for any place or package. It shows on that place / package page on the website.
      </p>
      <div className="mt-4 flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1 ring-1 ring-[var(--border)]">
        <Search size={18} className="shrink-0 text-[var(--accent)]" />
        <input aria-label="Search places and packages for hotels" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search place, package or hotel…" className="min-w-0 flex-1 bg-transparent py-2.5 outline-none" />
      </div>
      {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
      {savedNote && <p className="mt-3 text-sm font-semibold text-[var(--accent)]" role="status">{savedNote}</p>}
      <h3 className="font-display mt-6 text-xl font-bold">Place hotels ({dests.length})</h3>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        {dests.map((d) => row("destination", d.id, d.name, d.recommendedHotel, d.imageKey))}
      </div>
      <h3 className="font-display mt-8 text-xl font-bold">Package hotels ({pkgs.length})</h3>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        {pkgs.map((p) => row("package", p.id, p.name, p.recommendedHotel, p.imageKey))}
      </div>
    </div>
  );
}

function AdminSettings({ onPasswordChanged }: { onPasswordChanged: () => void }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const change = useMutation({
    mutationFn: () => api.changeAdminPassword({ adminToken: getAdminToken(), currentPassword, newPassword }),
    onSuccess: () => { setDone(true); setCurrentPassword(""); setNewPassword(""); setConfirmPassword(""); },
    onError: (e) => setError(e instanceof Error ? e.message : "Password change failed."),
  });
  if (done) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-[var(--surface)] p-7 text-center ring-1 ring-[var(--border)]">
        <CheckCircle2 className="mx-auto text-[var(--accent)]" size={38} />
        <h3 className="font-display mt-3 text-2xl font-bold">Password changed</h3>
        <p className="mt-2 text-sm text-[var(--dim)]">Please open the Admin dashboard again with your new password.</p>
        <button type="button" onClick={onPasswordChanged}
          className="mt-5 rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-white">
          Go to password screen
        </button>
      </div>
    );
  }
  return (
    <form className="mx-auto max-w-md rounded-3xl bg-[var(--surface2)]/60 p-6 ring-1 ring-[var(--border)]"
      onSubmit={(e) => {
        e.preventDefault();
        if (!currentPassword) { setError("Type your current password."); return; }
        if (newPassword.length < 6) { setError("New password must be at least 6 characters."); return; }
        if (newPassword !== confirmPassword) { setError("New password and confirm password do not match."); return; }
        setError("");
        change.mutate();
      }}>
      <h3 className="font-display flex items-center gap-2 text-xl font-bold"><KeyRound size={20} /> Change admin password</h3>
      <div className="mt-4 space-y-4">
        <Field label="Current password">
          <input aria-label="Current password" {...FIELDS.changeAdminPassword.currentPassword} type="password" autoComplete="current-password"
            className={adminInput} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        </Field>
        <Field label="New password">
          <input aria-label="New password" {...FIELDS.changeAdminPassword.newPassword} type="password" autoComplete="new-password"
            className={adminInput} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </Field>
        <Field label="Confirm new password">
          <input aria-label="Confirm new password" {...FIELDS.changeAdminPassword.newPassword} type="password" autoComplete="new-password"
            className={adminInput} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </Field>
      </div>
      {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
      <button type="submit" disabled={change.isPending}
        className="mt-5 w-full rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-white disabled:opacity-60">
        {change.isPending ? "Changing…" : "Change password"}
      </button>
    </form>
  );
}


function useInvalidate() {
  const qc = useQueryClient();
  return () => { qc.invalidateQueries({ queryKey: ["catalog"] }); qc.invalidateQueries({ queryKey: ["enquiries"] }); };
}

function AdminEnquiries() {
  const invalidate = useInvalidate();
  const q = useQuery({ queryKey: ["enquiries"], queryFn: () => api.listEnquiries({ adminToken: getAdminToken() }) });
  const setStatus = useMutation({
    mutationFn: (a: { id: number; status: Enquiry["status"] }) => api.updateEnquiryStatus({ ...a, adminToken: getAdminToken() }),
    onSuccess: invalidate, onError: () => {},
  });
  const del = useMutation({ mutationFn: (id: number) => api.deleteEnquiry({ id, adminToken: getAdminToken() }), onSuccess: invalidate, onError: () => {} });
  if (q.isPending) return <p className="text-[var(--dim)]">Loading enquiries…</p>;
  if (q.error) return <p className="text-[var(--terra)]">Could not load enquiries.</p>;
  const list = q.data?.enquiries ?? [];
  if (list.length === 0) {
    return (
      <div className="rounded-3xl bg-[var(--surface)] p-10 text-center ring-1 ring-[var(--border)]">
        <Mail className="mx-auto text-[var(--dim)]" size={34} />
        <p className="mt-3 font-semibold">No enquiries yet.</p>
        <p className="text-sm text-[var(--dim)]">When travellers send a booking enquiry, it appears here.</p>
      </div>
    );
  }
  const badge: Record<Enquiry["status"], string> = {
    new: "bg-[var(--accent2)] text-[#231600]", contacted: "bg-blue-100 text-blue-900",
    confirmed: "bg-green-100 text-green-900", closed: "bg-gray-200 text-gray-700",
  };
  return (
    <div className="space-y-3">
      {list.map((e) => (
        <article key={e.id} className="rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)]">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-xl font-bold">{e.name}</h3>
            <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${badge[e.status]}`}>{e.status}</span>
            <span className="ml-auto text-xs text-[var(--dim)]">{new Date(e.createdAt).toLocaleString()}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed">
            <strong>Phone:</strong> {e.phone}
            {e.email && <> • <strong>Email:</strong> {e.email}</>}
            {e.destination && <> • <strong>Destination:</strong> {e.destination}</>}
            {e.packageName && <> • <strong>Package:</strong> {e.packageName}</>}
            {e.travelDate && <> • <strong>Date:</strong> {e.travelDate}</>}
            {" "}• <strong>Travellers:</strong> {e.travellers}
          </p>
          {e.message && <p className="mt-1 text-sm text-[var(--dim)]">“{e.message}”</p>}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <label className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]" htmlFor={`status-${e.id}`}>Status</label>
            <select id={`status-${e.id}`} aria-label={`Status for enquiry from ${e.name}`}
              className="rounded-full bg-[var(--surface2)] px-3 py-1.5 text-sm font-semibold"
              value={e.status}
              onChange={(ev) => setStatus.mutate({ id: e.id, status: ev.target.value as Enquiry["status"] })}>
              <option value="new">New</option><option value="contacted">Contacted</option>
              <option value="confirmed">Confirmed</option><option value="closed">Closed</option>
            </select>
            <a href={`tel:${e.phone}`} className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-white">
              <Phone size={14} /> Call
            </a>
            <button type="button" aria-label={`Delete enquiry from ${e.name}`}
              onClick={() => del.mutate(e.id)}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold text-[var(--terra)] ring-1 ring-[var(--border)]">
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

type DestForm = {
  id: number | null; stateId: number; name: string; tamilName: string; district: string;
  category: string; tagline: string; overview: string; imageKey: string; bestTime: string;
  idealDays: string; howToReach: string; foodGuide: string; stayGuide: string; tips: string; featured: boolean;
  recommendedHotel: string;
};

function AdminDestinations({ data }: { data: Catalog }) {
  const invalidate = useInvalidate();
  const blank: DestForm = {
    id: null, stateId: data.states[0]?.id ?? 1, name: "", tamilName: "", district: "",
    category: "Temple Town", tagline: "", overview: "", imageKey: "", bestTime: "",
    idealDays: "", howToReach: "", foodGuide: "", stayGuide: "", tips: "", featured: false, recommendedHotel: "",
  };
  const [form, setForm] = useState<DestForm | null>(null);
  const [error, setError] = useState("");
  const [placeQuery, setPlaceQuery] = useState("");
  const save = useMutation({
    mutationFn: (f: DestForm) => api.saveDestination({ ...f, adminToken: getAdminToken() }),
    onSuccess: () => { setForm(null); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "Save failed."),
  });
  const del = useMutation({ mutationFn: (id: number) => api.deleteDestination({ id, adminToken: getAdminToken() }), onSuccess: invalidate, onError: () => {} });
  const set = (patch: Partial<DestForm>) => setForm((f) => (f ? { ...f, ...patch } : f));
  return (
    <div>
      {!form && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setForm(blank)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-white">
            <Plus size={18} /> Add place
          </button>
          <div className="flex min-w-56 flex-1 items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1 ring-1 ring-[var(--border)] sm:max-w-sm">
            <Search size={17} className="shrink-0 text-[var(--accent)]" />
            <input aria-label="Search places in admin" value={placeQuery} onChange={(e) => setPlaceQuery(e.target.value)}
              placeholder="Search place to edit…" className="min-w-0 flex-1 bg-transparent py-2 outline-none" />
          </div>
        </div>
      )}
      {form && (
        <form className="mb-6 rounded-3xl bg-[var(--surface2)]/60 p-5 ring-1 ring-[var(--border)]"
          onSubmit={(e) => { e.preventDefault(); if (!form.name.trim()) { setError("Place name is required."); return; } setError(""); save.mutate(form); }}>
          <h3 className="font-display text-xl font-bold">{form.id ? `Edit ${form.name}` : "New place"}</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">Fill all details and upload a photo. After saving, add its surrounding spots from the “Surrounding spots” tab, and its hotel from the “Hotels” tab (or fill Recommended hotel below).</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Name *"><input aria-label="Destination name" {...FIELDS.saveDestination.name} className={adminInput} value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
            <Field label="Tamil name"><input aria-label="Tamil name" {...FIELDS.saveDestination.tamilName} className={adminInput} value={form.tamilName} onChange={(e) => set({ tamilName: e.target.value })} /></Field>
            <Field label="State">
              <select aria-label="State" className={adminInput} value={form.stateId} onChange={(e) => set({ stateId: Number(e.target.value) })}>
                {data.states.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </Field>
            <Field label="District"><input aria-label="District" {...FIELDS.saveDestination.district} className={adminInput} value={form.district} onChange={(e) => set({ district: e.target.value })} /></Field>
            <Field label="Category"><input aria-label="Category" {...FIELDS.saveDestination.category} className={adminInput} value={form.category} onChange={(e) => set({ category: e.target.value })} /></Field>
            <Field label="Best time"><input aria-label="Best time" {...FIELDS.saveDestination.bestTime} className={adminInput} value={form.bestTime} onChange={(e) => set({ bestTime: e.target.value })} /></Field>
            <Field label="Ideal stay"><input aria-label="Ideal stay" {...FIELDS.saveDestination.idealDays} className={adminInput} value={form.idealDays} onChange={(e) => set({ idealDays: e.target.value })} /></Field>
            <ImageSelect label="Hero image" value={form.imageKey} onChange={(v) => set({ imageKey: v })} />
            <Field label="Featured">
              <label className="flex items-center gap-2 py-2 text-sm font-medium">
                <input type="checkbox" aria-label="Featured destination" checked={form.featured}
                  onChange={(e) => set({ featured: e.target.checked })} className="h-5 w-5" /> Show on home page
              </label>
            </Field>
          </div>
          <div className="mt-4 grid gap-4">
            <Field label="Recommended hotel (specific hotel to stay)"><input aria-label="Recommended hotel" {...FIELDS.saveDestination.recommendedHotel} className={adminInput} value={form.recommendedHotel} onChange={(e) => set({ recommendedHotel: e.target.value })} placeholder="Hotel Name, City — why we recommend it" /></Field>
            <Field label="Tagline"><input aria-label="Tagline" {...FIELDS.saveDestination.tagline} className={adminInput} value={form.tagline} onChange={(e) => set({ tagline: e.target.value })} /></Field>
            <Field label="Overview"><textarea aria-label="Overview" {...FIELDS.saveDestination.overview} className={adminInput} rows={3} value={form.overview} onChange={(e) => set({ overview: e.target.value })} /></Field>
            <Field label="How to reach"><textarea aria-label="How to reach" {...FIELDS.saveDestination.howToReach} className={adminInput} rows={2} value={form.howToReach} onChange={(e) => set({ howToReach: e.target.value })} /></Field>
            <Field label="Hotels & food guide (separate points with | )"><textarea aria-label="Food guide" {...FIELDS.saveDestination.foodGuide} className={adminInput} rows={3} value={form.foodGuide} onChange={(e) => set({ foodGuide: e.target.value })} /></Field>
            <Field label="Rooms & stays guide (separate points with | )"><textarea aria-label="Stay guide" {...FIELDS.saveDestination.stayGuide} className={adminInput} rows={3} value={form.stayGuide} onChange={(e) => set({ stayGuide: e.target.value })} /></Field>
            <Field label="Travel tips (separate points with | )"><textarea aria-label="Travel tips" {...FIELDS.saveDestination.tips} className={adminInput} rows={2} value={form.tips} onChange={(e) => set({ tips: e.target.value })} /></Field>
          </div>
          {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={save.isPending} className="rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-white disabled:opacity-60">
              {save.isPending ? "Saving…" : "Save place"}
            </button>
            <button type="button" onClick={() => setForm(null)} className="rounded-full px-5 py-2.5 font-semibold ring-1 ring-[var(--border)]">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.destinations
          .filter((d) => !placeQuery.trim() || d.name.toLowerCase().includes(placeQuery.trim().toLowerCase()) || d.district.toLowerCase().includes(placeQuery.trim().toLowerCase()))
          .map((d) => (
          <div key={d.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
            <img src={img(d.imageKey)} alt="" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{d.name}</p>
              <p className="truncate text-xs text-[var(--dim)]">
                {data.states.find((s) => s.id === d.stateId)?.name} • {d.district} • {data.attractions.filter((a) => a.destinationId === d.id).length} attractions
              </p>
              <div className="mt-1 flex gap-3 text-sm font-bold">
                <button type="button" aria-label={`Edit ${d.name}`} className="text-[var(--accent)]"
                  onClick={() => setForm({ ...d })}>Edit</button>
                <button type="button" aria-label={`Delete ${d.name}`} className="text-[var(--terra)]"
                  onClick={() => del.mutate(d.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminAttractions({ data }: { data: Catalog }) {
  const invalidate = useInvalidate();
  const [destId, setDestId] = useState(data.destinations[0]?.id ?? 0);
  const [form, setForm] = useState<{ id: number | null; name: string; category: string; description: string; distance: string; timings: string; entryFee: string; imageKey: string } | null>(null);
  const [error, setError] = useState("");
  const save = useMutation({
    mutationFn: () => api.saveAttraction({ ...(form as NonNullable<typeof form>), destinationId: destId, adminToken: getAdminToken() }),
    onSuccess: () => { setForm(null); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "Save failed."),
  });
  const del = useMutation({ mutationFn: (id: number) => api.deleteAttraction({ id, adminToken: getAdminToken() }), onSuccess: invalidate, onError: () => {} });
  const list = data.attractions.filter((a) => a.destinationId === destId);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm font-bold" htmlFor="admin-attr-dest">Destination</label>
        <select id="admin-attr-dest" aria-label="Choose destination" className="max-w-64 rounded-full bg-[var(--surface)] px-4 py-2 ring-1 ring-[var(--border)]"
          value={destId} onChange={(e) => { setDestId(Number(e.target.value)); setForm(null); }}>
          {data.destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        {!form && (
          <button type="button" onClick={() => setForm({ id: null, name: "", category: "Landmark", description: "", distance: "", timings: "", entryFee: "", imageKey: "" })}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-white">
            <Plus size={18} /> Add surrounding spot
          </button>
        )}
      </div>
      {form && (
        <form className="mt-5 rounded-3xl bg-[var(--surface2)]/60 p-5 ring-1 ring-[var(--border)]"
          onSubmit={(e) => { e.preventDefault(); if (!form.name.trim()) { setError("Spot name is required."); return; } setError(""); save.mutate(); }}>
          <h3 className="font-display text-xl font-bold">{form.id ? `Edit ${form.name}` : "New surrounding spot"}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Name *"><input aria-label="Attraction name" {...FIELDS.saveAttraction.name} className={adminInput} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Category"><input aria-label="Attraction category" {...FIELDS.saveAttraction.category} className={adminInput} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></Field>
            <Field label="Distance"><input aria-label="Distance" {...FIELDS.saveAttraction.distance} className={adminInput} value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} placeholder="Approx. 5 km" /></Field>
            <Field label="Timings"><input aria-label="Timings" {...FIELDS.saveAttraction.timings} className={adminInput} value={form.timings} onChange={(e) => setForm({ ...form, timings: e.target.value })} /></Field>
            <Field label="Entry fee"><input aria-label="Entry fee" {...FIELDS.saveAttraction.entryFee} className={adminInput} value={form.entryFee} onChange={(e) => setForm({ ...form, entryFee: e.target.value })} /></Field>
            <ImageSelect label="Image" value={form.imageKey} onChange={(v) => setForm({ ...form, imageKey: v })} />
          </div>
          <div className="mt-4">
            <Field label="Description"><textarea aria-label="Attraction description" {...FIELDS.saveAttraction.description} className={adminInput} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
          </div>
          {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={save.isPending} className="rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-white disabled:opacity-60">Save spot</button>
            <button type="button" onClick={() => setForm(null)} className="rounded-full px-5 py-2.5 font-semibold ring-1 ring-[var(--border)]">Cancel</button>
          </div>
        </form>
      )}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <div key={a.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
            {hasImg(a.imageKey)
              ? <img src={img(a.imageKey)} alt="" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
              : <span className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl bg-[var(--surface2)] text-[var(--accent)]"><Sparkles size={20} /></span>}
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{a.name}</p>
              <p className="truncate text-xs text-[var(--dim)]">{a.category} • {a.distance}</p>
              <div className="mt-1 flex gap-3 text-sm font-bold">
                <button type="button" aria-label={`Edit ${a.name}`} className="text-[var(--accent)]"
                  onClick={() => setForm({ id: a.id, name: a.name, category: a.category, description: a.description, distance: a.distance, timings: a.timings, entryFee: a.entryFee, imageKey: a.imageKey })}>Edit</button>
                <button type="button" aria-label={`Delete ${a.name}`} className="text-[var(--terra)]" onClick={() => del.mutate(a.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="text-[var(--dim)]">No attractions yet for this destination.</p>}
      </div>
    </div>
  );
}

function AdminPackages({ data }: { data: Catalog }) {
  const invalidate = useInvalidate();
  type PkgForm = { id: number | null; name: string; destinations: string[]; routeLabel: string; durationDays: number; priceFrom: number; summary: string; itinerary: string; inclusions: string; imageKey: string; featured: boolean; recommendedHotel: string };
  const blank: PkgForm = { id: null, name: "", destinations: [], routeLabel: "", durationDays: 2, priceFrom: 0, summary: "", itinerary: "", inclusions: "", imageKey: "", featured: false, recommendedHotel: "" };
  const [form, setForm] = useState<PkgForm | null>(null);
  const [error, setError] = useState("");
  const save = useMutation({
    mutationFn: (f: PkgForm) => api.savePackage({ ...f, adminToken: getAdminToken() }),
    onSuccess: () => { setForm(null); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "Save failed."),
  });
  const del = useMutation({ mutationFn: (id: number) => api.deletePackage({ id, adminToken: getAdminToken() }), onSuccess: invalidate, onError: () => {} });
  return (
    <div>
      {!form && (
        <button type="button" onClick={() => setForm(blank)}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 font-bold text-white">
          <Plus size={18} /> Add package
        </button>
      )}
      {form && (
        <form className="mb-6 rounded-3xl bg-[var(--surface2)]/60 p-5 ring-1 ring-[var(--border)]"
          onSubmit={(e) => { e.preventDefault(); if (!form.name.trim()) { setError("Package name is required."); return; } setError(""); save.mutate(form); }}>
          <h3 className="font-display text-xl font-bold">{form.id ? `Edit ${form.name}` : "New package"}</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">Join places to this package below, upload a photo, and add the package hotel.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Name *"><input aria-label="Package name" {...FIELDS.savePackage.name} className={adminInput} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Route label"><input aria-label="Route label" {...FIELDS.savePackage.routeLabel} className={adminInput} value={form.routeLabel} onChange={(e) => setForm({ ...form, routeLabel: e.target.value })} placeholder="Madurai → Rameswaram" /></Field>
            <Field label="Duration (days)"><input aria-label="Duration in days" {...FIELDS.savePackage.durationDays} type="number" className={adminInput} value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: Number(e.target.value) || 1 })} /></Field>
            <Field label="Price from (₹/person)"><input aria-label="Price from in rupees" {...FIELDS.savePackage.priceFrom} type="number" className={adminInput} value={form.priceFrom} onChange={(e) => setForm({ ...form, priceFrom: Number(e.target.value) || 0 })} /></Field>
            <ImageSelect label="Image" value={form.imageKey} onChange={(v) => setForm({ ...form, imageKey: v })} />
            <Field label="Featured">
              <label className="flex items-center gap-2 py-2 text-sm font-medium">
                <input type="checkbox" aria-label="Featured package" checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="h-5 w-5" /> Show on home page
              </label>
            </Field>
          </div>
          <div className="mt-4">
            <span className={adminLabel}>Destinations covered</span>
            <div className="flex flex-wrap gap-2">
              {data.destinations.map((d) => {
                const on = form.destinations.includes(d.slug);
                return (
                  <button key={d.id} type="button" aria-pressed={on} aria-label={`Toggle ${d.name} in package`}
                    onClick={() => setForm({ ...form, destinations: on ? form.destinations.filter((s) => s !== d.slug) : [...form.destinations, d.slug] })}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${on ? "bg-[var(--accent)] text-white ring-[var(--accent)]" : "bg-[var(--surface)] ring-[var(--border)]"}`}>
                    {d.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-4 grid gap-4">
            <Field label="Recommended hotel (specific hotel for this package)"><input aria-label="Package recommended hotel" {...FIELDS.savePackage.recommendedHotel} className={adminInput} value={form.recommendedHotel} onChange={(e) => setForm({ ...form, recommendedHotel: e.target.value })} placeholder="Hotel Name, City" /></Field>
            <Field label="Summary"><textarea aria-label="Package summary" {...FIELDS.savePackage.summary} className={adminInput} rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></Field>
            <Field label="Itinerary (separate days with | )"><textarea aria-label="Itinerary" {...FIELDS.savePackage.itinerary} className={adminInput} rows={4} value={form.itinerary} onChange={(e) => setForm({ ...form, itinerary: e.target.value })} placeholder="Day 1: …|Day 2: …" /></Field>
            <Field label="Inclusions (separate points with | )"><textarea aria-label="Inclusions" {...FIELDS.savePackage.inclusions} className={adminInput} rows={2} value={form.inclusions} onChange={(e) => setForm({ ...form, inclusions: e.target.value })} /></Field>
          </div>
          {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={save.isPending} className="rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-white disabled:opacity-60">Save package</button>
            <button type="button" onClick={() => setForm(null)} className="rounded-full px-5 py-2.5 font-semibold ring-1 ring-[var(--border)]">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.packages.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
            <img src={img(p.imageKey)} alt="" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{p.name}</p>
              <p className="truncate text-xs text-[var(--dim)]">{p.durationDays} days • from {inr(p.priceFrom)}</p>
              <div className="mt-1 flex gap-3 text-sm font-bold">
                <button type="button" aria-label={`Edit ${p.name}`} className="text-[var(--accent)]"
                  onClick={() => setForm({ id: p.id, name: p.name, destinations: p.destinations, routeLabel: p.routeLabel, durationDays: p.durationDays, priceFrom: p.priceFrom, summary: p.summary, itinerary: p.itinerary, inclusions: p.inclusions, imageKey: p.imageKey, featured: p.featured, recommendedHotel: p.recommendedHotel })}>Edit</button>
                <button type="button" aria-label={`Delete ${p.name}`} className="text-[var(--terra)]" onClick={() => del.mutate(p.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminStates({ data }: { data: Catalog }) {
  const invalidate = useInvalidate();
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [imageKey, setImageKey] = useState("");
  const [error, setError] = useState("");
  const save = useMutation({
    mutationFn: () => api.saveState({ name, tagline, description, imageKey, adminToken: getAdminToken() }),
    onSuccess: () => { setName(""); setTagline(""); setDescription(""); setImageKey(""); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "Save failed."),
  });
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.states.map((s) => (
          <div key={s.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
            <img src={img(s.imageKey)} alt="" className="h-14 w-16 shrink-0 rounded-xl object-cover" />
            <div className="min-w-0">
              <p className="truncate font-bold">{s.name}</p>
              <p className="truncate text-xs text-[var(--dim)]">{data.destinations.filter((d) => d.stateId === s.id).length} destinations • {s.tagline}</p>
            </div>
          </div>
        ))}
      </div>
      <form className="mt-6 rounded-3xl bg-[var(--surface2)]/60 p-5 ring-1 ring-[var(--border)]"
        onSubmit={(e) => { e.preventDefault(); if (!name.trim()) { setError("State name is required."); return; } setError(""); save.mutate(); }}>
        <h3 className="font-display text-xl font-bold">Add a new state / region</h3>
        <p className="text-sm text-[var(--dim)]">VoyageX is built to grow — add states here, then add their destinations. No code changes needed.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="State name *"><input aria-label="New state name" {...FIELDS.saveState.name} className={adminInput} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Goa" /></Field>
          <Field label="Tagline"><input aria-label="State tagline" {...FIELDS.saveState.tagline} className={adminInput} value={tagline} onChange={(e) => setTagline(e.target.value)} /></Field>
          <ImageSelect label="Cover image" value={imageKey} onChange={setImageKey} />
          <Field label="Description"><input aria-label="State description" {...FIELDS.saveState.description} className={adminInput} value={description} onChange={(e) => setDescription(e.target.value)} /></Field>
        </div>
        {error && <p className="mt-3 text-sm font-medium text-[var(--terra)]" role="alert">{error}</p>}
        <button type="submit" disabled={save.isPending}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 font-bold text-white disabled:opacity-60">
          <Plus size={18} /> Add state
        </button>
      </form>
    </div>
  );
}
