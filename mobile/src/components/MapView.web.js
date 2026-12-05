import React, { forwardRef, useImperativeHandle } from "react";
import { View, Text } from "react-native";
import { Glyph, Badge } from "../design/Kit";
import { font, colors as c } from "../design/theme";
const MapView = forwardRef(function MapView({ style }, ref) {
  useImperativeHandle(ref, () => ({ animateToRegion() {} }));
  return (
    <View
      style={[
        {
          backgroundColor: "#E9EDE2",
          overflow: "hidden",
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <View
          key={"h" + i}
          style={{
            position: "absolute",
            height: 10,
            width: "150%",
            top: i * 70 - 40,
            backgroundColor: "#F9FAF4",
            transform: [{ rotate: "-22deg" }],
          }}
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <View
          key={"v" + i}
          style={{
            position: "absolute",
            height: "180%",
            width: 12,
            left: i * 160 - 40,
            backgroundColor: "#F9FAF4",
            transform: [{ rotate: "-22deg" }],
          }}
        />
      ))}
      <View
        style={{
          position: "absolute",
          width: 110,
          height: 70,
          backgroundColor: "#D3DFC7",
          borderRadius: 25,
          left: "12%",
          top: 30,
          transform: [{ rotate: "-22deg" }],
        }}
      />
      <View
        style={{
          position: "absolute",
          width: 150,
          height: 75,
          backgroundColor: "#D7E3CD",
          borderRadius: 35,
          right: "12%",
          bottom: 30,
          transform: [{ rotate: "-22deg" }],
        }}
      />
      <View
        style={{
          width: 72,
          height: 72,
          borderRadius: 40,
          backgroundColor: "rgba(36,118,95,0.12)",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
        }}
      >
        <View
          style={{ backgroundColor: "#FFF", padding: 13, borderRadius: 24 }}
        >
          <Glyph name="place" size={26} />
        </View>
      </View>
      <View
        style={{
          backgroundColor: "rgba(255,255,255,0.94)",
          paddingHorizontal: 22,
          paddingVertical: 13,
          borderRadius: 13,
          alignItems: "center",
          gap: 5,
        }}
      >
        <Text
          style={{
            fontFamily: font,
            fontSize: 15,
            fontWeight: "600",
            color: c.ink,
          }}
        >
          Your neighborhood, a little closer.
        </Text>
        <Text style={{ fontFamily: font, fontSize: 11, color: c.muted }}>
          Map preview · Interactive maps are available in the mobile app.
        </Text>
      </View>
    </View>
  );
});
export function Marker() {
  return null;
}
export const PROVIDER_GOOGLE = "google";
export default MapView;
