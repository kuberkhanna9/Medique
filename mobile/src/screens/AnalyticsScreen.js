import { createDetailStyles } from "../design/theme";
import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-elements";
import { SafeAreaView } from "react-native-safe-area-context";

const AnalyticsScreen = () => {
  return (
    <SafeAreaView edges={[]} style={styles.container}>
      <View style={styles.content}>
        <Text h4>Analytics</Text>
        <Text style={styles.subText}>Your analytics data will appear here</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = createDetailStyles({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  subText: {
    color: "#819087",
    marginTop: 10,
  },
});

export default AnalyticsScreen;
