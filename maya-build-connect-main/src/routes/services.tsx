import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, Building2, Wrench, PaintRoller, TreePine, HardHat, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Maya Construction" },
      {
        name: "description",
        content:
          "Custom homes, commercial builds, renovations, additions, landscaping and project management by Maya Construction.",
      },
      { property: "og:title", content: "Services — Maya Construction" },
      { property: "og:description", content: "Full-service construction across residential and commercial." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Home, title: "Custom Homes", text: "Ground-up custom residential design-build with your architect or ours." },
  { icon: Building2, title: "Commercial", text: "Office fit-outs, retail, restaurants and tenant improvements." },
  { icon: Wrench, title: "Renovations", text: "Kitchens, bathrooms and whole-home remodels finished cleanly." },
  { icon: PaintRoller, title: "Additions & ADUs", text: "Second stories, in-laws and accessory dwelling units." },
  { icon: TreePine, title: "Landscaping", text: "Outdoor living: decks, patios, retaining walls, hardscape." },
  { icon: HardHat, title: "Project Management", text: "Permits, scheduling and trade coordination for your own design." },
];

function ServicesPage() {
  return (
    <>
      <section className="container-tight py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Services</p>
        <h1 className="mt-3 font-display text-5xl font-bold sm:text-6xl">Everything we build.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/70">
          One trusted team across every phase — from sketch to final walkthrough.
        </p>
      </section>

      <section className="container-tight pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-3xl border border-border/60 bg-card p-7 transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gradient-cool)]">
                <s.icon className="h-6 w-6 text-foreground" />
              </div>
              <h2 className="mt-5 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm text-foreground/70">{s.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[var(--gradient-warm)] p-10 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-bold">Not sure which fits?</h3>
            <p className="mt-1 text-sm text-foreground/70">We'll scope it on a 30-minute call.</p>
          </div>
          <Link to="/book" className="btn-hero btn-hero-hover">
            Book a consult <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
