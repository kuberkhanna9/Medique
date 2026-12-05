import { Platform } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE as GOOGLE } from "react-native-maps";

// Expo Go on iPhone uses the built-in Apple Maps provider.
export const PROVIDER_GOOGLE = Platform.OS === "ios" ? undefined : GOOGLE;
export { Marker };
export default MapView;
