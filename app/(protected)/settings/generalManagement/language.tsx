import { Screen, Text, useTheme } from "@/components/adduui";
import { Language } from "@/components/settings/language";
import React from "react";
import { View } from "react-native";

export default function language() {
  const theme = useTheme();
  return (
    <Screen
      title="Language settings"
      style={{ paddingHorizontal: 0, paddingLeft: 16 }}
    >
      <View style={{ paddingVertical: 12 }}>
        <Text style={{ color: theme.colors.outline }}>
          Choose default language for app
        </Text>
      </View>
      <Language />
    </Screen>
  );
}
