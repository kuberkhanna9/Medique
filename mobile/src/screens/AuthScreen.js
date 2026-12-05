import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { Brand, Label, HeartArt, Field, Action, Glyph } from "../design/Kit";
import { colors as c, font } from "../design/theme";
export default function AuthScreen({ navigation, signup = false }) {
  const { width } = useWindowDimensions();
  const wide = width >= 900;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FCFDF9" }}
      contentContainerStyle={{
        minHeight: "100%",
        flexDirection: wide ? "row" : "column",
      }}
    >
      {wide && (
        <View
          style={{
            width: "46%",
            backgroundColor: "#1D493C",
            padding: 48,
            justifyContent: "space-between",
            minHeight: 760,
            overflow: "hidden",
          }}
        >
          <Brand inverse />
          <View style={{ gap: 24, paddingVertical: 30 }}>
            <Label color="#C3D8AF">CARE FOR YOUR EVERY DAY</Label>
            <Text
              style={{
                fontFamily: font,
                fontSize: 53,
                fontWeight: "500",
                letterSpacing: -2.5,
                lineHeight: 62,
                color: "#F4F7E9",
              }}
            >
              A healthier life.{"\n"}A little more{"\n"}together.
            </Text>
            <Text
              style={{
                fontFamily: font,
                fontSize: 15,
                lineHeight: 26,
                color: "#B6CEBD",
                maxWidth: 330,
              }}
            >
              Your records, your routines, your peace of mind. Make space for a
              simpler health journey.
            </Text>
            <View style={{ alignItems: "center", paddingVertical: 16 }}>
              <View style={{ transform: [{ scale: 1.15 }] }}>
                <HeartArt />
              </View>
            </View>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Glyph name="spa" color="#BCD6AF" size={20} />
            <Text style={{ fontFamily: font, fontSize: 12, color: "#B6CEBD" }}>
              Thoughtfully designed around you.
            </Text>
          </View>
        </View>
      )}
      <View
        style={{
          flex: 1,
          padding: wide ? 55 : 25,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View style={{ width: "100%", maxWidth: 390 }}>
          {!wide && (
            <View style={{ marginBottom: 44 }}>
              <Brand />
            </View>
          )}
          <Label>YOUR WELLBEING STARTS HERE</Label>
          <Text
            style={{
              fontFamily: font,
              color: c.ink,
              fontSize: 40,
              fontWeight: "600",
              letterSpacing: -1.8,
              marginTop: 16,
              marginBottom: 12,
            }}
          >
            {signup ? "Create your space." : "Welcome back."}
          </Text>
          <Text
            style={{
              fontFamily: font,
              fontSize: 14,
              lineHeight: 24,
              color: c.muted,
              marginBottom: 35,
            }}
          >
            {signup
              ? "A more thoughtful way to keep your health together."
              : "A familiar space for everything that matters to your health."}
          </Text>
          {signup && (
            <Field
              label="Full name"
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
            />
          )}
          <Field
            label="Email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="you@example.com"
          />
          <View>
            <Field
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!visible}
              placeholder="Enter your password"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={visible ? "Hide password" : "Show password"}
              onPress={() => setVisible(!visible)}
              style={{ position: "absolute", right: 14, top: 42 }}
            >
              <Glyph
                name={visible ? "visibility-off" : "visibility"}
                size={19}
                color="#8C9B90"
              />
            </Pressable>
          </View>
          <Action
            onPress={() => navigation.navigate("MainApp")}
            icon="arrow-forward"
            style={{ marginTop: 8, paddingVertical: 16 }}
          >
            {signup ? "Continue to demo" : "Sign In"}
          </Action>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              marginTop: 27,
            }}
          >
            <Text style={{ fontFamily: font, fontSize: 13, color: c.muted }}>
              {signup ? "Already have a space?" : "New to Medbee?"}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate(signup ? "Login" : "Signup")}
            >
              <Text
                style={{
                  fontFamily: font,
                  fontSize: 13,
                  fontWeight: "600",
                  color: c.green,
                }}
              >
                {signup ? "Sign in" : "Create an account"}
              </Text>
            </Pressable>
          </View>
          <View
            style={{
              marginTop: 40,
              padding: 16,
              borderWidth: 1,
              borderColor: c.border,
              borderRadius: 12,
              flexDirection: "row",
              gap: 11,
              alignItems: "center",
              backgroundColor: "#F3F6EF",
            }}
          >
            <Glyph name="explore" size={20} color="#819875" />
            <Text
              style={{
                flex: 1,
                fontFamily: font,
                fontSize: 11,
                color: "#7D8D75",
                lineHeight: 18,
              }}
            >
              You’re exploring the demo workspace. Authentication and account
              creation aren’t connected yet.
            </Text>
          </View>
          <Text
            style={{
              fontFamily: font,
              color: "#A0AAA1",
              fontSize: 10,
              textAlign: "center",
              marginTop: 36,
            }}
          >
            MEDBEE · A LITTLE CARE, EVERY DAY
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
