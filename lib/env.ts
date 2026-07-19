export function getPublicSupabaseUrl(): string {
  const value = process.env.EXPO_PUBLIC_SUPABASE_URL;
  if (!value || value.startsWith("your_")) {
    throw new Error(
      "Missing EXPO_PUBLIC_SUPABASE_URL. Copy mobileapp/.env.example to .env and configure it.",
    );
  }
  return value;
}

export function getPublicSupabaseAnonKey(): string {
  const value = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  if (!value || value.startsWith("your_")) {
    throw new Error(
      "Missing EXPO_PUBLIC_SUPABASE_ANON_KEY. Copy mobileapp/.env.example to .env and configure it.",
    );
  }
  return value;
}
