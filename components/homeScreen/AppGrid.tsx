import { FlatList, Image, Pressable, View } from "react-native";

import { brandColros } from "@/constants";
import { useRouter } from "expo-router"; // assuming expo-router
import { Text, useTheme } from "../adduui";

export default function AppGrid({ appLists }: { appLists: any[] }) {
  const router = useRouter();
  const theme = useTheme();

  return (
    <FlatList
      data={appLists}
      keyExtractor={(_, index) => index.toString()}
      numColumns={3}
      contentContainerStyle={{
        paddingVertical: 16,
      }}
      columnWrapperStyle={{
        justifyContent: "space-around",
      }}
      renderItem={({ item }) => (
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginVertical: 16,
            gap: 12,
          }}
        >
          <Pressable
            onPress={() => router.replace(`/${item.path}`)}
            style={{
              padding: 4,
              borderRadius: 28,
              backgroundColor: brandColros[item.bgColor],
            }}
          >
            <Image
              style={{
                height: 60,
                width: 60,
              }}
              source={item?.appImage}
            />
          </Pressable>
          <Text variant="titleLarge" style={{ color: theme.colors.onPrimary }}>
            {item.appName}
          </Text>
        </View>
      )}
    />
  );
}
