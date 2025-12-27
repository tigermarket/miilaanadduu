// import React from 'react';
// import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
// import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// interface BaseScreenProps {
//   children: React.ReactNode;
//   withHeader?: boolean;
//   HeaderComponent?: React.ReactElement | React.ComponentType<any> | null;
//   backgroundColor?: string;
//   style?: StyleProp<ViewStyle>;
// }

// const BaseScreen: React.FC<BaseScreenProps> = ({
//   children,
//   withHeader = false,
//   HeaderComponent,
//   backgroundColor = '#fff',
//   style,
// }) => {
//   const insets = useSafeAreaInsets();

//   return (
//     <SafeAreaView style={[styles.container, { backgroundColor }]}>
//       {withHeader && HeaderComponent ? (
//         <View style={styles.header}>
//           {typeof HeaderComponent === 'function' ? (
//             <HeaderComponent />
//           ) : (
//             HeaderComponent
//           )}
//         </View>
//       ) : null}

//       <View
//         style={[
//           styles.content,
//           {
//             paddingBottom: insets.bottom + 16,
//             paddingHorizontal: 16,
//           },
//           style,
//         ]}
//       >
//         {children}
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   header: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#ddd',
//   },
//   content: {
//     flex: 1,
//   },
// });

// export default BaseScreen;
import { useAdduTheme } from "@/hooks";
import * as React from "react";
import {
  Platform,
  ScrollView,
  ScrollViewProps,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Appbar from "../components/Appbar";

type Props = ScrollViewProps & {
  children: React.ReactNode;
  withHeader?: boolean;
  withScrollView?: boolean;
  title?: string;
  backAction?: boolean;
  HeaderComponent?: React.ReactElement | React.ComponentType<any> | null;
  RightComponent?: React.ReactElement | React.ComponentType<any> | null;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export default function Screen({
  children,
  withScrollView = true,
  withHeader = true,
  backAction = true,
  title,
  HeaderComponent,
  RightComponent,
  style,
  contentContainerStyle,
  ...rest
}: Props) {
  const theme = useAdduTheme();

  const insets = useSafeAreaInsets();

  const containerStyle = [
    styles.container,
    {
      backgroundColor: theme.colors.background,
      paddingBottom: insets.bottom,
      // paddingLeft: insets.left,
      // paddingRight: insets.left,
      paddingHorizontal: Platform.OS === "ios" ? 20 : 16,
    },
  ];

  return (
    <>
      {withScrollView ? (
        <View style={{ flex: 1 }}>
          {withHeader && (
            <Appbar.Header>
              {backAction && (
                <Appbar.BackAction onPress={() => router.back()} />
              )}

              <Appbar.Content title={title} />
              {typeof RightComponent === "function" ? (
                <RightComponent />
              ) : (
                RightComponent
              )}
            </Appbar.Header>
          )}
          {typeof HeaderComponent === "function" ? (
            <HeaderComponent />
          ) : (
            HeaderComponent
          )}

          <ScrollView
            {...rest}
            contentContainerStyle={contentContainerStyle}
            keyboardShouldPersistTaps="always"
            alwaysBounceVertical={false}
            showsVerticalScrollIndicator={false}
            style={[containerStyle, style]}
          >
            {children}
          </ScrollView>
        </View>
      ) : (
        <View style={[containerStyle, style]}>
          {withHeader && (
            <Appbar.Header>
              <Appbar.BackAction />
              <Appbar.Content title={title} />
              {typeof RightComponent === "function" ? (
                <RightComponent />
              ) : (
                RightComponent
              )}
            </Appbar.Header>
          )}
          {typeof HeaderComponent === "function" ? (
            <HeaderComponent />
          ) : (
            HeaderComponent
          )}
          {children}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
