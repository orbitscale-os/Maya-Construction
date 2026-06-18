import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ShieldCheck, Hammer, Ruler, Sparkles, Star } from "lucide-react";
import heroImg from "@/assets/hero-construction.jpg";
import residentialImg from "@/assets/project-residential.jpg";
import commercialImg from "@/assets/project-commercial.jpg";
import renovationImg from "@/assets/project-renovation.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maya Construction — Builders You Can Trust" },
      {
        name: "description",
        content:
          "Maya Construction builds homes, offices and renovations with craftsmanship, on time and on budget. Book a free consultation.",
      },
      { property: "og:title", content: "Maya Construction — Builders You Can Trust" },
      {
        property: "og:description",
        content:
          "Residential, commercial and renovation construction. Book a free on-site consultation.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const VIDEO_SRC =
  "https://cdn.coverr.co/videos/coverr-construction-of-a-skyscraper-7896/1080p.mp4";

function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onCanPlay = () => setVideoReady(true);
    v.addEventListener("canplay", onCanPlay);
    v.play().catch(() => {});
    return () => v.removeEventListener("canplay", onCanPlay);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative -mt-20 flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Maya Construction job site"
            width={1920}
            height={1080}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 animate-pan ${
              videoReady ? "opacity-0" : "opacity-100"
            }`}
          />
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
            src={VIDEO_SRC}
            poster={heroImg}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-[var(--gradient-hero)] opacity-75" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>

        <div className="container-tight relative z-10 grid gap-10 py-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="animate-reveal">
            <span className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground/80">
              <Sparkles className="h-3.5 w-3.5" /> 22 years of building trust
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              We build the places
              <br />
              <span className="text-shimmer">your life happens in.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/75">
              From custom homes to commercial fit-outs and full renovations,
              Maya Construction delivers craftsmanship on time, on budget, and
              built to last.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="btn-hero btn-hero-hover">
                Book a free consult <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-full border border-foreground/20 bg-white/60 px-7 py-[15px] text-sm font-semibold backdrop-blur-md transition hover:bg-white"
              >
                See our work
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[
                ["320+", "Projects delivered"],
                ["22 yrs", "On the tools"],
                ["98%", "Repeat clients"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-bold">{n}</dt>
                  <dd className="text-xs uppercase tracking-wider text-foreground/60">
                    {l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden lg:block">
            <div className="animate-float glass-card rounded-3xl p-6 shadow-glow">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full border-2 border-white bg-[var(--gradient-cool)]"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-foreground/60">4.9 / 5 from 180+ reviews</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                “Maya rebuilt our kitchen and back porch — finished a week early
                and the craftsmanship is exceptional.”
              </p>
              <p className="mt-2 text-xs font-semibold text-foreground/60">
                — Lena R., homeowner
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="container-tight py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              What we do
            </p>
            <h2 className="mt-2 max-w-2xl text-4xl font-bold sm:text-5xl">
              Three teams. One standard of finish.
            </h2>
          </div>
          <Link to="/services" className="hidden text-sm font-semibold underline sm:inline">
            All services →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Hammer, title: "Custom Homes", text: "Ground-up builds, additions and ADUs designed for how you live." },
            { icon: Ruler, title: "Commercial Fit-out", text: "Offices, retail and hospitality completed without disrupting business." },
            { icon: ShieldCheck, title: "Renovations", text: "Kitchens, baths and whole-home remodels with a clean job site every day." },
          ].map((s) => (
            <article
              key={s.title}
              className="group rounded-3xl border border-border/60 bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gradient-warm)]">
                <s.icon className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{s.text}</p>
              <Link
                to="/services"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-[var(--gradient-warm)] py-24">
        <div className="container-tight">
          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Recent work
            </p>
            <h2 className="mt-2 text-4xl font-bold sm:text-5xl">
              Built to be lived in & shown off.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { img: residentialImg, tag: "Residential", title: "Westhill Modern" },
              { img: commercialImg, tag: "Commercial", title: "Harbor Office Tower" },
              { img: renovationImg, tag: "Renovation", title: "Maple Lane Kitchen" },
            ].map((p) => (
              <Link
                key={p.title}
                to="/projects"
                className="group block overflow-hidden rounded-3xl bg-card shadow-soft"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {p.tag}
                    </p>
                    <h3 className="mt-1 font-semibold">{p.title}</h3>
                  </div>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-tight py-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-[var(--gradient-cool)] p-12 text-center shadow-glow sm:p-16">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-3xl" />
          <div className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-white/30 blur-3xl" />
          <h2 className="relative font-display text-4xl font-bold sm:text-5xl">
            Ready to start building?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-foreground/80">
            Tell us about your project and we'll come measure, listen, and quote — at no cost.
          </p>
          <Link
            to="/book"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background transition hover:scale-[1.02]"
          >
            Book your consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
