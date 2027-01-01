import type { ExpoConfig } from "expo/config";

const projectId = process.env.EXPO_PUBLIC_EAS_PROJECT_ID;
const config: ExpoConfig = {
  name: "AuroBot",
  slug: "aurobot",
  version: "0.0.1",
  scheme: "aurobotmobile",
  ios: { bundleIdentifier: "ai.aurobot.mobile", supportsTablet: true },
  android: { package: "ai.aurobot.mobile" },
  plugins: [
    "expo-router",
    "expo-secure-store",
    ["expo-notifications", { defaultChannel: "aurobot" }],
  ],
  extra: { ...(projectId ? { eas: { projectId } } : {}) },
};
export default config;
