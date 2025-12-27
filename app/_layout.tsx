import { AdduProvider, MD3DarkTheme, MD3LightTheme } from "@/components/adduui";
import { PreferenceProvider } from "@/settings";
import "@/settings/i18n";
import { loadLanguage } from "@/settings/i18n";
import {
  CombinedDarkTheme,
  CombinedDefaultTheme,
  createConfiguredFontNavigationTheme,
  createConfiguredFontTheme,
} from "@/utils/themes";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import "react-native-reanimated";

// export const unstable_settings = {
//   anchor: "(tabs)",
// };
const PERSISTENCE_KEY = "NAVIGATION_STATE";
const PREFERENCES_KEY = "APP_PREFERENCES";
const noop = () => {};
export default function RootLayout() {
  useEffect(() => {
    loadLanguage();
  }, []);
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const theme = React.useMemo(() => {
    return isDarkMode ? MD3DarkTheme : MD3LightTheme;
  }, [isDarkMode]);
  const [initialState, setInitialState] = React.useState<any>();
  const [isReady, setIsReady] = React.useState(false);
  React.useEffect(() => {
    const restoreState = async () => {
      try {
        const savedStateString = await AsyncStorage.getItem(PERSISTENCE_KEY);
        const state = JSON.parse(savedStateString || "");
        setInitialState(state);
      } catch (e) {
        // ignore error
      } finally {
        setIsReady(true);
      }
    };

    if (!isReady) {
      restoreState();
    }
  }, [isReady]);
  React.useEffect(() => {
    const restorePrefs = async () => {
      try {
        const prefString = await AsyncStorage.getItem(PREFERENCES_KEY);
        const preferences = JSON.parse(prefString || "");

        if (preferences) {
          setIsDarkMode(preferences.theme === "dark");
        }
      } catch (e) {
        // ignore error
      }
    };

    restorePrefs();
  }, []);
  React.useEffect(() => {
    const savePrefs = async () => {
      try {
        await AsyncStorage.setItem(
          PREFERENCES_KEY,
          JSON.stringify({
            theme: isDarkMode ? "dark" : "light",
          })
        );
      } catch (e) {
        // ignore error
      }
    };

    savePrefs();
  }, [isDarkMode]);
  const [themeVersion, setThemeVersion] = React.useState<2 | 3>(3);
  const [collapsed, setCollapsed] = React.useState(false);
  const [customFontLoaded, setCustomFont] = React.useState(false);
  const [rippleEffectEnabled, setRippleEffectEnabled] = React.useState(true);
  const preferences = React.useMemo(
    () => ({
      toggleTheme: () => setIsDarkMode((oldValue) => !oldValue),
      toggleThemeVersion: () => {
        setCustomFont(false);
        setCollapsed(false);
        setThemeVersion((oldThemeVersion) => (oldThemeVersion === 2 ? 3 : 2));
        setRippleEffectEnabled(true);
      },
      toggleCollapsed: () => setCollapsed(!collapsed),
      toggleCustomFont: () => setCustomFont(!customFontLoaded),
      toggleRippleEffect: () => setRippleEffectEnabled(!rippleEffectEnabled),
      theme,
      collapsed,
      customFontLoaded,
      rippleEffectEnabled,
      // noop for web, specified to avoid type errors
      toggleRtl: noop,
      toggleShouldUseDeviceColors: noop,
      rtl: false,
      shouldUseDeviceColors: false,
    }),
    [theme, collapsed, customFontLoaded, rippleEffectEnabled]
  );
  // const [fontsLoaded] = useFonts({
  //   Abel: require('../assets/fonts/Abel-Regular.ttf'),
  // });
  // if (!isReady && !fontsLoaded) {
  //     return null;
  //   }
  const combinedTheme = isDarkMode ? CombinedDarkTheme : CombinedDefaultTheme;
  const configuredFontTheme = createConfiguredFontTheme(combinedTheme);
  const configuredFontNavigationTheme =
    createConfiguredFontNavigationTheme(combinedTheme);

  return (
    <AdduProvider
      settings={{ rippleEffectEnabled: preferences.rippleEffectEnabled }}
      theme={customFontLoaded ? configuredFontTheme : theme}
    >
      <PreferenceProvider value={preferences}>
        <Stack>
          <Stack.Screen name="(public)" options={{ headerShown: false }} />
          <Stack.Screen name="(protected)" options={{ headerShown: false }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </PreferenceProvider>
    </AdduProvider>
  );
}
