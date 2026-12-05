import React, { useState } from "react";
import { createNavigationContainerRef } from "@react-navigation/native";
import { ThemeProvider } from "react-native-elements";
import Workspace from "./src/design/Workspace";
import { theme, colors } from "./src/design/theme";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Icon } from "react-native-elements";
import { ProfileProvider } from "./src/context/ProfileContext";

import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import ChatScreen from "./src/screens/ChatScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import SearchScreen from "./src/screens/SearchScreen";
import HealthScreen from "./src/screens/HealthScreen";
import VaccinationRecordsScreen from "./src/screens/VaccinationRecordsScreen";
import PersonalInfoScreen from "./src/screens/profile/PersonalInfoScreen";
import SecurityScreen from "./src/screens/profile/SecurityScreen";
import NotificationsScreen from "./src/screens/profile/NotificationsScreen";
import PrivacyScreen from "./src/screens/profile/PrivacyScreen";
import PdfSummaryScreen from "./src/screens/PdfSummaryScreen";
import MedicalRecordsScreen from "./src/screens/MedicalRecordsScreen";
import MedicationsScreen from "./src/screens/MedicationsScreen";
import HealthMetricsScreen from "./src/screens/HealthMetricsScreen";
import CompleteProfileScreen from "./src/screens/CompleteProfileScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => (
  <Tab.Navigator tabBar={() => null} screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Search" component={SearchScreen} />
    <Tab.Screen name="Health" component={HealthScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const navRef = createNavigationContainerRef();
export default function App() {
  const [route, setRoute] = useState("Login");
  const navigate = (name) => {
    if (!navRef.isReady()) return;
    if (["Dashboard", "Health", "Search", "Profile"].includes(name))
      navRef.navigate("MainApp", { screen: name });
    else navRef.navigate(name);
  };

  return (
    <ThemeProvider theme={theme}>
      <SafeAreaProvider>
        <ProfileProvider>
          <NavigationContainer
            ref={navRef}
            onReady={() => setRoute(navRef.getCurrentRoute()?.name || "Login")}
            onStateChange={() =>
              setRoute(navRef.getCurrentRoute()?.name || "Login")
            }
          >
            <Workspace
              route={route}
              navigate={navigate}
              back={() =>
                navRef.canGoBack() ? navRef.goBack() : navigate("Dashboard")
              }
            >
              <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                  headerShown: false,
                }}
              >
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Signup" component={SignupScreen} />
                <Stack.Screen name="MainApp" component={TabNavigator} />
                <Stack.Screen
                  name="CompleteProfile"
                  component={CompleteProfileScreen}
                  options={{
                    headerShown: false,
                    title: "Complete Your Profile",
                  }}
                />
                <Stack.Screen
                  name="Chat"
                  component={ChatScreen}
                  options={{
                    headerShown: false,
                    title: "Health Assistant",
                  }}
                />
                <Stack.Screen
                  name="PersonalInfo"
                  component={PersonalInfoScreen}
                  options={{
                    headerShown: false,
                    title: "Personal Information",
                  }}
                />
                <Stack.Screen
                  name="Security"
                  component={SecurityScreen}
                  options={{
                    headerShown: false,
                    title: "Security Settings",
                  }}
                />
                <Stack.Screen
                  name="Notifications"
                  component={NotificationsScreen}
                  options={{
                    headerShown: false,
                    title: "Notification Settings",
                  }}
                />
                <Stack.Screen
                  name="Privacy"
                  component={PrivacyScreen}
                  options={{
                    headerShown: false,
                    title: "Privacy Settings",
                  }}
                />
                <Stack.Screen
                  name="VaccinationRecords"
                  component={VaccinationRecordsScreen}
                  options={{
                    headerShown: false,
                    title: "Vaccination Records",
                  }}
                />
                <Stack.Screen
                  name="PdfSummary"
                  component={PdfSummaryScreen}
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="MedicalRecords"
                  component={MedicalRecordsScreen}
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="Medications"
                  component={MedicationsScreen}
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="HealthMetrics"
                  component={HealthMetricsScreen}
                  options={{ headerShown: false }}
                />
              </Stack.Navigator>
            </Workspace>
          </NavigationContainer>
        </ProfileProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
