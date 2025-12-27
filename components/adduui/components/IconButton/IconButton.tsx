import * as React from "react";
import {
  Animated,
  ColorValue,
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

import { useInternalTheme } from "../../core/theming";
import type { $RemoveChildren, ThemeProp } from "../../types";
import { forwardRef } from "../../utils/forwardRef";
import ActivityIndicator from "../ActivityIndicator";
import CrossFadeIcon from "../CrossFadeIcon";
import Icon, { IconSource } from "../Icon";
import Surface from "../Surface";
import TouchableRipple from "../TouchableRipple/TouchableRipple";
import { getIconButtonColor } from "./utils";

const PADDING = 8;

type IconButtonMode = "outlined" | "contained" | "contained-tonal";

export type Props = Omit<$RemoveChildren<typeof TouchableRipple>, "style"> & {
  icon: IconSource;

  mode?: IconButtonMode;

  iconColor?: string;

  containerColor?: string;

  rippleColor?: ColorValue;

  selected?: boolean;

  size?: number;

  disabled?: boolean;

  animated?: boolean;

  accessibilityLabel?: string;

  contentStyle?: StyleProp<ViewStyle>;

  onPress?: (e: GestureResponderEvent) => void;
  style?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
  ref?: React.RefObject<View>;

  testID?: string;

  theme?: ThemeProp;

  loading?: boolean;
};

const IconButton = forwardRef<View, Props>(
  (
    {
      icon,
      iconColor: customIconColor,
      containerColor: customContainerColor,
      rippleColor: customRippleColor,
      size = 24,
      accessibilityLabel,
      disabled,
      onPress,
      selected = false,
      animated = false,
      mode,
      style,
      theme: themeOverrides,
      testID = "icon-button",
      loading = false,
      contentStyle,
      ...rest
    }: Props,
    ref
  ) => {
    const theme = useInternalTheme(themeOverrides);

    const IconComponent = animated ? CrossFadeIcon : Icon;

    const { iconColor, rippleColor, backgroundColor, borderColor } =
      getIconButtonColor({
        theme,
        disabled,
        selected,
        mode,
        customIconColor,
        customContainerColor,
        customRippleColor,
      });

    const buttonSize = size + 2 * PADDING;

    const {
      borderWidth = mode === "outlined" && !selected ? 1 : 0,
      borderRadius = buttonSize / 2,
    } = (StyleSheet.flatten(style) || {}) as ViewStyle;

    const borderStyles = {
      borderWidth,
      borderRadius,
      borderColor,
    };

    return (
      <Surface
        ref={ref}
        testID={`${testID}-container`}
        style={[
          {
            backgroundColor,
            width: buttonSize,
            height: buttonSize,
          },
          styles.container,
          borderStyles,
          disabled && styles.disabled,
          style,
        ]}
        container
        {...{ elevation: 0 }}
      >
        <TouchableRipple
          borderless
          centered
          onPress={onPress}
          rippleColor={rippleColor}
          accessibilityLabel={accessibilityLabel}
          style={[styles.touchable, contentStyle]}
          // @ts-expect-error We keep old a11y props for backwards compat with old RN versions
          accessibilityTraits={disabled ? ["button", "disabled"] : "button"}
          accessibilityComponentType="button"
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          disabled={disabled}
          hitSlop={
            TouchableRipple.supported
              ? { top: 10, left: 10, bottom: 10, right: 10 }
              : { top: 6, left: 6, bottom: 6, right: 6 }
          }
          testID={testID}
          {...rest}
        >
          {loading ? (
            <ActivityIndicator size={size} color={iconColor} />
          ) : (
            <IconComponent color={iconColor} source={icon} size={size} />
          )}
        </TouchableRipple>
      </Surface>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    margin: 6,
    elevation: 0,
  },
  touchable: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.32,
  },
});

export default IconButton;
