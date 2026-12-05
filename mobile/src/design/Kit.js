import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  useWindowDimensions,
  Platform,
} from "react-native";
import { Icon } from "react-native-elements";
import { colors as c, font } from "./theme";
export const useCompact = () => useWindowDimensions().width < 1200;
export function Glyph({
  name = "favorite-border",
  color = c.green,
  size = 22,
  box = false,
  tint = c.mint,
}) {
  return (
    <View
      aria-hidden={true}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={
        box
          ? {
              width: 46,
              height: 46,
              borderRadius: 14,
              backgroundColor: tint,
              alignItems: "center",
              justifyContent: "center",
            }
          : undefined
      }
    >
      <Icon name={name} type="material" color={color} size={size} />
    </View>
  );
}
export function Brand({ inverse = false }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          backgroundColor: inverse ? "#BCE9D4" : c.green,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Glyph name="add" size={28} color={inverse ? c.ink : "#FFF"} />
      </View>
      <Text
        style={{
          fontSize: 25,
          fontWeight: "700",
          letterSpacing: -1,
          color: inverse ? "#FFF" : c.ink,
          fontFamily: font,
        }}
      >
        medbee<Text style={{ color: inverse ? "#BCE9D4" : c.green }}>.</Text>
      </Text>
    </View>
  );
}
export function Label({ children, color = c.green }) {
  return (
    <Text
      style={{
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 2,
        color,
        fontFamily: font,
      }}
    >
      {children}
    </Text>
  );
}
export function Badge({ children, tint = c.mint, color = c.green }) {
  return (
    <View
      style={{
        alignSelf: "flex-start",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 7,
        backgroundColor: tint,
      }}
    >
      <Text
        style={{ fontFamily: font, fontSize: 11, fontWeight: "600", color }}
      >
        {children}
      </Text>
    </View>
  );
}
export function Action({
  children,
  onPress,
  secondary = false,
  icon,
  style,
  disabled = false,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={typeof children === "string" ? children : undefined}
      disabled={disabled}
      onPress={onPress}
      style={({ hovered, pressed }) => [
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 9,
          paddingHorizontal: 18,
          paddingVertical: 13,
          borderRadius: 11,
          backgroundColor: secondary ? "#FFF" : c.green,
          borderWidth: 1,
          borderColor: secondary ? c.border : "transparent",
          opacity: disabled ? 0.4 : pressed ? 0.8 : 1,
          transform: [{ translateY: hovered ? -1 : 0 }],
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: font,
          fontSize: 13,
          fontWeight: "600",
          color: secondary ? c.ink : "#FFF",
        }}
      >
        {children}
      </Text>
      {icon && (
        <Glyph name={icon} size={17} color={secondary ? c.ink : "#FFF"} />
      )}
    </Pressable>
  );
}
export function Surface({ children, style, onPress, label }) {
  const Comp = onPress ? Pressable : View;
  return (
    <Comp
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole={onPress ? "button" : undefined}
      style={
        onPress
          ? ({ hovered }) => [
              s.surface,
              style,
              hovered && { borderColor: "#B0CCBA", backgroundColor: "#FDFEFC" },
            ]
          : [s.surface, style]
      }
    >
      {children}
    </Comp>
  );
}
export function Page({ children, title, subtitle, eyebrow, action }) {
  const compact = useCompact();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.canvas }}
      contentContainerStyle={{
        padding: compact ? 20 : 34,
        paddingBottom: 40,
      }}
    >
      <View
        style={{ width: "100%", maxWidth: 1280, alignSelf: "center", gap: 26 }}
      >
        {title && (
          <View
            style={{
              flexDirection: compact ? "column" : "row",
              justifyContent: "space-between",
              alignItems: compact ? "flex-start" : "center",
              gap: 18,
            }}
          >
            <View style={{ gap: 8 }}>
              {eyebrow && <Label>{eyebrow}</Label>}
              <Text
                accessibilityRole="header"
                style={{
                  fontFamily: font,
                  fontSize: compact ? 29 : 34,
                  fontWeight: "600",
                  letterSpacing: -1.4,
                  color: c.ink,
                }}
              >
                {title}
              </Text>
              {subtitle && (
                <Text
                  style={{
                    fontFamily: font,
                    color: c.muted,
                    fontSize: 14,
                    lineHeight: 23,
                  }}
                >
                  {subtitle}
                </Text>
              )}
            </View>
            {action}
          </View>
        )}
        {children}
      </View>
    </ScrollView>
  );
}
export function SectionTitle({ title, note, action }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 18,
        gap: 12,
      }}
    >
      <View style={{ gap: 5 }}>
        <Text
          style={{
            fontFamily: font,
            fontSize: 19,
            fontWeight: "600",
            color: c.ink,
            letterSpacing: -0.5,
          }}
        >
          {title}
        </Text>
        {note && (
          <Text style={{ fontFamily: font, fontSize: 12, color: c.muted }}>
            {note}
          </Text>
        )}
      </View>
      {action}
    </View>
  );
}
export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  multiline,
}) {
  const [focused, setFocused] = React.useState(false);
  return (
    <View style={{ gap: 9, marginBottom: 19 }}>
      <Text
        style={{
          fontFamily: font,
          color: c.ink,
          fontSize: 12,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9BA79F"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        autoCapitalize="none"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontFamily: font,
          color: c.ink,
          fontSize: 14,
          borderWidth: 1,
          borderColor: focused ? c.green : c.border,
          backgroundColor: "#FBFCFA",
          borderRadius: 11,
          paddingHorizontal: 15,
          paddingVertical: 14,
          minHeight: 50,
          ...(Platform.OS === "web" ? { outlineStyle: "none" } : {}),
        }}
      />
    </View>
  );
}
export function EmptyState({
  icon = "folder-open",
  title,
  description,
  action,
}) {
  return (
    <Surface style={{ alignItems: "center", padding: 40, gap: 14 }}>
      <Glyph name={icon} box size={26} />
      <Text
        style={{
          fontFamily: font,
          fontSize: 19,
          fontWeight: "600",
          color: c.ink,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          fontFamily: font,
          color: c.muted,
          fontSize: 14,
          lineHeight: 23,
          textAlign: "center",
          maxWidth: 380,
        }}
      >
        {description}
      </Text>
      {action}
    </Surface>
  );
}
export function HeartArt() {
  return (
    <View
      style={{
        width: 220,
        height: 220,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {[210, 160, 110].map((n, i) => (
        <View
          key={n}
          style={{
            position: "absolute",
            width: n,
            height: n,
            borderRadius: n,
            borderWidth: 1,
            borderColor: i === 2 ? "#8FC4AA" : "#457363",
            backgroundColor: i === 2 ? "rgba(168,221,191,0.08)" : "transparent",
          }}
        />
      ))}
      <Glyph name="favorite-border" color="#C0E7D1" size={68} />
      <View
        style={{
          position: "absolute",
          bottom: 6,
          right: 0,
          padding: 12,
          borderRadius: 14,
          backgroundColor: "#E7F3E9",
          gap: 3,
        }}
      >
        <Text style={{ fontSize: 10, color: c.green, fontWeight: "600" }}>
          A LITTLE EVERY DAY
        </Text>
        <Text style={{ fontSize: 14, color: c.ink, fontWeight: "600" }}>
          Care that adds up.
        </Text>
      </View>
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 2,
          padding: 10,
          borderRadius: 12,
          backgroundColor: "#F1E4BF",
        }}
      >
        <Glyph name="auto-awesome" color="#7E692F" size={22} />
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  surface: {
    backgroundColor: c.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: c.border,
    padding: 23,
  },
});

export function DetailHeader({
  title,
  subtitle,
  eyebrow = "YOUR PERSONAL HEALTH SPACE",
  icon = "favorite-border",
  action,
}) {
  const compact = useCompact();
  return (
    <View
      style={{
        margin: 20,
        marginBottom: 8,
        padding: compact ? 22 : 28,
        backgroundColor: "#FFF",
        borderWidth: 1,
        borderColor: c.border,
        borderRadius: 20,
        flexDirection: compact ? "column" : "row",
        justifyContent: "space-between",
        alignItems: compact ? "flex-start" : "center",
        gap: 20,
      }}
    >
      <View
        style={{ flexDirection: "row", alignItems: "center", gap: 18, flex: 1 }}
      >
        {!compact && <Glyph name={icon} box tint="#EBF1E4" size={26} />}
        <View style={{ flex: 1, gap: 9 }}>
          <Label>{eyebrow}</Label>
          <Text
            accessibilityRole="header"
            style={{
              fontFamily: font,
              color: c.ink,
              fontSize: compact ? 27 : 30,
              fontWeight: "600",
              letterSpacing: -1,
            }}
          >
            {title}
          </Text>
          <Text
            style={{
              fontFamily: font,
              color: c.muted,
              fontSize: 13,
              lineHeight: 22,
            }}
          >
            {subtitle}
          </Text>
        </View>
      </View>
      {action}
    </View>
  );
}
