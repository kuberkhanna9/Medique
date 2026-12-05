const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// React Native Elements uses the old icon import names. Expo's versions load
// their font assets inside Expo Go without requiring a custom native build.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const expoModule = moduleName.startsWith("react-native-vector-icons/")
    ? moduleName.replace("react-native-vector-icons/", "@expo/vector-icons/")
    : moduleName;
  return context.resolveRequest(context, expoModule, platform);
};

module.exports = config;
