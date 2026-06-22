import { createBrowserClient as createSupabaseBrowserClient } from "@supabase/ssr";
import { getPublicSupabaseConfig } from "./config";

let client: ReturnType<typeof createSupabaseBrowserClient> | null = null;

export function createBrowserClient() {
  const { url, key, isValid } = getPublicSupabaseConfig();

  if (!isValid) {
    throw new Error(
      "Supabase no configurado. Revisa NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local y reinicia el servidor.",
    );
  }

  if (!client) {
    client = createSupabaseBrowserClient(url, key);
  }

  return client;
}
