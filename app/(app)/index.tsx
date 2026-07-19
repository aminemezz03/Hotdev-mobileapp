import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card, Screen, Subtitle, Title } from "@/components/ui";
import { colors } from "@/constants/theme";
import { useAuth } from "@/lib/auth-context";
import { getMobileDashboard } from "@/lib/dashboard";

export default function HomeScreen() {
  const { profile } = useAuth();
  const role = profile?.role ?? "candidate";
  const content = getMobileDashboard(role, profile?.fullName ?? "");

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>{role} workspace</Text>
        <Title>{content.greeting}</Title>
        <Subtitle>{content.headline}</Subtitle>

        <View style={styles.metrics}>
          {content.metrics.map((metric) => (
            <Card key={metric.title} style={styles.metricCard}>
              <Text style={styles.metricTitle}>{metric.title}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={styles.metricDelta}>{metric.delta}</Text>
            </Card>
          ))}
        </View>

        <Card style={styles.panel}>
          <Text style={styles.panelTitle}>Highlights</Text>
          {content.highlights.map((item) => (
            <View key={item} style={styles.highlightRow}>
              <View style={styles.dot} />
              <Text style={styles.highlightText}>{item}</Text>
            </View>
          ))}
        </Card>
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
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.3,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  metrics: {
    marginTop: 20,
    gap: 12,
  },
  metricCard: {
    paddingVertical: 18,
  },
  metricTitle: {
    color: colors.muted,
    fontSize: 13,
    marginBottom: 10,
  },
  metricValue: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  metricDelta: {
    marginTop: 6,
    color: colors.success,
    fontSize: 13,
    fontWeight: "600",
  },
  panel: {
    marginTop: 16,
  },
  panelTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },
  highlightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 99,
    backgroundColor: colors.primary,
  },
  highlightText: {
    flex: 1,
    color: colors.ink,
    fontSize: 14,
    lineHeight: 20,
  },
});
