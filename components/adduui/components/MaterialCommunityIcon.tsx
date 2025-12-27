import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as React from "react";
import { ComponentProps } from "react";
import { Platform, Role, StyleSheet } from "react-native";
import { black } from "../styles/themes/colors";

export type IconProps = {
  name: ComponentProps<typeof MaterialCommunityIcons>["name"];
  color?: string;
  size: number;
  direction: "rtl" | "ltr";
  allowFontScaling?: boolean;
  testID?: string;
};

type AccessibilityProps =
  | {
      role?: Role;
      focusable?: boolean;
    }
  | {
      accessibilityElementsHidden?: boolean;
      importantForAccessibility?: "auto" | "yes" | "no" | "no-hide-descendants";
    };

export const accessibilityProps: AccessibilityProps =
  Platform.OS === "web"
    ? {
        role: "img",
        focusable: false,
      }
    : {
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      };

const DefaultIcon = ({
  name,
  color = black,
  size,
  direction,
  allowFontScaling,
  testID,
}: IconProps) => {
  return (
    <MaterialCommunityIcons
      allowFontScaling={allowFontScaling}
      name={name}
      color={color}
      size={size}
      style={[
        {
          transform: [{ scaleX: direction === "rtl" ? -1 : 1 }],
          lineHeight: size,
        },
        styles.icon,
      ]}
      pointerEvents="none"
      testID={testID}
      {...accessibilityProps}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    backgroundColor: "transparent",
  },
});

export default DefaultIcon;
