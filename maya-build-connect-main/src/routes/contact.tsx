import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Maya Construction" },
      { name: "description", content: "Get in touch with Maya Construction. Phone, email, and visit our office." },
      { property: "og:title", content: "Contact — Maya Construction" },
      { property: "og:description", content: "Reach the Maya Construction team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="container-tight py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Contact</p>
        <h1 className="mt-3 font-display text-5xl font-bold sm:text-6xl">Let's talk.</h1>
        <p className="mt-5 text-lg text-foreground/70">
          For project inquiries please use the booking form — it's the fastest way to a quote.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
        {[
          { icon: Phone, label: "Phone", value: "+1 (555) 010-2024", href: "tel:+15550102024" },
          { icon: Mail, label: "Email", value: "hello@mayaconstruction.com", href: "mailto:hello@mayaconstruction.com" },
          { icon: MapPin, label: "Office", value: "142 Oak Avenue, Suite 200", href: null },
        ].map((c) => (
          <div key={c.label} className="rounded-3xl border border-border/60 bg-card p-7 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gradient-cool)]">
              <c.icon className="h-6 w-6" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-foreground/60">{c.label}</p>
            {c.href ? (
              <a href={c.href} className="mt-1 block font-semibold hover:underline">{c.value}</a>
            ) : (
              <p className="mt-1 font-semibold">{c.value}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-3xl rounded-[2rem] bg-[var(--gradient-warm)] p-10 text-center">
        <h2 className="font-display text-3xl font-bold">Got a project in mind?</h2>
        <p className="mt-2 text-foreground/70">Book a free consultation and we'll come measure.</p>
        <Link to="/book" className="btn-hero btn-hero-hover mt-6">
          Book a consult <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
