import { createClient } from "@supabase/supabase-js";

// Read-only Supabase client for the website.
// Uses the public anon key — safe to expose because RLS only allows SELECT
// (see supabase/schema.sql). All writes happen in the Supabase dashboard.
//
// Returns null when env vars are missing, which lets lib/products.js fall back
// to its embedded SEED data so the site still builds and runs before setup.

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  url && anonKey
    ? createClient(url, anonKey, { auth: { persistSession: false } })
    : null;
