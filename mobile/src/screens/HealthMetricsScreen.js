import React from "react";
import { View, Text } from "react-native";
import {
  Page,
  Surface,
  SectionTitle,
  Action,
  Glyph,
  EmptyState,
  useCompact,
} from "../design/Kit";
import { colors as c, font } from "../design/theme";
import { useProfile } from "../context/ProfileContext";

export default function HealthMetricsScreen({ navigation }) {
  const { profileData: p } = useProfile();
  const compact = useCompact();
  const metrics = [
    ["Body mass index", p?.bmi || "—", "BMI", "monitor-weight", "#E9EFE1"],
    ["Weight", p?.weight || "—", "kg", "fitness-center", "#F4EBD4"],
    [
      "Blood pressure",
      p?.bloodPressure || "—",
      "mmHg",
      "favorite-border",
      "#F3E5DF",
    ],
    ["Age", p?.age || "—", "years", "person-outline", "#E5EDF2"],
  ];
  const notes = [
    [
      "Existing conditions",
      p?.existingConditions,
      "medical-services",
      "No conditions added yet.",
    ],
    [
      "Current medications",
      p?.medications,
      "medication",
      "No medications added yet.",
    ],
    [
      "Lifestyle",
      p?.lifestyle,
      "spa",
      "Your everyday habits can be added to your profile.",
    ],
    [
      "Allergies",
      p?.allergies,
      "health-and-safety",
      "No allergy information added yet.",
    ],
  ];
  return (
    <Page
      title="Your health, in perspective"
      eyebrow="YOUR PERSONAL HEALTH PICTURE"
      subtitle="A clearer view of your measurements, notes, and everyday wellbeing."
      action={
        <Action
          onPress={() => navigation.navigate("CompleteProfile")}
          icon="edit"
        >
          Update profile
        </Action>
      }
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
        {metrics.map(([title, value, unit, icon, tint]) => (
          <Surface
            key={title}
            style={{ width: compact ? "47%" : "23.5%", flexGrow: 1, gap: 20 }}
          >
            <Glyph name={icon} box tint={tint} />
            <View style={{ gap: 7 }}>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: compact ? 27 : 32,
                  fontWeight: "600",
                  color: c.ink,
                  letterSpacing: -1,
                }}
              >
                {value}
                <Text
                  style={{ fontSize: 11, color: c.muted, letterSpacing: 0 }}
                >
                  {" "}
                  {unit}
                </Text>
              </Text>
              <Text style={{ fontFamily: font, fontSize: 12, color: c.muted }}>
                {title}
              </Text>
            </View>
          </Surface>
        ))}
      </View>
      {p?.healthSummary ? (
        <Surface>
          <SectionTitle
            title="Your health summary"
            note="Based on the information in your personal profile."
          />
          <Text
            style={{
              fontFamily: font,
              fontSize: 14,
              color: c.ink,
              lineHeight: 25,
            }}
          >
            {p.healthSummary}
          </Text>
        </Surface>
      ) : (
        <EmptyState
          icon="monitor-heart"
          title="Your picture is still coming together"
          description="Add your health details to see your measurements and keep important information in perspective."
          action={
            <Action
              secondary
              onPress={() => navigation.navigate("CompleteProfile")}
              icon="arrow-forward"
            >
              Complete your health profile
            </Action>
          }
        />
      )}
      <View>
        <SectionTitle
          title="The details that matter"
          note="A little context for your personal health journey."
        />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 18 }}>
          {notes.map(([title, value, icon, empty]) => (
            <Surface
              key={title}
              style={{
                width: compact ? "100%" : "48%",
                flexGrow: 1,
                gap: 18,
                minHeight: 155,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <Glyph name={icon} size={20} />
                <Text
                  style={{
                    fontFamily: font,
                    fontSize: 15,
                    fontWeight: "600",
                    color: c.ink,
                  }}
                >
                  {title}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  lineHeight: 23,
                  color: value ? c.ink : c.muted,
                }}
              >
                {value || empty}
              </Text>
            </Surface>
          ))}
        </View>
      </View>
    </Page>
  );
}
