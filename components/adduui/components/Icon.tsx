import * as React from "react";
import {
  I18nManager,
  Image,
  ImageSourcePropType,
  Platform,
} from "react-native";

import { Consumer as SettingsConsumer } from "../core/settings";
import { accessibilityProps } from "./MaterialCommunityIcon";
// import { useInternalTheme } from '../core/theming';
import type { ThemeProp } from "../types";

type IconSourceBase = string | ImageSourcePropType;

export type IconSource =
  | IconSourceBase
  | Readonly<{ source: IconSourceBase; direction: "rtl" | "ltr" | "auto" }>
  | ((props: IconProps & { color: string }) => React.ReactNode);

type IconProps = {
  size: number;
  allowFontScaling?: boolean;
};

const isImageSource = (source: any) =>
  // source is an object with uri
  (typeof source === "object" &&
    source !== null &&
    Object.prototype.hasOwnProperty.call(source, "uri") &&
    typeof source.uri === "string") ||
  // source is a module, e.g. - require('image')
  typeof source === "number" ||
  // image url on web
  (Platform.OS === "web" &&
    typeof source === "string" &&
    (source.startsWith("data:image") ||
      /\.(bmp|jpg|jpeg|png|gif|svg)$/.test(source)));

const getIconId = (source: any) => {
  if (
    typeof source === "object" &&
    source !== null &&
    Object.prototype.hasOwnProperty.call(source, "uri") &&
    typeof source.uri === "string"
  ) {
    return source.uri;
  }

  return source;
};

export const isValidIcon = (source: any) =>
  typeof source === "string" ||
  typeof source === "function" ||
  isImageSource(source);

export const isEqualIcon = (a: any, b: any) =>
  a === b || getIconId(a) === getIconId(b);

export type Props = IconProps & {
  source: any;

  color?: string;

  testID?: string;

  theme?: ThemeProp;
};

const Icon = ({
  source,
  color,
  size,
  theme: themeOverrides,
  testID,
  ...rest
}: Props) => {
  // const theme = useInternalTheme(themeOverrides);
  const direction =
    typeof source === "object" && source.direction && source.source
      ? source.direction === "auto"
        ? I18nManager.getConstants().isRTL
          ? "rtl"
          : "ltr"
        : source.direction
      : null;

  const s: any =
    typeof source === "object" && source.direction && source.source
      ? source.source
      : source;
  // const iconColor =
  //   color ||  theme.colors.onSurface
  const iconColor = color;
  if (isImageSource(s)) {
    return (
      <Image
        {...rest}
        testID={testID}
        source={s}
        style={[
          {
            transform: [{ scaleX: direction === "rtl" ? -1 : 1 }],
          },
          {
            width: size,
            height: size,
            tintColor: color,
            resizeMode: `contain`,
          },
        ]}
        {...accessibilityProps}
        accessibilityIgnoresInvertColors
      />
    );
  } else if (typeof s === "string") {
    return (
      <SettingsConsumer>
        {({ icon }) => {
          const IconImpl = icon;
          return IconImpl ? (
            <IconImpl
              name={s}
              color={iconColor}
              size={size}
              direction={direction}
              testID={testID}
            />
          ) : null;
        }}
      </SettingsConsumer>
    );
  } else if (typeof s === "function") {
    return s({ color: iconColor, size, direction, testID });
  }

  return null;
};

export default Icon;
