import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Users, Leaf } from "lucide-react";
import teamImg from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Maya Construction" },
      { name: "description", content: "Family-run for 22 years. Learn how Maya Construction builds with care, craft, and clear communication." },
      { property: "og:title", content: "About — Maya Construction" },
      { property: "og:description", content: "Family-run construction with 22 years building trust." },
      { property: "og:image", content: teamImg },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="container-tight grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">About</p>
          <h1 className="mt-3 font-display text-5xl font-bold sm:text-6xl">
            Family-run. Job-site proud.
          </h1>
          <p className="mt-5 text-lg text-foreground/75">
            Maya Construction started in 2003 with a single pickup truck and a
            promise to leave every job site cleaner than we found it. Two
            decades later, the promise hasn't changed — only the size of the
            crew.
          </p>
          <p className="mt-4 text-foreground/75">
            We work from one principle: build only what we'd be happy to live
            in. That's why our clients invite us back, again and again.
          </p>
          <Link to="/book" className="btn-hero btn-hero-hover mt-8">
            Meet the team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-hidden rounded-[2rem] shadow-glow">
          <img src={teamImg} alt="Maya Construction team" width={1200} height={900} className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="container-tight grid gap-6 pb-24 md:grid-cols-3">
        {[
          { icon: Award, title: "Licensed & Insured", text: "Fully bonded with $5M liability." },
          { icon: Users, title: "In-house Crew", text: "Lead carpenters on staff — not subcontracted strangers." },
          { icon: Leaf, title: "Low-impact Builds", text: "Material reuse and recycling on every project." },
        ].map((b) => (
          <div key={b.title} className="rounded-3xl border border-border/60 bg-card p-7">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gradient-warm)]">
              <b.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
            <p className="mt-1 text-sm text-foreground/70">{b.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}
