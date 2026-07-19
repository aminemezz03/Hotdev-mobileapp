import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card, Screen, Subtitle, Title } from "@/components/ui";
import { colors } from "@/constants/theme";
import { useAuth } from "@/lib/auth-context";

const STATUS_STYLES = {
  pending: { bg: "#FFFBEB", text: "#B45309", label: "Pending" },
  review: { bg: "#F5F3FF", text: "#6D28D9", label: "Review" },
  success: { bg: "#ECFDF5", text: "#047857", label: "Strong" },
} as const;

export default function ActivityScreen() {
  const { profile } = useAuth();
  const role = profile?.role ?? "candidate";

  const rows =
    role === "company"
      ? [
          {
            title: "Lina Moreau",
            subtitle: "Full-stack Engineer",
            meta: "Match 88%",
            status: "pending" as const,
          },
          {
            title: "Karim Haddad",
            subtitle: "DevOps Engineer",
            meta: "Match 79%",
            status: "review" as const,
          },
          {
            title: "Emily Chen",
            subtitle: "Product Engineer",
            meta: "Match 91%",
            status: "success" as const,
          },
        ]
      : role === "admin"
        ? [
            {
              title: "Amine Benali",
              subtitle: "Senior React Engineer",
              meta: "Match 92%",
              status: "review" as const,
            },
            {
              title: "HotDev Demo Corp",
              subtitle: "Published 2 roles",
              meta: "Company",
              status: "success" as const,
            },
            {
              title: "Sara Lopez",
              subtitle: "Backend Engineer",
              meta: "Match 81%",
              status: "pending" as const,
            },
          ]
        : [
            {
              title: "Platform Engineer",
              subtitle: "HotDev Demo Corp · Remote",
              meta: "Match 94%",
              status: "success" as const,
            },
            {
              title: "React Native Engineer",
              subtitle: "Northwind Labs · Lyon",
              meta: "Match 86%",
              status: "review" as const,
            },
            {
              title: "Backend Engineer",
              subtitle: "Atlas Soft · Remote",
              meta: "Match 72%",
              status: "pending" as const,
            },
          ];

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Title>Activity</Title>
        <Subtitle>
          {role === "candidate"
            ? "Recent matches pushed to you."
            : role === "company"
              ? "Latest applications and pipeline updates."
              : "Recent platform activity across roles."}
        </Subtitle>

        <View style={styles.list}>
          {rows.map((row) => {
            const status = STATUS_STYLES[row.status];
            return (
              <Card key={row.title} style={styles.rowCard}>
                <View style={styles.rowTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{row.title}</Text>
                    <Text style={styles.rowSubtitle}>{row.subtitle}</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: status.bg }]}>
                    <Text style={[styles.badgeText, { color: status.text }]}>
                      {status.label}
                    </Text>
                  </View>
                </View>
                <Text style={styles.rowMeta}>{row.meta}</Text>
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingTop: 56,
  },
  content: {
    paddingBottom: 32,
  },
  list: {
    marginTop: 20,
    gap: 12,
  },
  rowCard: {
    paddingVertical: 16,
  },
  rowTop: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  rowTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "700",
  },
  rowSubtitle: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  rowMeta: {
    marginTop: 12,
    color: colors.primary,
    fontWeight: "700",
    fontSize: 13,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
