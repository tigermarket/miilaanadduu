import * as React from "react";
import {
  AccessibilityRole,
  Animated,
  ColorValue,
  GestureResponderEvent,
  Platform,
  PressableAndroidRippleConfig,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

import color from "../../utils/color";

import { useInternalTheme } from "../../core/theming";
import type { $Omit, ThemeProp } from "../../types";
import hasTouchHandler from "../../utils/hasTouchHandler";
import { splitStyles } from "../../utils/splitStyles";
import ActivityIndicator from "../ActivityIndicator";
import Icon, { IconSource } from "../Icon";
import Surface from "../Surface";
import TouchableRipple, {
  Props as TouchableRippleProps,
} from "../TouchableRipple/TouchableRipple";
// import Text from '../Typography/Text';

import { Text } from "../..";
import {
  ButtonMode,
  getButtonColors,
  getButtonTouchableRippleStyle,
} from "./utils";
export type Props = $Omit<React.ComponentProps<typeof Surface>, "mode"> & {
  mode?: "text" | "outlined" | "contained" | "elevated" | "contained-tonal";

  dark?: boolean;

  compact?: boolean;

  color?: string;

  buttonColor?: string;

  textColor?: string;

  rippleColor?: ColorValue;

  loading?: boolean;

  icon?: IconSource;

  disabled?: boolean;

  children: React.ReactNode;

  uppercase?: boolean;

  background?: PressableAndroidRippleConfig;

  accessibilityLabel?: string;

  accessibilityHint?: string;

  accessibilityRole?: AccessibilityRole;

  onPress?: (e: GestureResponderEvent) => void;

  onPressIn?: (e: GestureResponderEvent) => void;

  onPressOut?: (e: GestureResponderEvent) => void;

  onLongPress?: (e: GestureResponderEvent) => void;

  delayLongPress?: number;

  contentStyle?: StyleProp<ViewStyle>;

  maxFontSizeMultiplier?: number;

  hitSlop?: TouchableRippleProps["hitSlop"];
  style?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;

  labelStyle?: StyleProp<TextStyle>;

  theme?: ThemeProp;

  touchableRef?: React.RefObject<View>;

  testID?: string;
};
function Button(
  {
    disabled,
    compact,
    mode = "text",
    dark,
    loading,
    icon,
    buttonColor: customButtonColor,
    textColor: customTextColor,
    rippleColor: customRippleColor,
    children,
    accessibilityLabel,
    accessibilityHint,
    accessibilityRole = "button",
    hitSlop,
    onPress,
    onPressIn,
    onPressOut,
    onLongPress,
    delayLongPress,
    style,
    theme: themeOverrides,
    uppercase: uppercaseProp,
    contentStyle,
    labelStyle,
    testID = "button",
    accessible,
    background,
    maxFontSizeMultiplier,
    touchableRef,
    ...rest
  }: Props,
  ref: React.ForwardedRef<View>
) {
  const theme = useInternalTheme(themeOverrides);
  const isMode = React.useCallback(
    (modeToCompare: ButtonMode) => mode === modeToCompare,
    [mode]
  );
  const { roundness, animation } = theme;
  const uppercase = uppercaseProp ?? false;
  const isWeb = Platform.OS === "web";

  const hasPassedTouchHandler = hasTouchHandler({
    onPress,
    onPressIn,
    onPressOut,
    onLongPress,
  });

  const isElevationEntitled = !disabled && isMode("elevated");
  const initialElevation = 1;
  const activeElevation = 2;

  const { current: elevation } = React.useRef<Animated.Value>(
    new Animated.Value(isElevationEntitled ? initialElevation : 0)
  );

  React.useEffect(() => {
    Animated.timing(elevation, {
      toValue: isElevationEntitled ? initialElevation : 0,
      duration: 0,
      useNativeDriver: true,
    });
  }, [isElevationEntitled, elevation, initialElevation]);

  const handlePressIn = (e: GestureResponderEvent) => {
    onPressIn?.(e);
    if (isMode("elevated")) {
      const { scale } = animation;
      Animated.timing(elevation, {
        toValue: activeElevation,
        duration: 200 * scale,
        useNativeDriver:
          isWeb || Platform.constants.reactNativeVersion.minor <= 72,
      }).start();
    }
  };

  const handlePressOut = (e: GestureResponderEvent) => {
    onPressOut?.(e);
    if (isMode("elevated")) {
      const { scale } = animation;
      Animated.timing(elevation, {
        toValue: initialElevation,
        duration: 150 * scale,
        useNativeDriver:
          isWeb || Platform.constants.reactNativeVersion.minor <= 72,
      }).start();
    }
  };

  const flattenedStyles = (StyleSheet.flatten(style) || {}) as ViewStyle;
  const [, borderRadiusStyles] = splitStyles(
    flattenedStyles,
    (style) => style.startsWith("border") && style.endsWith("Radius")
  );

  const borderRadius = 5 * roundness;
  const iconSize = 18;

  const { backgroundColor, borderColor, textColor, borderWidth } =
    getButtonColors({
      customButtonColor,
      customTextColor,
      theme,
      mode,
      disabled,
      dark,
    });

  const rippleColor =
    customRippleColor || color(textColor).alpha(0.12).rgb().string();

  const touchableStyle = {
    ...borderRadiusStyles,
    borderRadius: borderRadiusStyles.borderRadius ?? borderRadius,
  };

  const buttonStyle = {
    backgroundColor,
    borderColor,
    borderWidth,
    ...touchableStyle,
  };

  const { color: customLabelColor, fontSize: customLabelSize } =
    StyleSheet.flatten(labelStyle) || {};

  const font = theme.fonts.labelLarge;

  const textStyle = {
    color: textColor,
    ...font,
  };

  const iconStyle =
    StyleSheet.flatten(contentStyle)?.flexDirection === "row-reverse"
      ? [
          styles.iconReverse,
          styles[`md3IconReverse${compact ? "Compact" : ""}`],
          isMode("text") &&
            styles[`md3IconReverseTextMode${compact ? "Compact" : ""}`],
        ]
      : [
          styles.icon,
          styles[`md3Icon${compact ? "Compact" : ""}`],
          isMode("text") &&
            styles[`md3IconTextMode${compact ? "Compact" : ""}`],
        ];

  return (
    <View>
      <Surface
        {...rest}
        ref={ref}
        testID={`${testID}-container`}
        style={
          [
            styles.button,
            compact && styles.compact,
            buttonStyle,
            style,
          ] as Animated.WithAnimatedValue<StyleProp<ViewStyle>>
        }
        elevation={elevation}
        container
      >
        <TouchableRipple
          borderless
          background={background}
          onPress={onPress}
          onLongPress={onLongPress}
          onPressIn={hasPassedTouchHandler ? handlePressIn : undefined}
          onPressOut={hasPassedTouchHandler ? handlePressOut : undefined}
          delayLongPress={delayLongPress}
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={accessibilityHint}
          accessibilityRole={accessibilityRole}
          accessibilityState={{ disabled }}
          accessible={accessible}
          hitSlop={hitSlop}
          disabled={disabled}
          rippleColor={rippleColor}
          style={getButtonTouchableRippleStyle(touchableStyle, borderWidth)}
          testID={testID}
          theme={theme}
          ref={touchableRef}
        >
          <View style={[styles.content, contentStyle]}>
            {icon && loading !== true ? (
              <View style={iconStyle} testID={`${testID}-icon-container`}>
                <Icon
                  source={icon}
                  size={customLabelSize ?? iconSize}
                  color={
                    typeof customLabelColor === "string"
                      ? customLabelColor
                      : textColor
                  }
                />
              </View>
            ) : null}
            {loading ? (
              <ActivityIndicator
                size={customLabelSize ?? iconSize}
                color={
                  typeof customLabelColor === "string"
                    ? customLabelColor
                    : textColor
                }
                style={iconStyle}
              />
            ) : null}
            <Text
              variant="labelLarge"
              selectable={false}
              numberOfLines={1}
              testID={`${testID}-text`}
              style={[
                styles.label,
                isMode("text")
                  ? icon || loading
                    ? styles.md3LabelTextAddons
                    : styles.md3LabelText
                  : styles.md3Label,
                compact && styles.compactLabel,
                uppercase && styles.uppercaseLabel,
                textStyle,
                labelStyle,
              ]}
              maxFontSizeMultiplier={maxFontSizeMultiplier}
            >
              {children}
            </Text>
          </View>
        </TouchableRipple>
      </Surface>
    </View>
  );
}
const styles = StyleSheet.create({
  button: {
    minWidth: 64,
    borderStyle: "solid",
  },
  compact: {
    minWidth: "auto",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    marginLeft: 12,
    marginRight: -4,
  },
  iconReverse: {
    marginRight: 12,
    marginLeft: -4,
  },
  /* eslint-disable react-native/no-unused-styles */
  md3Icon: {
    marginLeft: 16,
    marginRight: -16,
  },
  md3IconCompact: {
    marginLeft: 8,
    marginRight: 0,
  },
  md3IconReverse: {
    marginLeft: -16,
    marginRight: 16,
  },
  md3IconReverseCompact: {
    marginLeft: 0,
    marginRight: 8,
  },
  md3IconTextMode: {
    marginLeft: 12,
    marginRight: -8,
  },
  md3IconTextModeCompact: {
    marginLeft: 6,
    marginRight: 0,
  },
  md3IconReverseTextMode: {
    marginLeft: -8,
    marginRight: 12,
  },
  md3IconReverseTextModeCompact: {
    marginLeft: 0,
    marginRight: 6,
  },
  /* eslint-enable react-native/no-unused-styles */
  label: {
    textAlign: "center",
    marginVertical: 9,
    marginHorizontal: 16,
  },
  md2Label: {
    letterSpacing: 1,
  },
  compactLabel: {
    marginHorizontal: 8,
  },
  uppercaseLabel: {
    textTransform: "uppercase",
  },
  md3Label: {
    marginVertical: 10,
    marginHorizontal: 24,
  },
  md3LabelText: {
    marginHorizontal: 12,
  },
  md3LabelTextAddons: {
    marginHorizontal: 16,
  },
});
export default React.forwardRef(Button);
