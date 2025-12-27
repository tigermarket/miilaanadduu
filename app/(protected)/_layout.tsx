import "@/settings/i18n";
import { Stack } from "expo-router";
import React from "react";
import "react-native-reanimated";

export const unstable_settings = {
  anchor: "index",
};

export default function ProtectedLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
