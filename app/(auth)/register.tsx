import { Link, Redirect, router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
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

export default function RegisterScreen() {
  const { session } = useAuth();
  const [role, setRole] = useState<"candidate" | "company">("candidate");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  if (session) {
    return <Redirect href="/(app)" />;
  }

  async function onRegister() {
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      if (fullName.trim().length < 1) {
        setError("Full name is required.");
        return;
      }
      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            role,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (!data.session) {
        setInfo("Account created. Confirm your email, then sign in.");
        return;
      }

      router.replace("/(app)");
    } catch {
      setError("Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function onGoogleRegister() {
    setError(null);
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      router.replace("/(app)");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to start Google sign-in.";
      if (!message.toLowerCase().includes("cancel")) {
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
          <Title>Create account</Title>
          <Subtitle>
            Join as a candidate or company and let HotDev push the right
            opportunities.
          </Subtitle>

          <Card style={styles.card}>
            {error ? <AlertBox message={error} /> : null}
            {info ? <AlertBox message={info} tone="info" /> : null}

            <Label>I am registering as</Label>
            <View style={styles.roleRow}>
              {(["candidate", "company"] as const).map((option) => {
                const active = role === option;
                return (
                  <Pressable
                    key={option}
                    onPress={() => setRole(option)}
                    style={[styles.roleChip, active && styles.roleChipActive]}
                  >
                    <Text
                      style={[
                        styles.roleChipText,
                        active && styles.roleChipTextActive,
                      ]}
                    >
                      {option === "candidate" ? "Candidate" : "Company"}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Button
              label={googleLoading ? "Opening Google…" : "Sign up with Google"}
              variant="secondary"
              loading={googleLoading}
              onPress={onGoogleRegister}
            />

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or email</Text>
              <View style={styles.divider} />
            </View>

            <Label>Full name</Label>
            <Field
              autoComplete="name"
              placeholder="Ada Lovelace"
              value={fullName}
              onChangeText={setFullName}
            />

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
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChangeText={setPassword}
            />

            <Button
              label={loading ? "Creating account…" : "Create HotDev account"}
              loading={loading}
              onPress={onRegister}
            />
          </Card>

          <Text style={styles.footer}>
            Already registered?{" "}
            <Link href="/(auth)/login" style={styles.footerLink}>
              Sign in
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
  roleRow: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: colors.soft,
    borderRadius: 16,
    padding: 4,
    marginBottom: 16,
  },
  roleChip: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  roleChipActive: {
    backgroundColor: colors.white,
  },
  roleChipText: {
    color: colors.muted,
    fontWeight: "600",
  },
  roleChipTextActive: {
    color: colors.primary,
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
