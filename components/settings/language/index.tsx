// import AsyncStorage from "@react-native-async-storage/async-storage";
// import React, { useEffect } from "react";
// import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

// import { useTranslation } from "react-i18next";

// import Brasil from "./flags/Brasil";
// import China from "./flags/China";
// import India from "./flags/India";
// import Italy from "./flags/Italy";
// import Russian from "./flags/Russian";
// import Spain from "./flags/Spain";
// import USA from "./flags/USA";

// const flags = [
//   { component: Brasil, lang: "pt-BR", name: "Brasil" },
//   { component: USA, lang: "en-US", name: "USA" },
//   { component: Russian, lang: "ru-RU", name: "Russia" },
//   { component: China, lang: "zh-CN", name: "China" },
//   { component: Spain, lang: "es-ES", name: "Spain" },
//   { component: Italy, lang: "it-IT", name: "Italy" },
//   { component: India, lang: "hi-IN", name: "India" },
// ];

// export function Language() {
//   const { i18n, t } = useTranslation();
//   const currentLanguage = i18n.language;

//   useEffect(() => {
//     const loadLanguage = async () => {
//       const savedLanguage = await AsyncStorage.getItem("language");
//       if (savedLanguage) {
//         i18n.changeLanguage(savedLanguage);
//       }
//     };
//     loadLanguage();
//   }, [i18n]);

//   const changeLanguage = async (lang: string) => {
//     await AsyncStorage.setItem("language", lang);
//     i18n.changeLanguage(lang);
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.flagsContainer}
//       >
//         {flags.map(({ component: Flag, lang, name }) => (
//           <TouchableOpacity
//             key={name}
//             onPress={() => changeLanguage(lang)}
//             style={[
//               styles.flag,
//               currentLanguage === lang && styles.activeFlag,
//               currentLanguage !== lang && styles.inactiveFlag,
//             ]}
//           >
//             <Flag width={45} height={45} />
//           </TouchableOpacity>
//         ))}
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     justifyContent: "center",
//   },
//   flagsContainer: {
//     flexDirection: "row",
//     paddingVertical: 10,
//   },
//   flag: {
//     paddingHorizontal: 10,
//   },
//   activeFlag: {
//     transform: [{ scale: 1.2 }],
//   },
//   inactiveFlag: {
//     opacity: 0.5,
//   },
//   text: {
//     fontSize: 22,
//     lineHeight: 32,
//     marginTop: -6,
//   },
// });
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, View } from "react-native";

// Flag components (SVG/React components)
import { Button, Divider, List, Menu, useTheme } from "@/components/adduui";
import { brandColros } from "@/constants";
import Brasil from "./flags/Brasil";
import China from "./flags/China";
import India from "./flags/India";
import Italy from "./flags/Italy";
import Russian from "./flags/Russian";
import Spain from "./flags/Spain";
import USA from "./flags/USA";

/**
 * Flags and language options
 * - component: rendered flag
 * - lang: i18n language code
 * - name: human‑readable label
 */
const languageOptions = [
  { component: Brasil, lang: "pt-BR", name: "Português (Brasil)" },
  { component: USA, lang: "en-US", name: "English (US)" },
  { component: Russian, lang: "ru-RU", name: "Русский" },
  { component: China, lang: "zh-CN", name: "中文 (简体)" },
  { component: Spain, lang: "es-ES", name: "Español (España)" },
  { component: Italy, lang: "it-IT", name: "Italiano" },
  { component: India, lang: "hi-IN", name: "हिन्दी" },
];

type AppItem = {
  id: string;
  name: string;
  path: string;
  logo: any; // ImageSourcePropType or require()
  appBgColor?: string;
  desc?: string;
};

// Sample six apps (replace logos with your actual assets)
const apps: AppItem[] = [
  {
    id: "commerce",
    name: "MiilCom",
    desc: "Shop and manage your orders",
    path: "/commerce",
    logo: require("@/assets/images/react-logo.png"),
    appBgColor: "first",
  },
  {
    id: "admin",
    name: "Miilad",
    desc: "Administer your platform",
    path: "/admin",
    logo: require("@/assets/images/react-logo.png"),
    appBgColor: "second",
  },
  {
    id: "education",
    name: "Miiledu",
    desc: "Learn and grow",
    path: "/education",
    logo: require("@/assets/images/react-logo.png"),
    appBgColor: "third",
  },
  {
    id: "entertainment",
    name: "Miilenter",
    desc: "Movies, music, and more",
    path: "/entertainment",
    logo: require("@/assets/images/react-logo.png"),
    appBgColor: "fourth",
  },
  {
    id: "health",
    name: "Miilhos",
    desc: "Track your wellness",
    path: "/health",
    logo: require("@/assets/images/react-logo.png"),
    appBgColor: "fifth",
  },
  {
    id: "promotion",
    name: "Miilprom",
    desc: "Promote your content",
    path: "/promotion",
    logo: require("@/assets/images/react-logo.png"),
    appBgColor: "first",
  },
];

type AppLanguageMap = Record<string, string>;

const STORAGE_KEY = "perAppLanguages";

export function Language() {
  const theme = useTheme();
  const { i18n } = useTranslation();

  const [appLanguages, setAppLanguages] = useState<AppLanguageMap>({});
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Default language per app (fallback to i18n current language)
  const defaultLang = i18n.language || "en-US";

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: AppLanguageMap = JSON.parse(raw);
          setAppLanguages(parsed);
        } else {
          // Initialize with default language for all apps
          const initial: AppLanguageMap = apps.reduce((acc, app) => {
            acc[app.id] = defaultLang;
            return acc;
          }, {} as AppLanguageMap);
          setAppLanguages(initial);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        }
      } catch {
        // If storage fails, keep in memory defaults
        const initial: AppLanguageMap = apps.reduce((acc, app) => {
          acc[app.id] = defaultLang;
          return acc;
        }, {} as AppLanguageMap);
        setAppLanguages(initial);
      }
    };
    load();
  }, [defaultLang]);

  const langByCode = useMemo(() => {
    const map: Record<string, (typeof languageOptions)[number]> = {};
    for (const opt of languageOptions) map[opt.lang] = opt;
    return map;
  }, []);

  const setLanguageForApp = async (appId: string, lang: string) => {
    const next = { ...appLanguages, [appId]: lang };
    setAppLanguages(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    // Optional: if you want the global UI to reflect the most recently changed app language:
    // i18n.changeLanguage(lang);
  };

  const renderRight = (appId: string) => {
    const currentLangCode = appLanguages[appId] || defaultLang;
    const current = langByCode[currentLangCode] || languageOptions[1]; // fallback to English

    const FlagComp = current.component;

    return (
      <Menu
        mode="flat"
        visible={openMenu === appId}
        onDismiss={() => setOpenMenu(null)}
        anchor={
          <Button
            mode="text"
            compact
            onPress={() => setOpenMenu(appId)}
            contentStyle={styles.langButtonContent}
            icon={() => (
              <View style={styles.flagBox}>
                <FlagComp width={18} height={18} />
              </View>
            )}
          >
            {current.lang}
          </Button>
        }
      >
        {languageOptions.map((opt) => {
          const OptFlag = opt.component;
          const selected = opt.lang === currentLangCode;
          return (
            <Menu.Item
              key={opt.lang}
              onPress={() => {
                setOpenMenu(null);
                setLanguageForApp(appId, opt.lang);
              }}
              title={opt.name}
              leadingIcon={() => (
                <View style={styles.menuFlagBox}>
                  <OptFlag width={18} height={18} />
                </View>
              )}
              // visually indicate selected
              trailingIcon={selected ? "check" : undefined}
            />
          );
        })}
      </Menu>
    );
  };

  return (
    <View style={styles.container}>
      {apps.map((app, idx) => {
        const isLast = idx === apps.length - 1;
        return (
          <View key={app.id} style={[styles.sectionCard]}>
            <List.Item
              style={[styles.item]}
              title={app.name}
              description={app.desc}
              descriptionStyle={{ color: theme.colors.outline }}
              left={() => (
                <View style={styles.leftIconWrapper}>
                  <View
                    style={[
                      styles.leftIconBg,
                      { backgroundColor: brandColros[app.appBgColor] },
                    ]}
                  >
                    <Image source={app.logo} style={styles.appLogo} />
                  </View>
                </View>
              )}
              right={() => renderRight(app.id)}
            />
            {!isLast && <Divider style={styles.divider} />}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingTop: 12,
  },
  sectionCard: {
    overflow: "hidden",
  },
  item: {
    // paddingHorizontal: 16,
    paddingVertical: 10,
  },
  divider: {
    marginLeft: 56,
    marginRight: 24,
  },
  leftIconWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  leftIconBg: {
    height: 40,
    width: 40,
    borderRadius: 20,

    alignItems: "center",
    justifyContent: "center",
  },
  appLogo: {
    height: 24,
    width: 24,
    borderRadius: 6,
    resizeMode: "contain",
  },
  langButton: {
    alignSelf: "center",
  },
  langButtonContent: {
    paddingHorizontal: 0,
  },
  flagBox: {
    height: 20,
    width: 20,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  menuFlagBox: {
    height: 20,
    width: 20,
    borderRadius: 10,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
});
