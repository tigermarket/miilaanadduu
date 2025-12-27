import {
  Appbar,
  Card,
  Divider,
  List,
  Screen,
  useTheme,
} from "@/components/adduui";
import { brandColros } from "@/constants";
import { router, Stack } from "expo-router";
import React from "react";
import { SectionList, View } from "react-native";

const settingsSections = [
  {
    title: "Wallpaper and style",
    data: [
      {
        name: "Wallpaper",
        icon: "image",
        bgColor: "first",
        path: "/wallpaper",
      },
      {
        name: "Themes",
        icon: "palette",
        bgColor: "second",
        path: "/wallpaperAndStyle/themes",
      },
    ],
  },
  {
    title: "General management",
    data: [
      {
        name: "Language",
        icon: "translate",
        bgColor: "first",
        path: "/generalManagement/language",
      },
      {
        name: "Reset options",
        icon: "backup-restore",
        bgColor: "second",
        path: "/reset",
      },
    ],
  },
  {
    title: "Security and privacy",
    data: [
      { name: "Biometrics", icon: "fingerprint", bgColor: "first" },
      { name: "Permissions", icon: "shield-lock-outline", bgColor: "second" },
      { name: "Secure Folder", icon: "folder-lock", bgColor: "third" },
    ],
  },
  {
    title: "Battery and device care",
    data: [
      { name: "Battery", icon: "battery", bgColor: "first" },
      { name: "Storage", icon: "sd", bgColor: "second" },
      { name: "Memory", icon: "memory", bgColor: "third" },
    ],
  },
  {
    title: "Accessibility",
    data: [
      { name: "Vision", icon: "eye-outline", bgColor: "first" },
      { name: "Hearing", icon: "ear-hearing", bgColor: "second" },
      { name: "Interaction", icon: "gesture-tap", bgColor: "third" },
    ],
  },

  {
    title: "Connections",
    data: [
      { name: "Wi‑Fi", icon: "wifi", bgColor: "first" },
      { name: "Bluetooth", icon: "bluetooth", bgColor: "second" },
      { name: "Mobile networks", icon: "signal", bgColor: "third" },
      { name: "Hotspot & tethering", icon: "access-point", bgColor: "fourth" },
      { name: "NFC & contactless payments", icon: "nfc", bgColor: "fifth" },
    ],
  },
  {
    title: "Sounds and vibration",
    data: [
      { name: "Sound mode", icon: "volume-high", bgColor: "first" },
      { name: "Ringtone", icon: "music-note", bgColor: "second" },
      { name: "Vibration", icon: "vibrate", bgColor: "third" },
    ],
  },
  {
    title: "Notifications",
    data: [
      { name: "App notifications", icon: "bell-outline", bgColor: "first" },
      {
        name: "Do Not Disturb",
        icon: "minus-circle-outline",
        bgColor: "second",
      },
      { name: "Status bar", icon: "dots-horizontal", bgColor: "third" },
    ],
  },
  {
    title: "Display",
    data: [
      { name: "Brightness", icon: "brightness-6", bgColor: "first" },
      { name: "Dark mode", icon: "weather-night", bgColor: "second" },
      { name: "Font size & style", icon: "format-size", bgColor: "third" },
    ],
  },

  {
    title: "Software update",
    data: [{ name: "Update status", icon: "update", bgColor: "first" }],
  },
  {
    title: "About phone",
    data: [
      { name: "Device info", icon: "information-outline", bgColor: "first" },
    ],
  },
];

export default function SettingScreen() {
  const theme = useTheme();

  return (
    <Screen
      withScrollView={false}
      withHeader={false}
      style={{
        backgroundColor: theme.colors.inverseOnSurface,
        paddingHorizontal: 0,
      }}
      HeaderComponent={
        <Appbar.Header
          mode="medium"
          style={{ backgroundColor: theme.colors.inverseOnSurface }}
        >
          <Appbar.Content
            title="Settings"
            titleStyle={{
              fontSize: 24,
              fontWeight: "bold",
            }}
          />
        </Appbar.Header>
      }
    >
      <Stack.Screen options={{ headerShown: false }} />

      <SectionList
        style={{ marginTop: 12, marginHorizontal: 16 }}
        sections={settingsSections}
        keyExtractor={(item, index) => item.name + index}
        renderSectionHeader={({ section }) => (
          <Card
            mode="contained"
            style={{
              marginVertical: 12,
              backgroundColor: theme.colors.surface,
            }}
          >
            <Card.Content>
              {section.data.map((item, index) => (
                <React.Fragment key={item.name + index}>
                  <List.Item
                    style={{ alignItems: "flex-start" }}
                    title={item.name}
                    left={() => (
                      <View
                        style={{
                          height: 24,
                          width: 24,
                          borderRadius: 12,
                          backgroundColor: brandColros[item.bgColor],

                          justifyContent: "center",
                        }}
                      >
                        <List.Icon
                          color={theme.colors.onPrimary}
                          icon={item.icon}
                        />
                      </View>
                    )}
                    // left={(props) => (
                    //   <List.Icon
                    //     {...props}
                    //     icon={item.icon}
                    //     style={{
                    //       width: 40,
                    //       height: 40,

                    //       backgroundColor: theme.colors.primary,
                    //     }}
                    //   />
                    // )}
                    onPress={() => router.push("/settings" + item?.path || "")}
                  />
                  {index < section.data.length - 1 && (
                    <Divider style={{ marginLeft: 40, marginRight: 16 }} />
                  )}
                </React.Fragment>
              ))}
            </Card.Content>
          </Card>
        )}
        renderItem={() => null} // disable default item rendering
      />
    </Screen>
  );
}
