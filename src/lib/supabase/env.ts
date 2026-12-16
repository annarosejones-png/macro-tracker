// Public Supabase config. These are safe to expose to the browser:
// the publishable key (sb_publishable_...) only grants what RLS allows.
// Never put a secret key (sb_secret_...) behind a NEXT_PUBLIC_ variable.
export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. " +
        "Set them in Vercel (Supabase integration) or in .env.local for local dev.",
    );
  }

  return { url, publishableKey };
}
