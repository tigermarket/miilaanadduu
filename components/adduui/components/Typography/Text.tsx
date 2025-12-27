// import * as React from 'react';
// import {
//   I18nManager,
//   Text as NativeText,
//   StyleProp,
//   StyleSheet,
//   TextStyle,
// } from 'react-native';

// import { useTranslation } from 'react-i18next';
// import { useInternalTheme } from '../../core/theming';
// import type { ThemeProp } from '../../types';
// import { forwardRef } from '../../utils/forwardRef';
// import AnimatedText from './AnimatedText';
// import type { VariantProp } from './types';

// export type Props<T> = React.ComponentProps<typeof NativeText> & {

//   variant?: VariantProp<T>;
//   children: React.ReactNode;
//   theme?: ThemeProp;
//   style?: StyleProp<TextStyle>;
// };

// export type TextRef = React.ForwardedRef<{
//   setNativeProps(args: Object): void;
// }>;

// const Text = (
//   { style, variant, theme: initialTheme, ...rest }: Props<string>,
//   ref: TextRef
// ) => {
//   const {  t } = useTranslation();
//   const root = React.useRef<NativeText | null>(null);

//   const theme = useInternalTheme(initialTheme);
//   const writingDirection = I18nManager.getConstants().isRTL ? 'rtl' : 'ltr';

//   React.useImperativeHandle(ref, () => ({
//     setNativeProps: (args: Object) => root.current?.setNativeProps(args),
//   }));

//   if (variant) {
//     let font = theme.fonts[variant];
//     let textStyle = [font, style];

//     if (
//       React.isValidElement(rest.children) &&
//       (rest.children.type === Component || rest.children.type === AnimatedText)
//     ) {
//       const { props } = rest.children as {
//         props: { variant?: string; style?: StyleProp<TextStyle> };
//       };

//       if (props.variant) {
//         font = theme.fonts[props.variant as VariantProp<typeof props.variant>];
//         textStyle = [style, font];
//       }

//       if (!props.variant) {
//         textStyle = [style, props.style];
//       }
//     }

//     if (typeof font !== 'object') {
//       throw new Error(
//         `Variant ${variant} was not provided properly. Valid variants are ${Object.keys(
//           theme.fonts
//         ).join(', ')}.`
//       );
//     }

//     return (
//       <NativeText
//         ref={root}
//         style={[
//           styles.text,
//           { writingDirection, color: theme.colors.onSurface },
//           textStyle,
//         ]}
//         {...rest}
//       />
//     );
//   }

//   const font = theme.fonts.bodyMedium;
//   const textStyle = {
//     ...font,
//     color: theme.colors.onSurface,
//   };

//   return (
//     <NativeText
//       {...rest}
//       ref={root}
//       style={[styles.text, textStyle, { writingDirection }, style]}
//     />
//   );
// };

// const styles = StyleSheet.create({
//   text: {
//     textAlign: 'left',
//   },
// });

// type TextComponent<T> = (
//   props: Props<T> & { ref?: React.RefObject<TextRef> }
// ) => React.JSX.Element;

// const Component = forwardRef(Text) as TextComponent<never>;

// export const customText = <T,>() => Component as unknown as TextComponent<T>;

// export default Component;
import * as React from "react";
import {
  I18nManager,
  Text as NativeText,
  StyleProp,
  StyleSheet,
  TextStyle,
} from "react-native";

import { useTranslation } from "react-i18next";
import { useInternalTheme } from "../../core/theming";
import type { ThemeProp } from "../../types";
import { forwardRef } from "../../utils/forwardRef";
import AnimatedText from "./AnimatedText";
import type { VariantProp } from "./types";

export type Props<T> = React.ComponentProps<typeof NativeText> & {
  variant?: VariantProp<T>;
  children: React.ReactNode; // can be a translation key or raw text
  theme?: ThemeProp;
  style?: StyleProp<TextStyle>;
};

export type TextRef = React.ForwardedRef<{
  setNativeProps(args: Object): void;
}>;

const Text = (
  { style, variant, theme: initialTheme, children, ...rest }: Props<string>,
  ref: TextRef
) => {
  const { t } = useTranslation();
  const root = React.useRef<NativeText | null>(null);

  const theme = useInternalTheme(initialTheme);
  const writingDirection = I18nManager.getConstants().isRTL ? "rtl" : "ltr";

  React.useImperativeHandle(ref, () => ({
    setNativeProps: (args: Object) => root.current?.setNativeProps(args),
  }));

  let translatedChildren = children;
  if (typeof children === "string") {
    translatedChildren = t(children);
  }

  if (variant) {
    let font = theme.fonts[variant];
    let textStyle = [font, style];

    if (
      React.isValidElement(children) &&
      (children.type === Component || children.type === AnimatedText)
    ) {
      const { props } = children as {
        props: { variant?: string; style?: StyleProp<TextStyle> };
      };

      if (props.variant) {
        font = theme.fonts[props.variant as VariantProp<typeof props.variant>];
        textStyle = [style, font];
      }

      if (!props.variant) {
        textStyle = [style, props.style];
      }
    }

    if (typeof font !== "object") {
      throw new Error(
        `Variant ${variant} was not provided properly. Valid variants are ${Object.keys(
          theme.fonts
        ).join(", ")}.`
      );
    }

    return (
      <NativeText
        ref={root}
        style={[
          styles.text,
          { writingDirection, color: theme.colors.onSurface },
          textStyle,
        ]}
        {...rest}
      >
        {translatedChildren}
      </NativeText>
    );
  }

  const font = theme.fonts.bodyMedium;
  const textStyle = {
    ...font,
    color: theme.colors.onSurface,
  };

  return (
    <NativeText
      {...rest}
      ref={root}
      style={[styles.text, textStyle, { writingDirection }, style]}
    >
      {translatedChildren}
    </NativeText>
  );
};

const styles = StyleSheet.create({
  text: {
    textAlign: "left",
  },
});

type TextComponent<T> = (
  props: Props<T> & { ref?: React.RefObject<TextRef> }
) => React.JSX.Element;

const Component = forwardRef(Text) as TextComponent<never>;

export const customText = <T,>() => Component as unknown as TextComponent<T>;

export default Component;
