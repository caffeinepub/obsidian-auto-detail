import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import {
  AlertCircle,
  CheckCircle,
  Instagram,
  Loader2,
  LogOut,
  Phone,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { BookingRequest } from "./backend.d";

const ADDONS = [
  { name: "Pet Hair Removal", price: "$45–$99" },
  { name: "Stain Treatment", price: "$40–$85" },
  { name: "Engine Bay Detail", price: "$40–$80" },
  { name: "Headlight Restoration", price: "$25–$60" },
  { name: "Odor Elimination", price: "$30–$90" },
  { name: "Clay Bar Exterior", price: "$75–$150" },
  { name: "Wheel & Tire Sealant", price: "$40–$90" },
];

const SERVICES = [
  {
    name: "EXPRESS WASH",
    price: "$40",
    note: "Compact base price",
    upcharge: "+10% Sedan/SUV · +20% Full-size",
    description:
      "Quick exterior hand wash, dry, tire shine, and window wipe-down. Get that just-detailed look in under an hour.",
    featured: false,
  },
  {
    name: "STANDARD DETAIL",
    price: "$80",
    note: "Compact base price",
    upcharge: "+10% Sedan/SUV · +25% Full-size",
    description:
      "Full interior vacuum and wipe, exterior wash, windows inside and out, tire dressing, and trim conditioning.",
    featured: true,
  },
  {
    name: "PREMIUM DETAIL",
    price: "$175",
    note: "Compact base price",
    upcharge: "+15% Sedan/SUV · +30% Full-size",
    description:
      "Deep shampoo, clay bar treatment, machine polish, carnauba wax, full trim restore, and odor neutralizer.",
    featured: false,
  },
];

const MEMBERSHIPS = [
  {
    tier: "BRONZE",
    price: "$75",
    benefits: [
      "2 Express Washes/month",
      "Priority scheduling",
      "10% off add-ons",
    ],
    color: "text-amber-600",
    border: "border-amber-800/40",
  },
  {
    tier: "SILVER",
    price: "$99",
    benefits: [
      "2 Standard Details/quarter",
      "Priority scheduling",
      "15% off add-ons",
    ],
    color: "text-slate-300",
    border: "border-slate-400/40",
  },
  {
    tier: "GOLD",
    price: "$199",
    benefits: [
      "2 Premium Details/quarter",
      "VIP scheduling",
      "20% off all add-ons",
    ],
    color: "text-yellow-400",
    border: "border-yellow-500/40",
  },
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  vehicleType: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

// ── ADMIN PANEL ──────────────────────────────────────────────────────────────
function AdminPanel({ onBack }: { onBack: () => void }) {
  const { actor } = useActor();
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !actor) return;
    setLoading(true);
    setError(null);
    actor
      .isCallerAdmin()
      .then((admin) => {
        setIsAdmin(admin);
        if (admin) {
          return actor.getAllBookings().then(setBookings);
        }
      })
      .catch(() => setError("Failed to load admin data."))
      .finally(() => setLoading(false));
  }, [isAuthenticated, actor]);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      data-ocid="admin.panel"
    >
      {/* Header */}
      <header className="border-b border-border/50 bg-background/90 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-accent" />
            <span className="font-display text-lg font-black uppercase tracking-widest text-foreground">
              Admin Panel
            </span>
          </div>
          <div className="flex items-center gap-3">
            {isAuthenticated && (
              <Button
                variant="outline"
                size="sm"
                onClick={clear}
                data-ocid="admin.logout.button"
                className="border-border/60 text-muted-foreground hover:text-accent hover:border-accent/60 rounded-full text-xs uppercase tracking-widest"
              >
                <LogOut className="h-3.5 w-3.5 mr-2" />
                Logout
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              data-ocid="admin.back.button"
              className="border-border/60 text-muted-foreground hover:text-accent hover:border-accent/60 rounded-full text-xs uppercase tracking-widest"
            >
              ← Back to Site
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">
        {/* Not authenticated */}
        {!isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-8 text-center py-20"
            data-ocid="admin.login.panel"
          >
            <div className="rounded-full bg-accent/10 p-6">
              <Shield className="h-12 w-12 text-accent" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-black uppercase tracking-tight text-foreground">
                Admin Access
              </h2>
              <p className="mt-3 text-muted-foreground max-w-sm">
                Sign in with your Internet Identity to access booking
                submissions.
              </p>
            </div>
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              data-ocid="admin.login.button"
              size="lg"
              className="rounded-full bg-accent px-10 font-black uppercase tracking-widest text-sm text-primary-foreground hover:bg-accent/90"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In…
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </motion.div>
        )}

        {/* Authenticated — loading */}
        {isAuthenticated && loading && (
          <div
            className="flex flex-col items-center gap-4 py-20"
            data-ocid="admin.loading_state"
          >
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
            <p className="text-sm text-muted-foreground uppercase tracking-widest">
              Loading…
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="flex items-center gap-3 rounded-xl border border-red-800/40 bg-red-950/30 px-5 py-4 text-sm text-red-400"
            data-ocid="admin.error_state"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Authenticated — not admin */}
        {isAuthenticated && !loading && isAdmin === false && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-6 py-20 text-center"
            data-ocid="admin.access_denied.panel"
          >
            <div className="rounded-full bg-red-950/40 p-5">
              <Shield className="h-10 w-10 text-red-400" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-black uppercase text-foreground">
                Access Denied
              </h2>
              <p className="mt-2 text-muted-foreground">
                You are not authorized to view this panel.
              </p>
            </div>
          </motion.div>
        )}

        {/* Authenticated — is admin */}
        {isAuthenticated && !loading && isAdmin === true && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-2">
                Booking Submissions
              </p>
              <h2 className="font-display text-3xl font-black uppercase tracking-tight text-foreground">
                {bookings.length} Booking{bookings.length !== 1 ? "s" : ""}
              </h2>
            </div>

            {bookings.length === 0 ? (
              <div
                className="rounded-2xl border border-border bg-card p-12 text-center text-muted-foreground"
                data-ocid="admin.bookings.empty_state"
              >
                No bookings yet.
              </div>
            ) : (
              <div
                className="rounded-2xl border border-border bg-card overflow-x-auto"
                data-ocid="admin.bookings.table"
              >
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/50 hover:bg-transparent">
                      {[
                        "Name",
                        "Phone",
                        "Email",
                        "Address",
                        "Vehicle",
                        "Service",
                        "Date",
                        "Time",
                        "Notes",
                        "Submitted",
                      ].map((h) => (
                        <TableHead
                          key={h}
                          className="text-xs uppercase tracking-widest text-muted-foreground font-semibold whitespace-nowrap"
                        >
                          {h}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((b, i) => (
                      <TableRow
                        key={`${b.email}-${String(b.timestamp)}`}
                        data-ocid={`admin.bookings.item.${i + 1}`}
                        className="border-border/30 hover:bg-accent/5"
                      >
                        <TableCell className="text-foreground font-medium whitespace-nowrap">
                          {b.name}
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          {b.phone}
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          {b.email}
                        </TableCell>
                        <TableCell className="text-muted-foreground max-w-[180px] truncate">
                          {b.address}
                        </TableCell>
                        <TableCell className="text-muted-foreground capitalize whitespace-nowrap">
                          {b.vehicleType}
                        </TableCell>
                        <TableCell className="text-accent whitespace-nowrap">
                          {b.service}
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          {b.date}
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          {b.time}
                        </TableCell>
                        <TableCell className="text-muted-foreground max-w-[160px] truncate">
                          {b.notes || "—"}
                        </TableCell>
                        <TableCell className="text-muted-foreground whitespace-nowrap">
                          {new Date(
                            Number(b.timestamp / 1_000_000n),
                          ).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState<"public" | "admin">("public");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    address: "",
    vehicleType: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { actor } = useActor();

  if (view === "admin") {
    return <AdminPanel onBack={() => setView("public")} />;
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const booking: BookingRequest = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        vehicleType: formData.vehicleType,
        service: formData.service,
        date: formData.date,
        time: formData.time,
        notes: formData.notes,
        timestamp: BigInt(Date.now()) * 1_000_000n,
      };
      await actor.submitBooking(booking);
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Something went wrong submitting your booking. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* ── STICKY NAV ── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border/50 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <span className="font-display text-xl font-black tracking-widest text-foreground">
            OBSIDIAN
          </span>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {[
              ["Services", "services"],
              ["Add-Ons", "addons"],
              ["Memberships", "memberships"],
              ["Book", "booking"],
            ].map(([label, id]) => (
              <button
                type="button"
                key={id}
                onClick={() => scrollTo(id)}
                data-ocid={`nav.${id}.link`}
                className="text-sm font-medium uppercase tracking-widest text-muted-foreground transition hover:text-accent"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button
              onClick={() => scrollTo("booking")}
              data-ocid="nav.book_now.button"
              className="hidden rounded-full bg-accent px-6 text-primary-foreground font-black tracking-widest text-xs uppercase hover:bg-accent/90 md:flex"
            >
              Book Now
            </Button>
            {/* Hamburger */}
            <button
              type="button"
              className="flex flex-col gap-1.5 md:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span
                className={`block h-0.5 w-6 bg-foreground transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 bg-foreground transition-opacity ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 bg-foreground transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-border/50 bg-background md:hidden"
            >
              <nav className="flex flex-col gap-0 px-6 py-4">
                {[
                  ["Services", "services"],
                  ["Add-Ons", "addons"],
                  ["Memberships", "memberships"],
                  ["Book", "booking"],
                ].map(([label, id]) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => scrollTo(id)}
                    className="py-3 text-left text-sm font-medium uppercase tracking-widest text-muted-foreground border-b border-border/30 last:border-0 hover:text-accent"
                  >
                    {label}
                  </button>
                ))}
                <Button
                  onClick={() => scrollTo("booking")}
                  className="mt-4 rounded-full bg-accent text-primary-foreground font-black tracking-widest text-xs uppercase hover:bg-accent/90"
                >
                  Book Now
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="hero"
        className="grain relative flex min-h-screen items-center overflow-hidden pt-20"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 50%, oklch(17 0.025 220 / 0.6) 0%, oklch(8 0.005 240) 70%)",
        }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:gap-8">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Mobile Detailing
              </span>
            </div>
            <h1 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight text-foreground lg:text-7xl">
              Showroom
              <br />
              <span className="text-accent">Shine,</span>
              <br />
              Delivered
              <br />
              To You
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Premium mobile detailing — we come to your home, office, or
              anywhere in{" "}
              <span className="text-foreground font-semibold">
                Hudson Falls, NY
              </span>
              . No drop-off, no waiting, just showroom results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => scrollTo("booking")}
                data-ocid="hero.book_now.button"
                size="lg"
                className="rounded-full bg-accent px-8 font-black uppercase tracking-widest text-primary-foreground hover:bg-accent/90"
              >
                Book Now
              </Button>
              <Button
                onClick={() => scrollTo("services")}
                data-ocid="hero.services.button"
                size="lg"
                variant="outline"
                className="rounded-full border-border/60 px-8 font-semibold uppercase tracking-widest text-foreground hover:border-accent/60 hover:text-accent"
              >
                View Services
              </Button>
            </div>
          </motion.div>

          {/* Car image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-2xl bg-accent/5 blur-3xl" />
            <img
              src="/assets/generated/hero-car.dim_1200x700.jpg"
              alt="Premium detailing showcase"
              className="relative z-10 w-full rounded-2xl object-cover shadow-2xl"
              style={{ maxHeight: 480 }}
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-accent/20 z-20" />
          </motion.div>
        </div>

        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-28 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              What We Offer
            </p>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-foreground lg:text-5xl">
              Detailing Packages
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                data-ocid={`services.item.${i + 1}`}
                className={`relative flex flex-col gap-5 rounded-2xl border bg-card p-8 ${
                  svc.featured
                    ? "border-accent/50 shadow-[0_0_40px_-8px_oklch(83_0.1_205_/_0.25)]"
                    : "border-border"
                }`}
              >
                {svc.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-black uppercase tracking-widest text-primary-foreground">
                      <Star className="h-3 w-3 fill-current" /> Most Popular
                    </span>
                  </div>
                )}
                <div>
                  <p className="font-display text-lg font-black uppercase tracking-widest text-foreground">
                    {svc.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {svc.note}
                  </p>
                </div>
                <div>
                  <span className="font-display text-5xl font-black text-foreground">
                    {svc.price}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {svc.description}
                </p>
                <p className="text-xs font-medium text-accent/80">
                  {svc.upcharge}
                </p>
                <Button
                  onClick={() => scrollTo("booking")}
                  data-ocid={`services.item.${i + 1}.button`}
                  className={`mt-auto rounded-full font-bold uppercase tracking-widest text-xs ${
                    svc.featured
                      ? "bg-accent text-primary-foreground hover:bg-accent/90"
                      : "border border-border bg-transparent text-foreground hover:border-accent/60 hover:text-accent"
                  }`}
                  variant={svc.featured ? "default" : "outline"}
                >
                  Book This Service
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADD-ONS ── */}
      <section
        id="addons"
        className="grain py-28 px-6"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, oklch(17 0.015 230 / 0.5) 0%, oklch(8 0.005 240) 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Customize Your Detail
            </p>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-foreground lg:text-5xl">
              Enhance Your Detail
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {ADDONS.map((addon, i) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                data-ocid={`addons.item.${i + 1}`}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition hover:border-accent/40"
              >
                <p className="text-sm font-bold uppercase tracking-wide text-foreground leading-snug">
                  {addon.name}
                </p>
                <p className="font-display text-xl font-black text-accent">
                  {addon.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIPS ── */}
      <section id="memberships" className="py-28 px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Save Every Month
            </p>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-foreground lg:text-5xl">
              Membership Plans
            </h2>
            <p className="mt-4 text-muted-foreground max-w-md mx-auto">
              Subscribe for exclusive pricing and priority scheduling. Cancel
              anytime.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MEMBERSHIPS.map((plan, i) => (
              <motion.div
                key={plan.tier}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                data-ocid={`memberships.item.${i + 1}`}
                className={`flex flex-col gap-6 rounded-2xl border bg-card p-8 ${plan.border}`}
              >
                <div>
                  <p
                    className={`font-display text-sm font-black uppercase tracking-[0.3em] ${plan.color}`}
                  >
                    {plan.tier}
                  </p>
                  <div className="mt-3 flex items-end gap-1">
                    <span className="font-display text-5xl font-black text-foreground">
                      {plan.price}
                    </span>
                    <span className="mb-1 text-sm text-muted-foreground">
                      /mo
                    </span>
                  </div>
                </div>
                <ul className="flex flex-col gap-3">
                  {plan.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <CheckCircle className="h-4 w-4 flex-shrink-0 text-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => scrollTo("booking")}
                  data-ocid={`memberships.item.${i + 1}.button`}
                  className="mt-auto rounded-full border border-border bg-transparent font-bold uppercase tracking-widest text-xs text-foreground hover:border-accent/60 hover:text-accent"
                  variant="outline"
                >
                  Get Started
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKING FORM ── */}
      <section
        id="booking"
        className="grain py-28 px-6"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, oklch(17 0.025 220 / 0.4) 0%, oklch(8 0.005 240) 70%)",
        }}
      >
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Ready to Shine?
            </p>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-foreground lg:text-5xl">
              Book Your Detail
            </h2>
            <p className="mt-4 text-muted-foreground">
              We'll confirm your appointment within 24 hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl border border-border bg-card p-8 lg:p-12"
            data-ocid="booking.panel"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-6 py-12 text-center"
                  data-ocid="booking.success_state"
                >
                  <div className="rounded-full bg-accent/10 p-5">
                    <CheckCircle className="h-12 w-12 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-black uppercase text-foreground">
                      Request Received!
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      Thanks for booking with Obsidian Auto Detail. We'll reach
                      out within 24 hours to confirm your appointment.
                    </p>
                  </div>
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="rounded-full bg-accent px-8 font-bold uppercase tracking-widest text-xs text-primary-foreground hover:bg-accent/90"
                  >
                    Book Another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                  data-ocid="booking.form"
                >
                  {/* Full Name */}
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="name"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="John Smith"
                      data-ocid="booking.name.input"
                      className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/50 focus:border-accent"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="phone"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="(518) 222-1945"
                      data-ocid="booking.phone.input"
                      className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/50 focus:border-accent"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="email"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="john@email.com"
                      data-ocid="booking.email.input"
                      className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/50 focus:border-accent"
                    />
                  </div>

                  {/* Address */}
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="address"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Address
                    </Label>
                    <Input
                      id="address"
                      required
                      value={formData.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      placeholder="123 Main St, Hudson Falls, NY"
                      data-ocid="booking.address.input"
                      className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/50 focus:border-accent"
                    />
                  </div>

                  {/* Vehicle Type */}
                  <div className="flex flex-col gap-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">
                      Vehicle Type
                    </Label>
                    <Select
                      required
                      value={formData.vehicleType}
                      onValueChange={(v) => handleChange("vehicleType", v)}
                    >
                      <SelectTrigger
                        data-ocid="booking.vehicle_type.select"
                        className="border-border bg-background/50 text-foreground"
                      >
                        <SelectValue placeholder="Select vehicle type" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="sedan">Sedan</SelectItem>
                        <SelectItem value="suv">SUV</SelectItem>
                        <SelectItem value="fullsize">Full-size</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Service */}
                  <div className="flex flex-col gap-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">
                      Service
                    </Label>
                    <Select
                      required
                      value={formData.service}
                      onValueChange={(v) => handleChange("service", v)}
                    >
                      <SelectTrigger
                        data-ocid="booking.service.select"
                        className="border-border bg-background/50 text-foreground"
                      >
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="express-wash">
                          Express Wash — $40+
                        </SelectItem>
                        <SelectItem value="standard-detail">
                          Standard Detail — $80+
                        </SelectItem>
                        <SelectItem value="premium-detail">
                          Premium Detail — $175+
                        </SelectItem>
                        <SelectItem value="pet-hair">
                          Add-On: Pet Hair Removal
                        </SelectItem>
                        <SelectItem value="stain-treatment">
                          Add-On: Stain Treatment
                        </SelectItem>
                        <SelectItem value="engine-bay">
                          Add-On: Engine Bay Detail
                        </SelectItem>
                        <SelectItem value="headlights">
                          Add-On: Headlight Restoration
                        </SelectItem>
                        <SelectItem value="odor">
                          Add-On: Odor Elimination
                        </SelectItem>
                        <SelectItem value="clay-bar">
                          Add-On: Clay Bar Exterior
                        </SelectItem>
                        <SelectItem value="wheel-sealant">
                          Add-On: Wheel & Tire Sealant
                        </SelectItem>
                        <SelectItem value="bronze">
                          Membership: Bronze $75/mo
                        </SelectItem>
                        <SelectItem value="silver">
                          Membership: Silver $99/mo
                        </SelectItem>
                        <SelectItem value="gold">
                          Membership: Gold $199/mo
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date */}
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="date"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Preferred Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      data-ocid="booking.date.input"
                      className="border-border bg-background/50 text-foreground focus:border-accent [color-scheme:dark]"
                    />
                  </div>

                  {/* Time */}
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="time"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Preferred Time
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      required
                      value={formData.time}
                      onChange={(e) => handleChange("time", e.target.value)}
                      data-ocid="booking.time.input"
                      className="border-border bg-background/50 text-foreground focus:border-accent [color-scheme:dark]"
                    />
                  </div>

                  {/* Notes */}
                  <div className="col-span-1 flex flex-col gap-2 sm:col-span-2">
                    <Label
                      htmlFor="notes"
                      className="text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Additional Notes
                    </Label>
                    <Textarea
                      id="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => handleChange("notes", e.target.value)}
                      placeholder="Any special requests, vehicle details, or access instructions..."
                      data-ocid="booking.notes.textarea"
                      className="border-border bg-background/50 text-foreground placeholder:text-muted-foreground/50 focus:border-accent resize-none"
                    />
                  </div>

                  {/* Error message */}
                  {submitError && (
                    <div
                      className="col-span-1 sm:col-span-2 flex items-center gap-3 rounded-xl border border-red-800/40 bg-red-950/30 px-4 py-3 text-sm text-red-400"
                      data-ocid="booking.error_state"
                    >
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      {submitError}
                    </div>
                  )}

                  {/* Submit */}
                  <div className="col-span-1 sm:col-span-2">
                    <Button
                      type="submit"
                      disabled={submitting}
                      data-ocid="booking.submit_button"
                      size="lg"
                      className="w-full rounded-full bg-accent font-black uppercase tracking-widest text-sm text-primary-foreground hover:bg-accent/90 disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        "Book My Detail"
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border/50 bg-background px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="font-display text-xl font-black uppercase tracking-widest text-foreground">
                Obsidian Auto Detail
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Hudson Falls, NY
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="tel:+15182221945"
                className="flex items-center gap-2 text-sm text-muted-foreground transition hover:text-accent"
              >
                <Phone className="h-4 w-4" />
                518-222-1945
              </a>
              <a
                href="https://instagram.com/obsidianautodetail_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition hover:text-accent"
              >
                <Instagram className="h-4 w-4" />
                @obsidianautodetail_
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-border/30 pt-6 text-center">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Obsidian Auto Detail. All rights
              reserved. ·{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition"
              >
                Built with ♥ using caffeine.ai
              </a>
            </p>
            <p className="mt-2">
              <button
                type="button"
                onClick={() => setView("admin")}
                data-ocid="admin.open_modal_button"
                className="text-xs text-muted-foreground/30 hover:text-muted-foreground/60 transition"
              >
                Admin
              </button>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
