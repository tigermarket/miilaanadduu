import { MD3Theme } from "@/components/adduui";
import * as React from "react";

export const PreferencesContext = React.createContext<{
  toggleTheme: () => void;
  toggleRtl: () => void;
  toggleThemeVersion: () => void;
  toggleCollapsed: () => void;
  toggleCustomFont: () => void;
  toggleRippleEffect: () => void;
  toggleShouldUseDeviceColors?: () => void;
  theme: MD3Theme;
  rtl: boolean;
  collapsed: boolean;
  customFontLoaded: boolean;
  rippleEffectEnabled: boolean;
  shouldUseDeviceColors?: boolean;
} | null>(null);
export const { Provider, Consumer } = PreferencesContext;
