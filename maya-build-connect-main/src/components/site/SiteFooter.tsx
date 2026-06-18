import { Link } from "@tanstack/react-router";
import { HardHat, Mail, Phone, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-[var(--gradient-warm)]">
      <div className="container-tight grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--gradient-cool)] text-primary-foreground">
              <HardHat className="h-5 w-5" />
            </span>
            Maya Construction
          </div>
          <p className="mt-3 max-w-md text-sm text-foreground/70">
            Building dependable homes, offices and renovations across the region — on time,
            on budget, and crafted to last generations.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground/60">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:underline">Services</Link></li>
            <li><Link to="/projects" className="hover:underline">Projects</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/book" className="hover:underline">Book a consult</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground/60">
            Contact
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (555) 010-2024</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@mayaconstruction.com</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 142 Oak Avenue, Suite 200</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-tight flex flex-col items-center justify-between gap-2 py-5 text-xs text-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Maya Construction. All rights reserved.</p>
          <p>Licensed · Bonded · Insured</p>
        </div>
      </div>
    </footer>
  );
}
