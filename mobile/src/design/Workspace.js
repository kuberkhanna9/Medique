import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  View,
  Text,
  Pressable,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import { Brand, Glyph, Label } from "./Kit";
import { colors as c, font } from "./theme";
const items = [
  ["Dashboard", "space-dashboard", "Overview"],
  ["Health", "favorite-border", "My health"],
  ["MedicalRecords", "description", "Medical records"],
  ["Medications", "medication", "Medications"],
  ["Search", "travel-explore", "Find care"],
  ["Chat", "auto-awesome", "Care assistant"],
];
const healthRoutes = ["VaccinationRecords", "HealthMetrics", "CompleteProfile"];
export default function Workspace({
  children,
  route,
  navigate,
  back,
  canGoBack,
}) {
  const { width, height } = useWindowDimensions();
  const desktop = width >= 1000;
  const auth = ["Login", "Signup"].includes(route);
  const active = healthRoutes.includes(route)
    ? "Health"
    : ["PersonalInfo", "Security", "Privacy", "Notifications"].includes(route)
      ? "Profile"
      : route;
  if (auth)
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: c.canvas }}>
        <StatusBar style="dark" />
        {children}
      </SafeAreaView>
    );
  const nav = (key) => navigate(key);
  return (
    <SafeAreaView
      style={{ flex: 1, flexDirection: "row", backgroundColor: c.canvas }}
    >
      <StatusBar style="dark" />
      {desktop && (
        <View style={s.sidebar}>
          <Brand />
          <View style={{ marginTop: 43, marginBottom: 15, paddingLeft: 12 }}>
            <Label color="#9AADA0">YOUR WORKSPACE</Label>
          </View>
          <View style={{ gap: 7 }}>
            {items.map(([key, icon, label]) => (
              <Pressable
                key={key}
                accessibilityRole="button"
                accessibilityLabel={label}
                onPress={() => nav(key)}
                style={({ hovered }) => [
                  s.nav,
                  active === key && s.selected,
                  hovered && active !== key && { backgroundColor: "#F4F7F2" },
                ]}
              >
                <Glyph
                  name={icon}
                  size={20}
                  color={active === key ? c.green : "#819087"}
                />
                <Text
                  style={[
                    s.navText,
                    active === key && { color: c.green, fontWeight: "600" },
                  ]}
                >
                  {label}
                </Text>
                {key === "Chat" && (
                  <View style={s.newBadge}>
                    <Text
                      style={{ fontSize: 8, color: c.green, fontWeight: "700" }}
                    >
                      AI
                    </Text>
                  </View>
                )}
              </Pressable>
            ))}
          </View>
          <View style={{ flex: 1 }} />
          {height > 850 && (
            <View style={s.sideNote}>
              <Glyph name="spa" size={24} />
              <Text
                style={{
                  fontFamily: font,
                  fontWeight: "600",
                  color: c.ink,
                  fontSize: 14,
                  marginTop: 9,
                }}
              >
                Small steps. Better days.
              </Text>
              <Text
                style={{
                  fontFamily: font,
                  color: c.muted,
                  fontSize: 12,
                  lineHeight: 20,
                  marginTop: 6,
                }}
              >
                Make a little space for your wellbeing today.
              </Text>
            </View>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Account & settings"
            onPress={() => nav("Profile")}
            style={[
              s.nav,
              { marginTop: 20 },
              active === "Profile" && s.selected,
            ]}
          >
            <Glyph name="settings" size={20} />
            <Text style={s.navText}>Account & settings</Text>
          </Pressable>
          <View style={s.sideUser}>
            <View style={s.avatar}>
              <Text style={{ fontWeight: "600", color: c.green }}>JD</Text>
            </View>
            <View>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  fontWeight: "600",
                  color: c.ink,
                }}
              >
                John Doe
              </Text>
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 11,
                  color: c.muted,
                  marginTop: 3,
                }}
              >
                Personal workspace
              </Text>
            </View>
            <View style={{ flex: 1 }} />
            <Glyph name="unfold-more" size={18} color={c.muted} />
          </View>
        </View>
      )}
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={[s.topbar, { paddingHorizontal: desktop ? 34 : 20 }]}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            {!desktop ? (
              <Brand />
            ) : (
              <>
                <View
                  style={{
                    height: 7,
                    width: 7,
                    backgroundColor: "#72AC85",
                    borderRadius: 5,
                  }}
                />
                <Text
                  style={{ fontFamily: font, color: c.muted, fontSize: 12 }}
                >
                  A healthier you starts here
                </Text>
              </>
            )}
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            {desktop && (
              <Text
                style={{ fontFamily: font, color: "#7A8D80", fontSize: 11 }}
              >
                YOUR HEALTH, ALL TOGETHER
              </Text>
            )}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              onPress={() => nav("Notifications")}
            >
              <Glyph name="notifications-none" size={22} color={c.ink} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="My profile"
              onPress={() => nav("Profile")}
              style={s.avatar}
            >
              <Text style={{ fontWeight: "600", color: c.green }}>JD</Text>
            </Pressable>
          </View>
        </View>
        {!["Dashboard", "Health", "Profile", "Search"].includes(route) && (
          <View
            style={{ paddingHorizontal: desktop ? 34 : 20, paddingTop: 14 }}
          >
            <Pressable
              onPress={back}
              accessibilityRole="button"
              style={{
                alignSelf: "flex-start",
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Glyph name="arrow-back" size={16} />
              <Text style={{ fontFamily: font, fontSize: 12, color: c.green }}>
                Back to your workspace
              </Text>
            </Pressable>
          </View>
        )}
        <View style={{ flex: 1, minHeight: 0 }}>{children}</View>
        {!desktop && (
          <View style={s.mobileNav}>
            {[
              ["Dashboard", "space-dashboard", "Home"],
              ["Health", "favorite-border", "Health"],
              ["Search", "search", "Find care"],
              ["Profile", "person-outline", "Profile"],
            ].map(([key, icon, label]) => (
              <Pressable
                key={key}
                accessibilityRole="tab"
                accessibilityState={{ selected: active === key }}
                accessibilityLabel={label}
                onPress={() => nav(key)}
                style={{ alignItems: "center", gap: 4, padding: 10, flex: 1 }}
              >
                <Glyph
                  name={icon}
                  color={active === key ? c.green : "#9AA99F"}
                  size={22}
                />
                <Text
                  style={{
                    fontFamily: font,
                    fontSize: 10,
                    color: active === key ? c.green : c.muted,
                    fontWeight: "600",
                  }}
                >
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  sidebar: {
    width: 236,
    backgroundColor: "#FFF",
    borderRightWidth: 1,
    borderColor: c.border,
    paddingHorizontal: 21,
    paddingTop: 31,
    paddingBottom: 20,
  },
  nav: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 13,
    paddingVertical: 13,
    borderRadius: 10,
  },
  selected: { backgroundColor: "#EAF3EC" },
  navText: { fontFamily: font, fontSize: 12, color: "#738178" },
  newBadge: {
    marginLeft: "auto",
    backgroundColor: "#D6EADC",
    borderRadius: 4,
    padding: 4,
  },
  sideNote: { padding: 16, borderRadius: 14, backgroundColor: "#F2F6EF" },
  sideUser: {
    flexDirection: "row",
    gap: 11,
    alignItems: "center",
    paddingTop: 21,
    marginTop: 17,
    borderTopWidth: 1,
    borderColor: c.border,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: "#E9EFE4",
    alignItems: "center",
    justifyContent: "center",
  },
  topbar: {
    height: 78,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderColor: c.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  mobileNav: {
    marginHorizontal: 14,
    marginBottom: 14,
    marginTop: 8,
    backgroundColor: "#FFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: c.border,
    flexDirection: "row",
    padding: 2,
    shadowColor: "#173E36",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
  },
});
