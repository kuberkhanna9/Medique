import React from "react";
import { View, Text, Pressable } from "react-native";
import {
  Page,
  Surface,
  Glyph,
  SectionTitle,
  Action,
  Badge,
  useCompact,
} from "../design/Kit";
import { colors as c, font } from "../design/theme";
const settings = [
  [
    "Personal information",
    "The everyday details that make up your profile.",
    "person-outline",
    "PersonalInfo",
  ],
  [
    "Notifications",
    "Make room for the reminders that matter.",
    "notifications-none",
    "Notifications",
  ],
  [
    "Security",
    "Manage passwords and account preferences.",
    "shield",
    "Security",
  ],
  [
    "Privacy",
    "Your choices, thoughtfully kept together.",
    "lock-outline",
    "Privacy",
  ],
];
export default function ProfileScreen({ navigation }) {
  const compact = useCompact();
  return (
    <Page
      eyebrow="MAKE YOURSELF AT HOME"
      title="Your personal space"
      subtitle="A few details and preferences. A workspace that feels like you."
    >
      <View style={{ flexDirection: compact ? "column" : "row", gap: 24 }}>
        <View style={{ flex: 1, gap: 22 }}>
          <Surface
            style={{ alignItems: "center", paddingVertical: 38, gap: 12 }}
          >
            <View
              style={{
                width: 90,
                height: 90,
                borderRadius: 30,
                backgroundColor: "#E6EEDB",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 6,
              }}
            >
              <Text
                style={{
                  fontFamily: font,
                  color: c.green,
                  fontSize: 32,
                  fontWeight: "500",
                }}
              >
                JD
              </Text>
            </View>
            <Text
              style={{
                fontFamily: font,
                fontSize: 25,
                color: c.ink,
                fontWeight: "600",
                letterSpacing: -0.7,
              }}
            >
              John Doe
            </Text>
            <Text style={{ fontFamily: font, fontSize: 13, color: c.muted }}>
              john.doe@example.com
            </Text>
            <Badge>Personal workspace</Badge>
            <Action
              secondary
              onPress={() => navigation.navigate("PersonalInfo")}
              icon="edit"
              style={{ marginTop: 14 }}
            >
              Edit profile
            </Action>
            <View
              style={{
                width: "100%",
                borderTopWidth: 1,
                borderColor: c.border,
                marginTop: 17,
                paddingTop: 22,
                gap: 18,
              }}
            >
              {[
                ["phone", "Phone", "+1 234 567 8900"],
                ["place", "Location", "New York, USA"],
              ].map(([icon, label, value]) => (
                <View
                  key={label}
                  style={{
                    flexDirection: "row",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  <Glyph name={icon} size={19} color="#8B9B8D" />
                  <View style={{ gap: 5 }}>
                    <Text
                      style={{ fontFamily: font, color: c.muted, fontSize: 10 }}
                    >
                      {label.toUpperCase()}
                    </Text>
                    <Text
                      style={{ fontFamily: font, color: c.ink, fontSize: 13 }}
                    >
                      {value}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </Surface>
          <Surface style={{ backgroundColor: "#EAF0E1", gap: 10 }}>
            <Glyph name="eco" />
            <Text
              style={{
                fontFamily: font,
                fontSize: 17,
                color: c.ink,
                fontWeight: "500",
              }}
            >
              A space that grows with you.
            </Text>
            <Text
              style={{
                fontFamily: font,
                fontSize: 12,
                color: c.muted,
                lineHeight: 21,
              }}
            >
              Keep your details up to date as your health journey unfolds.
            </Text>
          </Surface>
        </View>
        <View style={{ flex: 2, gap: 22 }}>
          <Surface>
            <SectionTitle
              title="Account & preferences"
              note="Set things up just the way you like."
            />
            {settings.map(([title, note, icon, screen], i) => (
              <Pressable
                key={title}
                accessibilityRole="button"
                onPress={() => navigation.navigate(screen)}
                style={({ hovered }) => ({
                  flexDirection: "row",
                  gap: 16,
                  alignItems: "center",
                  paddingVertical: 23,
                  borderTopWidth: 1,
                  borderColor: c.border,
                  backgroundColor: hovered ? "#F6F9F2" : "transparent",
                })}
              >
                <Glyph
                  name={icon}
                  box
                  tint={["#EAF0E3", "#F5EBD2", "#E7EEF2", "#F4E7E2"][i]}
                />
                <View style={{ flex: 1, gap: 6 }}>
                  <Text
                    style={{
                      fontFamily: font,
                      fontSize: 14,
                      color: c.ink,
                      fontWeight: "600",
                    }}
                  >
                    {title}
                  </Text>
                  <Text
                    style={{
                      fontFamily: font,
                      fontSize: 12,
                      color: c.muted,
                      lineHeight: 20,
                    }}
                  >
                    {note}
                  </Text>
                </View>
                <Glyph name="chevron-right" size={20} color="#97A78F" />
              </Pressable>
            ))}
          </Surface>
          <Surface
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 14,
            }}
          >
            <View style={{ flex: 1, gap: 6 }}>
              <Text
                style={{
                  fontFamily: font,
                  color: c.ink,
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                See you again soon.
              </Text>
              <Text
                style={{
                  fontFamily: font,
                  color: c.muted,
                  fontSize: 12,
                  lineHeight: 20,
                }}
              >
                You can come back to your personal workspace anytime.
              </Text>
            </View>
            <Action
              secondary
              onPress={() => navigation.navigate("Login")}
              icon="logout"
            >
              Sign out
            </Action>
          </Surface>
        </View>
      </View>
    </Page>
  );
}
