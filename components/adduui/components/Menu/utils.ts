import type { ColorValue } from 'react-native';

import color from '../../utils/color';

import type { InternalTheme } from '../../types';
import type { IconSource } from '../Icon';

export const MIN_WIDTH = 112;
export const MAX_WIDTH = 280;

type ContentProps = {
  isV3: boolean;
  iconWidth: number;
  leadingIcon?: IconSource;
  trailingIcon?: IconSource;
};

type ColorProps = {
  theme: InternalTheme;
  disabled?: boolean;
  customRippleColor?: ColorValue;
};

const getDisabledColor = (theme: InternalTheme) => {
  
    return theme.colors.onSurfaceDisabled;
  

   
};

const getTitleColor = ({ theme, disabled }: ColorProps) => {
  if (disabled) {
    return getDisabledColor(theme);
  }

  
    return theme.colors.onSurface;
  
};

const getIconColor = ({ theme, disabled }: ColorProps) => {
  if (disabled) {
    return getDisabledColor(theme);
  }

  
    return theme.colors.onSurfaceVariant;
  
};

const getRippleColor = ({
  theme,
  customRippleColor,
}: Omit<ColorProps, 'disabled'>) => {
  if (customRippleColor) {
    return customRippleColor;
  }

  
    return color(theme.colors.onSurfaceVariant).alpha(0.12).rgb().string();
  
};

export const getMenuItemColor = ({
  theme,
  disabled,
  customRippleColor,
}: ColorProps) => {
  return {
    titleColor: getTitleColor({ theme, disabled }),
    iconColor: getIconColor({ theme, disabled }),
    rippleColor: getRippleColor({ theme, customRippleColor }),
  };
};

export const getContentMaxWidth = ({
  isV3,
  iconWidth,
  leadingIcon,
  trailingIcon,
}: ContentProps) => {
  if (isV3) {
    if (leadingIcon && trailingIcon) {
      return MAX_WIDTH - (2 * iconWidth + 24);
    }

    if (leadingIcon || trailingIcon) {
      return MAX_WIDTH - (iconWidth + 24);
    }

    return MAX_WIDTH - 12;
  }

  if (leadingIcon) {
    return MAX_WIDTH - (iconWidth + 48);
  }

  return MAX_WIDTH - 16;
};
