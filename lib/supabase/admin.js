import { createClient } from "@supabase/supabase-js";

// SERVER-ONLY Supabase client using the service-role key. This key bypasses
// Row Level Security, so it must never reach the browser. Only import this
// from server code (route handlers / server actions) — never from a
// "use client" component.
//
// Returns null when the service-role key isn't configured yet, so callers can
// degrade gracefully during setup.

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabaseAdmin =
  url && serviceKey
    ? createClient(url, serviceKey, { auth: { persistSession: false } })
    : null;
