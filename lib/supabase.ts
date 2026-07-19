import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

import { getPublicSupabaseAnonKey, getPublicSupabaseUrl } from "@/lib/env";

export const supabase = createClient(
  getPublicSupabaseUrl(),
  getPublicSupabaseAnonKey(),
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
