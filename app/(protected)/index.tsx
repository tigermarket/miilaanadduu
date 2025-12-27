import { AppGrid } from "@/components";
import { Card, IconButton, useTheme } from "@/components/adduui";
import { brandColros } from "@/constants";
import { router } from "expo-router";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";

const topLists = [
  { path: "settings", icon: "cog" },

  { path: "notifications", icon: "bell-outline" },
  { path: "account", icon: "account-settings" },
];
const appLists = [
  {
    path: "miilaanPromotion",
    appImage: require(`@/assets/images/react-logo.png`),
    appName: "MiilProm",
    bgColor: "first",
  },

  {
    path: "miilaanCommerce",
    appImage: require(`@/assets/images/react-logo.png`),
    appName: "MiilCom",
    bgColor: "second",
  },
  {
    path: "miilaanEducation",
    appImage: require(`@/assets/images/react-logo.png`),
    appName: "Miiledu",
    bgColor: "third",
  },
  {
    path: "miilaanEntertainment",
    appImage: require(`@/assets/images/react-logo.png`),
    appName: "Miilenter",
    bgColor: "fourth",
  },

  {
    path: "miilaanAdminstration",
    appImage: require(`@/assets/images/react-logo.png`),
    appName: "Miilad",
    bgColor: "fifth",
  },
  {
    path: "miilaanHospital",
    appImage: require(`@/assets/images/react-logo.png`),
    appName: "Miilhos",
    bgColor: "second",
  },
];
export default function HomeScreen() {
  const theme = useTheme();
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        style={styles.bcImageContainer}
        source={require("@/assets/backgroundImage/first.png")}
      >
        <View style={styles.container}>
          <Card
            mode="contained"
            style={{
              marginHorizontal: 24,

              backgroundColor: "rgba(0,0,0,0.1)",
            }}
          >
            <Card.Content style={styles.topContainer}>
              {topLists.map((item: any) => (
                <IconButton
                  size={40}
                  key={item.icon}
                  icon={item.icon}
                  style={{
                    backgroundColor: brandColros.first,
                    marginVertical: 0,
                  }}
                  iconColor={theme.colors.onPrimary}
                  onPress={() => router.push(`/${item.path}`)}
                />
              ))}
            </Card.Content>
          </Card>
          <View>
            <AppGrid appLists={appLists} />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  bcImageContainer: {
    resizeMode: "contain",
    flex: 1,
  },
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.2)",

    justifyContent: "center",
    gap: 24,
  },
  topContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },

  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
