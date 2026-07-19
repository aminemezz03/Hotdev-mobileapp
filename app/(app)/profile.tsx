import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { Button, Card, Screen, Subtitle, Title } from "@/components/ui";
import { colors } from "@/constants/theme";
import { useAuth } from "@/lib/auth-context";

export default function ProfileScreen() {
  const { profile, user, signOut } = useAuth();

  async function onSignOut() {
    await signOut();
    router.replace("/(auth)/login");
  }

  return (
    <Screen style={styles.screen}>
      <Title>Profile</Title>
      <Subtitle>Your HotDev account details and session controls.</Subtitle>

      <Card style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(profile?.fullName || "HD")
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase() ?? "")
              .join("") || "HD"}
          </Text>
        </View>
        <Text style={styles.name}>{profile?.fullName || "HotDev user"}</Text>
        <Text style={styles.email}>{profile?.email || user?.email}</Text>
        <View style={styles.rolePill}>
          <Text style={styles.roleText}>{profile?.role ?? "candidate"}</Text>
        </View>
      </Card>

      <Button label="Sign out" variant="secondary" onPress={onSignOut} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingTop: 56,
    gap: 16,
  },
  card: {
    alignItems: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "800",
  },
  name: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "700",
  },
  email: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 14,
  },
  rolePill: {
    marginTop: 14,
    backgroundColor: colors.soft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  roleText: {
    color: colors.primary,
    fontWeight: "700",
    textTransform: "capitalize",
    fontSize: 12,
  },
});
