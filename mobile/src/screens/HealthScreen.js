import React from "react";
import { View, Text } from "react-native";
import {
  Page,
  Surface,
  Glyph,
  Badge,
  SectionTitle,
  Action,
  useCompact,
} from "../design/Kit";
import { colors as c, font } from "../design/theme";
const sections = [
  [
    "Medical Records",
    "Your health story, in one place.",
    "Keep reports and documents close, whenever you need them.",
    "description",
    "MedicalRecords",
    "#E9EFE3",
  ],
  [
    "Medications",
    "A little order for your routine.",
    "Organize prescriptions and keep the details together.",
    "medication",
    "Medications",
    "#F4ECD5",
  ],
  [
    "Vaccination Records",
    "Every dose is part of your story.",
    "Bring your vaccination history into a clearer view.",
    "vaccines",
    "VaccinationRecords",
    "#E5EDF4",
  ],
  [
    "Health Metrics",
    "Get to know your personal picture.",
    "Your measurements and profile, thoughtfully organized.",
    "monitor-heart",
    "HealthMetrics",
    "#F4E7E0",
  ],
];
export default function HealthScreen({ navigation }) {
  const compact = useCompact();
  return (
    <Page
      eyebrow="LOOK AFTER WHAT MATTERS"
      title="Your health, all together"
      subtitle="One thoughtful space for the details that make you, you."
      action={
        <Action
          onPress={() => navigation.navigate("CompleteProfile")}
          icon="add"
        >
          Update health profile
        </Action>
      }
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 20 }}>
        {sections.map(([title, subtitle, note, icon, screen, tint], index) => (
          <Surface
            key={title}
            onPress={() => navigation.navigate(screen)}
            style={{
              width: compact ? "100%" : "48%",
              flexGrow: 1,
              padding: 28,
              minHeight: 245,
              justifyContent: "space-between",
              gap: 25,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Glyph name={icon} box tint={tint} size={26} />
              <Text
                style={{ fontFamily: font, color: "#ADB9AC", fontSize: 12 }}
              >
                0{index + 1}
              </Text>
            </View>
            <View style={{ gap: 9 }}>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 22,
                  fontWeight: "600",
                  letterSpacing: -0.7,
                  color: c.ink,
                }}
              >
                {title}
              </Text>
              <Text style={{ fontFamily: font, fontSize: 13, color: c.green }}>
                {subtitle}
              </Text>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 12,
                  lineHeight: 21,
                  color: c.muted,
                }}
              >
                {note}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 14,
                borderTopWidth: 1,
                borderColor: c.border,
              }}
            >
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 12,
                  fontWeight: "600",
                  color: c.green,
                }}
              >
                Open your {title.toLowerCase()}
              </Text>
              <Glyph name="arrow-forward" size={18} />
            </View>
          </Surface>
        ))}
      </View>
      <Surface
        style={{
          backgroundColor: "#EBF1E5",
          flexDirection: "row",
          gap: 20,
          alignItems: "center",
        }}
      >
        <Glyph name="spa" size={32} />
        <View style={{ flex: 1, gap: 5 }}>
          <Text
            style={{
              fontFamily: font,
              color: c.ink,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Care starts with a clearer picture.
          </Text>
          <Text
            style={{
              fontFamily: font,
              color: c.muted,
              fontSize: 12,
              lineHeight: 21,
            }}
          >
            Complete your personal health profile to bring more context to your
            everyday care.
          </Text>
        </View>
      </Surface>
    </Page>
  );
}
