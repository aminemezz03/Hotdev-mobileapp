import { Link, Redirect, router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  AlertBox,
  BrandMark,
  Button,
  Card,
  Field,
  Label,
  Screen,
  Subtitle,
  Title,
} from "@/components/ui";
import { colors } from "@/constants/theme";
import { useAuth } from "@/lib/auth-context";
import { signInWithGoogle } from "@/lib/google-auth";
import { supabase } from "@/lib/supabase";

export default function LoginScreen() {
  const { session } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  if (session) {
    return <Redirect href="/(app)" />;
  }

  async function onEmailLogin() {
    setError(null);
    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (signInError) {
        setError(
          signInError.message.includes("Email not confirmed")
            ? "Please confirm your email before signing in."
            : "Invalid email or password.",
        );
        return;
      }
      router.replace("/(app)");
    } catch {
      setError("Unable to sign in. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function onGoogleLogin() {
    setError(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      router.replace("/(app)");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to start Google sign-in.";
      if (message.toLowerCase().includes("cancel")) {
        setError(null);
      } else {
        setError(message);
      }
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <BrandMark />
          <Text style={styles.eyebrow}>Welcome</Text>
          <Title>Sign in</Title>
          <Subtitle>
            Access your HotDev workspace and pick up where matching left off.
          </Subtitle>

          <Card style={styles.card}>
            {error ? <AlertBox message={error} /> : null}

            <Button
              label={googleLoading ? "Opening Google…" : "Continue with Google"}
              variant="secondary"
              loading={googleLoading}
              onPress={onGoogleLogin}
            />

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or email</Text>
              <View style={styles.divider} />
            </View>

            <Label>Email</Label>
            <Field
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder="you@company.com"
              value={email}
              onChangeText={setEmail}
            />

            <Label>Password</Label>
            <Field
              secureTextEntry
              autoComplete="password"
              placeholder="At least 8 characters"
              value={password}
              onChangeText={setPassword}
            />

            <Button
              label={loading ? "Signing in…" : "Sign in to HotDev"}
              loading={loading}
              onPress={onEmailLogin}
            />
          </Card>

          <Text style={styles.footer}>
            No account yet?{" "}
            <Link href="/(auth)/register" style={styles.footerLink}>
              Create one
            </Link>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 24,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  card: {
    marginTop: 24,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 18,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  footer: {
    marginTop: 20,
    textAlign: "center",
    color: colors.muted,
    fontSize: 14,
  },
  footerLink: {
    color: colors.primary,
    fontWeight: "700",
  },
});
