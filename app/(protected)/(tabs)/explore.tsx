import { StyleSheet, View } from "react-native";

import { Button, Text } from "@/components/adduui";

export default function TabTwoScreen() {
  return (
    <View>
      <Text>home.title</Text>
      <Text>home.welcome</Text>
      {/* <Button mode="contained" onPress={() => console.log("something")}>
        language{" "}
      </Button> */}
      <Button mode="contained">language</Button>
      <Button mode="contained">language</Button>
      <Button mode="contained">language</Button>
      <Button mode="contained">language</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
