import { ImageSourcePropType, ImageStyle, ViewStyle } from 'react-native';

export interface ButtonWithIconProps {
  titleMarginTop?: number;
  titleMarginLeft?: number;
  leftIconStyle?: ImageStyle;
  titleMarginBottom?: number;
  rightIconStyle?: ImageStyle;
  leftIcon?: ImageSourcePropType;
  rightIcon?: ImageSourcePropType;
  leftIconContainerStyle?: ViewStyle;
  isIconSvg?: boolean;
}
