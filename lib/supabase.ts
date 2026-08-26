import { createClient } from "@supabase/supabase-js";

// Browser client using the public (publishable) key — safe to expose.
// The secret key must NEVER be used in frontend code.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);