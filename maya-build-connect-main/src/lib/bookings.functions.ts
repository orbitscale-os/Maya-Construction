import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

const bookingSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(200),
  phone: z.string().min(5).max(30),
  service_type: z.string().min(2).max(80),
  project_address: z.string().max(300).optional().or(z.literal("")),
  preferred_date: z.string().optional().or(z.literal("")),
  budget_range: z.string().max(80).optional().or(z.literal("")),
  message: z.string().max(2000).optional().or(z.literal("")),
});

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => bookingSchema.parse(data))
  .handler(async ({ data }) => {
    const url = process.env.SUPABASE_URL!;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY!;
    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase.from("bookings").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      service_type: data.service_type,
      project_address: data.project_address || null,
      preferred_date: data.preferred_date || null,
      budget_range: data.budget_range || null,
      message: data.message || null,
    });

    if (error) {
      console.error("Booking insert failed", error);
      throw new Error("Could not save booking. Please try again.");
    }
    return { ok: true as const };
  });
