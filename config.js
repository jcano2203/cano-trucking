// ============================================================================
// Cano's Trucking: config.js
// The two Supabase values below are MEANT to be public (they ship inside every
// website that uses Supabase). Safety comes from Row Level Security: only the
// logged-in owner can read or change records.
// NEVER put the Supabase "secret" / "service_role" key here or anywhere in this repo.
// Leave SUPABASE_URL empty to run in demo mode (sample data, saved in this browser).
// ============================================================================
window.CANO_CONFIG = {
  SUPABASE_URL: "https://kizybjvqeewezyzaydsb.supabase.co",
  SUPABASE_KEY: "sb_publishable__HxgCdbmnuf-ALfPD29agw_b0hz0e3O", // publishable key (public by design)
  // Optional: a Make webhook that reads a photo with Claude and returns JSON.
  SCAN_WEBHOOK: "",
};
