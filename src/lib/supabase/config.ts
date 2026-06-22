const PLACEHOLDER = "TU_PROYECTO";

export function getPublicSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  const isValid =
    url.length > 0 &&
    key.length > 0 &&
    !url.includes(PLACEHOLDER);

  return { url, key, isValid };
}

function getEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value || value.includes(PLACEHOLDER)) {
    throw new Error(
      `Configura ${name} en .env.local con los datos de tu proyecto Supabase.`,
    );
  }
  return value;
}

export function getSupabaseUrl() {
  return getEnv("NEXT_PUBLIC_SUPABASE_URL");
}

export function getSupabasePublishableKey() {
  return getEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
}

export function getSupabaseSecretKey() {
  return getEnv("SUPABASE_SECRET_KEY");
}

export function isSupabaseConfigured(): boolean {
  return getPublicSupabaseConfig().isValid && !!process.env.SUPABASE_SECRET_KEY?.trim();
}
