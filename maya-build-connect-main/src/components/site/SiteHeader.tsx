import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, HardHat } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`container-tight flex items-center justify-between rounded-full px-4 py-3 transition-all duration-500 ${
          scrolled ? "glass-card shadow-soft" : "bg-transparent"
        }`}
      >
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--gradient-cool)] text-primary-foreground">
            <HardHat className="h-5 w-5" />
          </span>
          <span>Maya Construction</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "bg-secondary text-foreground" }}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition hover:bg-secondary hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/book" className="btn-hero btn-hero-hover text-sm">
            Book a consult
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full bg-secondary md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="container-tight mt-2 md:hidden">
          <div className="glass-card animate-reveal flex flex-col gap-1 rounded-3xl p-3 shadow-soft">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "bg-secondary" }}
                className="rounded-2xl px-4 py-3 text-base font-medium text-foreground/90 hover:bg-secondary"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setOpen(false)}
              className="btn-hero btn-hero-hover mt-2 text-sm"
            >
              Book a consult
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
