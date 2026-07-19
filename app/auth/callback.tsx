import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import * as Linking from "expo-linking";

import { colors } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

/**
 * Deep-link landing route for OAuth returns (hotdev://auth/callback).
 * Session exchange is primarily handled in lib/google-auth.ts via openAuthSessionAsync.
 */
export default function AuthCallbackScreen() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function complete() {
      const url = await Linking.getInitialURL();
      if (url) {
        const parsed = Linking.parse(url);
        const code =
          typeof parsed.queryParams?.code === "string"
            ? parsed.queryParams.code
            : null;
        if (code) {
          await supabase.auth.exchangeCodeForSession(code);
        }
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!mounted) return;
      setAuthed(Boolean(session));
      setReady(true);
    }

    complete();
    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return <Redirect href={authed ? "/(app)" : "/(auth)/login"} />;
}
