import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { createBooking } from "@/lib/bookings.functions";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Consultation — Maya Construction" },
      {
        name: "description",
        content:
          "Schedule a free on-site consultation with Maya Construction. Quick form, fast response.",
      },
      { property: "og:title", content: "Book a Consultation — Maya Construction" },
      { property: "og:description", content: "Free on-site consultations for your construction project." },
      { property: "og:url", content: "/book" },
    ],
    links: [{ rel: "canonical", href: "/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  const create = useServerFn(createBooking);
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  type BookingInput = {
    name: string;
    email: string;
    phone: string;
    service_type: string;
    project_address?: string;
    preferred_date?: string;
    budget_range?: string;
    message?: string;
  };

  const mutation = useMutation({
    mutationFn: (data: BookingInput) => create({ data }),
    onSuccess: () => {
      setDone(true);
      toast.success("Booking received — we'll be in touch within 24 hours.");
    },
    onError: (e: Error) => {
      toast.error(e.message || "Something went wrong. Try again.");
    },
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    mutation.mutate({
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      service_type: String(fd.get("service_type") || ""),
      project_address: String(fd.get("project_address") || ""),
      preferred_date: String(fd.get("preferred_date") || ""),
      budget_range: String(fd.get("budget_range") || ""),
      message: String(fd.get("message") || ""),
    });
  };

  if (done) {
    return (
      <section className="container-tight grid min-h-[60vh] place-items-center py-20">
        <div className="max-w-md rounded-3xl bg-[var(--gradient-warm)] p-10 text-center shadow-glow">
          <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
          <h1 className="mt-4 font-display text-3xl font-bold">Booking received!</h1>
          <p className="mt-3 text-foreground/70">
            Thank you. We'll review your project and reach out within 24 hours
            to schedule the consult.
          </p>
          <button
            onClick={() => navigate({ to: "/" })}
            className="btn-hero btn-hero-hover mt-6"
          >
            Back to home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container-tight py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Book</p>
        <h1 className="mt-3 font-display text-5xl font-bold sm:text-6xl">
          Free consultation.
        </h1>
        <p className="mt-5 text-lg text-foreground/70">
          Tell us about your project. We respond within one business day.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mx-auto mt-12 grid max-w-2xl gap-5 rounded-[2rem] border border-border/60 bg-card p-8 shadow-soft sm:p-10"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="name" required placeholder="Jane Doe" />
          <Field label="Email" name="email" type="email" required placeholder="jane@example.com" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Phone" name="phone" type="tel" required placeholder="(555) 123 4567" />
          <Select label="Service" name="service_type" required>
            <option value="">Select…</option>
            <option>Custom Home</option>
            <option>Commercial</option>
            <option>Renovation</option>
            <option>Addition / ADU</option>
            <option>Landscaping</option>
            <option>Other</option>
          </Select>
        </div>
        <Field label="Project address" name="project_address" placeholder="Street, City" />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Preferred date" name="preferred_date" type="date" />
          <Select label="Budget range" name="budget_range">
            <option value="">Select…</option>
            <option>Under $50k</option>
            <option>$50k – $150k</option>
            <option>$150k – $500k</option>
            <option>$500k – $1M</option>
            <option>$1M+</option>
          </Select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Tell us about the project</label>
          <textarea
            name="message"
            rows={5}
            placeholder="Scope, timeline, anything we should know…"
            className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
          />
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="btn-hero btn-hero-hover mt-2 justify-center"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
            </>
          ) : (
            "Submit booking"
          )}
        </button>
        <p className="text-center text-xs text-foreground/55">
          We'll only use your info to respond to this inquiry.
        </p>
      </form>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">
        {label}{required && <span className="text-primary"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
      />
    </div>
  );
}

function Select({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">
        {label}{required && <span className="text-primary"> *</span>}
      </label>
      <select
        name={name}
        required={required}
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
      >
        {children}
      </select>
    </div>
  );
}
