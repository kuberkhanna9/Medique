import React from "react";
import { View, Text, Pressable } from "react-native";
import {
  Page,
  Surface,
  SectionTitle,
  Action,
  Badge,
  Glyph,
  HeartArt,
  Label,
  useCompact,
} from "../design/Kit";
import { colors as c, font } from "../design/theme";
import { useProfile } from "../context/ProfileContext";
const care = [
  [
    "Medical records",
    "Your documents, together",
    "description",
    "MedicalRecords",
    "#E7EFE4",
  ],
  [
    "Medications",
    "Keep track of your care",
    "medication",
    "Medications",
    "#F5EBD4",
  ],
  [
    "Vaccinations",
    "Every dose, documented",
    "vaccines",
    "VaccinationRecords",
    "#E4EDF3",
  ],
  [
    "Health metrics",
    "Know your personal picture",
    "monitor-heart",
    "HealthMetrics",
    "#F4E5E0",
  ],
];
const specialties = [
  ["General care", "medical-services"],
  ["Dental", "dentistry"],
  ["Heart health", "favorite-border"],
  ["Mental wellbeing", "psychology"],
  ["Eye care", "visibility"],
  ["Skin & hair", "face"],
];
export default function DashboardScreen({ navigation }) {
  const compact = useCompact();
  const { profileData } = useProfile();
  const date = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return (
    <Page
      eyebrow="YOUR PERSONAL HEALTH SPACE"
      title="Good to see you, John"
      subtitle="A little more clarity. A little more care. All in one place."
      action={
        <Badge tint="#EBEFE6" color="#72816B">
          {date}
        </Badge>
      }
    >
      <View style={{ flexDirection: compact ? "column" : "row", gap: 22 }}>
        <View style={{ flex: compact ? undefined : 2, gap: 24 }}>
          <View
            style={{
              backgroundColor: "#204B3E",
              borderRadius: 23,
              padding: compact ? 26 : 33,
              minHeight: 272,
              overflow: "hidden",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flex: 1, gap: 16, maxWidth: 430 }}>
              <Label color="#B7D6B3">WELLBEING, MADE PERSONAL</Label>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: compact ? 33 : 40,
                  fontWeight: "500",
                  color: "#F3F8ED",
                  letterSpacing: -1.8,
                  lineHeight: compact ? 42 : 48,
                }}
              >
                Your health.{"\n"}A little more in harmony.
              </Text>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  color: "#BBD0C0",
                  lineHeight: 22,
                  maxWidth: 310,
                }}
              >
                Bring your records, routines, and everyday care into one
                thoughtful space.
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  flexWrap: "wrap",
                  marginTop: 4,
                }}
              >
                <Action
                  style={{ backgroundColor: "#D4E9B9" }}
                  onPress={() => navigation.navigate("CompleteProfile")}
                >
                  <Text style={{ color: c.ink }}>
                    Build your health profile
                  </Text>
                </Action>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => navigation.navigate("Chat")}
                  style={{
                    padding: 13,
                    flexDirection: "row",
                    gap: 7,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: font,
                      color: "#E1EFDA",
                      fontSize: 12,
                      fontWeight: "600",
                    }}
                  >
                    Meet your care assistant
                  </Text>
                  <Glyph name="arrow-outward" size={16} color="#E1EFDA" />
                </Pressable>
              </View>
            </View>
            {!compact && (
              <View style={{ marginLeft: 16, transform: [{ scale: 0.86 }] }}>
                <HeartArt />
              </View>
            )}
          </View>
          <View>
            <SectionTitle
              title="Your care, organized"
              note="Everything you need. A little easier to find."
            />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
              {care.map(([title, note, icon, screen, tint]) => (
                <Surface
                  key={title}
                  onPress={() => navigation.navigate(screen)}
                  style={{
                    width: compact ? "100%" : "48.6%",
                    flexGrow: 1,
                    minHeight: 143,
                    gap: 16,
                    padding: 21,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Glyph name={icon} tint={tint} box />
                    <Glyph name="north-east" color="#9AA99F" size={18} />
                  </View>
                  <View style={{ gap: 6 }}>
                    <Text
                      style={{
                        fontFamily: font,
                        color: c.ink,
                        fontWeight: "600",
                        fontSize: 15,
                      }}
                    >
                      {title}
                    </Text>
                    <Text
                      style={{ fontFamily: font, color: c.muted, fontSize: 12 }}
                    >
                      {note}
                    </Text>
                  </View>
                </Surface>
              ))}
            </View>
          </View>
          <Surface>
            <SectionTitle
              title="Find the right care"
              note="Start with what matters to you."
              action={
                <Pressable
                  onPress={() => navigation.navigate("Search")}
                  accessibilityRole="button"
                >
                  <Text
                    style={{
                      fontFamily: font,
                      fontSize: 12,
                      color: c.green,
                      fontWeight: "600",
                    }}
                  >
                    Explore all ↗
                  </Text>
                </Pressable>
              }
            />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
              {specialties.map(([title, icon]) => (
                <Pressable
                  key={title}
                  accessibilityRole="button"
                  onPress={() =>
                    navigation.navigate("Search", { searchQuery: title })
                  }
                  style={({ hovered }) => ({
                    flex: 1,
                    minWidth: compact ? 90 : 75,
                    alignItems: "center",
                    gap: 11,
                    paddingVertical: 18,
                    borderRadius: 12,
                    backgroundColor: hovered ? "#EAF2E6" : "#F5F7F2",
                  })}
                >
                  <Glyph name={icon} size={25} />
                  <Text
                    style={{
                      fontFamily: font,
                      fontSize: 10,
                      color: c.ink,
                      textAlign: "center",
                    }}
                  >
                    {title}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Surface>
        </View>
        <View style={{ flex: 1, gap: 22, minWidth: compact ? 0 : 252 }}>
          <Surface>
            <SectionTitle title="Your health snapshot" />
            <View style={{ alignItems: "center", paddingVertical: 10 }}>
              <View
                style={{
                  height: 142,
                  width: 142,
                  borderRadius: 100,
                  borderWidth: 11,
                  borderColor: profileData ? "#A5C99E" : "#EDF1E9",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: font,
                    fontSize: 34,
                    fontWeight: "600",
                    color: c.ink,
                    letterSpacing: -1,
                  }}
                >
                  {profileData ? "4" : "0"}
                  <Text style={{ fontSize: 15, color: c.muted }}> / 4</Text>
                </Text>
                <Text
                  style={{
                    fontFamily: font,
                    fontSize: 10,
                    color: c.muted,
                    marginTop: 4,
                  }}
                >
                  PROFILE DETAILS
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontFamily: font,
                fontSize: 14,
                fontWeight: "600",
                color: c.ink,
                textAlign: "center",
                marginTop: 14,
              }}
            >
              {profileData
                ? "A clearer picture of you"
                : "Let’s get to know you"}
            </Text>
            <Text
              style={{
                fontFamily: font,
                fontSize: 12,
                lineHeight: 21,
                color: c.muted,
                textAlign: "center",
                marginTop: 8,
                marginBottom: 20,
              }}
            >
              Your personal profile helps keep your health information in
              perspective.
            </Text>
            <Action
              secondary
              onPress={() => navigation.navigate("CompleteProfile")}
              icon="arrow-forward"
            >
              {profileData ? "Update your profile" : "Complete your profile"}
            </Action>
            <View
              style={{
                marginTop: 22,
                borderTopWidth: 1,
                borderColor: c.border,
                paddingTop: 18,
                gap: 17,
              }}
            >
              {[
                ["BMI", profileData?.bmi || "—", "monitor-weight"],
                [
                  "Blood pressure",
                  profileData?.bloodPressure || "—",
                  "favorite-border",
                ],
                [
                  "Weight",
                  profileData?.weight ? profileData.weight + " kg" : "—",
                  "fitness-center",
                ],
              ].map(([label, value, icon]) => (
                <View
                  key={label}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <Glyph name={icon} size={18} color="#8FA190" />
                  <Text
                    style={{
                      flex: 1,
                      fontFamily: font,
                      fontSize: 12,
                      color: c.muted,
                    }}
                  >
                    {label}
                  </Text>
                  <Text
                    style={{
                      fontFamily: font,
                      fontSize: 13,
                      fontWeight: "600",
                      color: c.ink,
                    }}
                  >
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          </Surface>
          <Surface
            style={{
              backgroundColor: "#E9EEDD",
              borderColor: "#E0E7D4",
              gap: 14,
            }}
          >
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Glyph name="auto-awesome" color="#637746" />
              <Badge tint="#F6F8EF" color="#637746">
                HERE WHEN YOU NEED
              </Badge>
            </View>
            <Text
              style={{
                fontFamily: font,
                fontSize: 22,
                color: c.ink,
                fontWeight: "500",
                lineHeight: 29,
                letterSpacing: -0.6,
              }}
            >
              A little clarity goes a long way.
            </Text>
            <Text
              style={{
                fontFamily: font,
                fontSize: 12,
                color: "#758367",
                lineHeight: 21,
              }}
            >
              Make sense of your health questions with your personal care
              assistant.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate("Chat")}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginTop: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: font,
                  fontWeight: "600",
                  fontSize: 12,
                  color: c.green,
                }}
              >
                Start a conversation
              </Text>
              <Glyph name="arrow-forward" size={16} />
            </Pressable>
          </Surface>
          <View
            style={{
              flexDirection: "row",
              gap: 9,
              alignItems: "center",
              paddingHorizontal: 8,
            }}
          >
            <Glyph name="lock-outline" color="#8DA18E" size={15} />
            <Text
              style={{
                fontFamily: font,
                fontSize: 10,
                lineHeight: 17,
                color: "#8A9A8B",
                flex: 1,
              }}
            >
              Your personal space for a more organized health journey.
            </Text>
          </View>
        </View>
      </View>
    </Page>
  );
}
