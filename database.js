const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

// ==========================================================
// SUPABASE DATABASE CONFIGURATION
// ----------------------------------------------------------
// Paste your Supabase Project URL and Publishable Key below
// (or, recommended for GitHub/Render, set them in `.env`):
//
//   SUPABASE_URL=https://your-project-ref.supabase.co
//   SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
//
// Security note: Because server.js accesses the `users` table
// (including password hashes), prefer setting a server-only
// `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`) in
// your `.env` / Render environment variables with RLS enabled.
// If provided, it is used automatically instead of the
// publishable key.
// ==========================================================

const SUPABASE_URL =
    process.env.SUPABASE_URL ||
    "https://skayrruaqsuugehczpub.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    "sb_publishable_s4D2T9UMIPHNUnWMg_ItjQ_9chyBKDz";

const SUPABASE_KEY =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    SUPABASE_PUBLISHABLE_KEY;

function isValidUrl(value) {
    return typeof value === "string" && /^https?:\/\//i.test(value.trim());
}

function isValidKey(value) {
    return (
        typeof value === "string" &&
        value.trim().length > 0 &&
        !value.startsWith("YOUR_SUPABASE_")
    );
}

const isSupabaseConfigured = isValidUrl(SUPABASE_URL) && isValidKey(SUPABASE_KEY);

const supabase = isSupabaseConfigured
    ? createClient(SUPABASE_URL.trim(), SUPABASE_KEY.trim(), {
          auth: {
              persistSession: false,
              autoRefreshToken: false
          }
      })
    : null;

function assertSupabaseConfigured() {
    if (!supabase) {
        const err = new Error(
            "Supabase is not configured. Add your Project URL and Publishable Key (or Secret Key) in database.js or .env."
        );
        err.status = 503;
        throw err;
    }
    return supabase;
}

module.exports = {
    supabase,
    isSupabaseConfigured,
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    assertSupabaseConfigured
};
