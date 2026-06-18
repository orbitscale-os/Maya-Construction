import { createFileRoute } from "@tanstack/react-router";
import residentialImg from "@/assets/project-residential.jpg";
import commercialImg from "@/assets/project-commercial.jpg";
import renovationImg from "@/assets/project-renovation.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Maya Construction" },
      { name: "description", content: "A selection of recent residential, commercial, and renovation projects by Maya Construction." },
      { property: "og:title", content: "Projects — Maya Construction" },
      { property: "og:description", content: "Recent residential, commercial, and renovation projects." },
      { property: "og:image", content: residentialImg },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

const projects = [
  { img: residentialImg, tag: "Residential", title: "Westhill Modern", text: "4-bedroom contemporary build with rooftop terrace." },
  { img: commercialImg, tag: "Commercial", title: "Harbor Office Tower", text: "12-story Class-A tenant fit-out across 6 floors." },
  { img: renovationImg, tag: "Renovation", title: "Maple Lane Kitchen", text: "Full kitchen + dining remodel, completed in 6 weeks." },
  { img: residentialImg, tag: "Residential", title: "Lakeshore Retreat", text: "Hillside lakefront home with custom millwork." },
  { img: commercialImg, tag: "Commercial", title: "Atlas Coworking", text: "Adaptive reuse of a 1920s warehouse." },
  { img: renovationImg, tag: "Renovation", title: "Briarwood Whole-Home", text: "1940s Tudor restoration with modern systems." },
];

function ProjectsPage() {
  return (
    <>
      <section className="container-tight py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Projects</p>
        <h1 className="mt-3 font-display text-5xl font-bold sm:text-6xl">Selected work.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/70">
          Every project starts with listening and ends with a handshake.
        </p>
      </section>

      <section className="container-tight grid gap-8 pb-24 md:grid-cols-2">
        {projects.map((p, i) => (
          <article
            key={i}
            className="group overflow-hidden rounded-3xl bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.tag}</p>
              <h2 className="mt-1 text-xl font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm text-foreground/70">{p.text}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
