import "@/settings/i18n";
import { Stack } from "expo-router";
import React from "react";
import "react-native-reanimated";

export default function ProtectedLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
