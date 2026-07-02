import { createClient } from "@supabase/supabase-js";

// Populate these in a .env file (see .env.example) — never commit real keys.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

/**
 * Sends a contact submission from the spatial 3D form to a
 * Supabase table called "messages" with columns:
 * id (uuid, default gen_random_uuid), name (text), contact (text),
 * message (text), created_at (timestamptz, default now()).
 */
export async function submitContactForm({ name, contact, message }) {
  if (!supabase) {
    console.warn(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to a .env file."
    );
    return { ok: false, error: "not_configured" };
  }

  const { error } = await supabase
    .from("messages")
    .insert([{ name, contact, message }]);

  if (error) {
    console.error("Supabase insert failed:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true };
}
