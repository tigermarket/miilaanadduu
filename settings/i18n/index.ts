//  // i18n.ts
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import * as Localization from "expo-localization";
// import i18n from "i18next";
// import { initReactI18next } from "react-i18next";

// // Import your translation files
// import translationEn from "./locales/en-US/translation.json";
// import translationEs from "./locales/es-ES/translation.json";
// import translationHi from "./locales/hi-IN/translation.json";
// import translationIt from "./locales/it-IT/translation.json";
// import translationPt from "./locales/pt-BR/translation.json";
// import translationRu from "./locales/ru-RU/translation.json";
// import translationZh from "./locales/zh-CN/translation.json";

// // Define resources
// const resources = {
//   "pt-BR": { translation: translationPt },
//   "en-US": { translation: translationEn },
//   "es-ES": { translation: translationEs },
//   "ru-RU": { translation: translationRu },
//   "zh-CN": { translation: translationZh },
//   "it-IT": { translation: translationIt },
//   "hi-IN": { translation: translationHi },
// };

// const initI18n = async () => {
//   // Try to load saved language from AsyncStorage
//   let savedLanguage = await AsyncStorage.getItem("language");

//   if (!savedLanguage) {
//     // Use Expo Localization API (SDK 54)
//     const locales = Localization.getLocales();
//     savedLanguage = locales[0]?.languageTag || "en-US";
//   }

//   i18n.use(initReactI18next).init({
//     compatibilityJSON: "v4",
//     resources,
//     lng: savedLanguage,
//     fallbackLng: "pt-BR", // fallback language
//     interpolation: {
//       escapeValue: false, // React already escapes
//     },
//   });

//   // Optional: handle RTL languages
//   // const isRTL = locales[0]?.isRTL;
//   // I18nManager.allowRTL(isRTL);
//   // I18nManager.forceRTL(isRTL);
// };

// initI18n();

// export default i18n;
// i18n.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translations
import translationEn from "./locales/en-US/translation.json";
import translationEs from "./locales/es-ES/translation.json";
import translationHi from "./locales/hi-IN/translation.json";
import translationIt from "./locales/it-IT/translation.json";
import translationPt from "./locales/pt-BR/translation.json";
import translationRu from "./locales/ru-RU/translation.json";
import translationZh from "./locales/zh-CN/translation.json";

const resources = {
  "pt-BR": { translation: translationPt },
  "en-US": { translation: translationEn },
  "es-ES": { translation: translationEs },
  "ru-RU": { translation: translationRu },
  "zh-CN": { translation: translationZh },
  "it-IT": { translation: translationIt },
  "hi-IN": { translation: translationHi },
};

// Detect device locale
const locales = Localization.getLocales();
const deviceLanguage = locales[0]?.languageTag || "en-US";

// Initialize i18n synchronously
i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage,
  fallbackLng: "pt-BR",
  interpolation: { escapeValue: false },
  compatibilityJSON: "v4",
});

// Persist language choice
export const setLanguage = async (lang: string) => {
  await AsyncStorage.setItem("language", lang);
  i18n.changeLanguage(lang);
};

// Load saved language at app start
// let savedLanguage: string | null = null;

// (async () => {
//   // const savedLanguage = await AsyncStorage.getItem("language");
//    if (typeof window !== "undefined") { savedLanguage = await AsyncStorage.getItem("language"); }
//   if (savedLanguage) {
//     i18n.changeLanguage(savedLanguage);
//   }
// })();
export const loadLanguage = async () => { 
  const savedLanguage = await AsyncStorage.getItem("language"); 
  if (savedLanguage) { i18n.changeLanguage(savedLanguage); } 
};

export default i18n;
