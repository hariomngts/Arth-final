import { ReactNode } from 'react';
import {
  TextStyle,
  ColorValue,
  FlexAlignType,
  AccessibilityRole,
  ImageSourcePropType,
  DimensionValue,
  AnimatableNumericValue,
  TouchableOpacityProps,
  ViewStyle,
  ImageStyle,
} from 'react-native';
import { TextProps } from 'react-native-svg';

export interface BasicTextProps extends TextProps, TextStyle {
  setRef?: any;
  color?: string;
  title?: string;
  bold?: boolean;
  light?: boolean;
  testID?: string;
  fontWeight?: any;
  center?: boolean;
  medium?: boolean;
  fontSize?: number;
  semibold?: boolean;
  textColor?: string;
  marginTop?: DimensionValue;
  marginLeft?: number;
  fontFamily?: string;
  lineHeight?: number;
  uppercase?: boolean;
  underline?: boolean;
  textTestId?: string;
  children?: ReactNode;
  marginLeft?: number;
  marginRight?: number;
  onPress?: () => void;
  marginRight?: number;
  marginBottom?: number;
  numberOfLines?: number;
  titleStyle?: TextStyle;
  letterSpacing?: number;
  onLongPress?: () => void;
  backgroundColor?: string;
  marginHorizontal?: number;
  paddingHorizontal?: number;
  textDecorationColor?: string;
  marginHorizontal?: number | undefined;
  textDecorationLine?:
    | 'none'
    | 'underline'
    | 'line-through'
    | 'underline line-through';
  fontStyle?: 'normal' | 'italic';
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
  verticalAlign?: 'auto' | 'top' | 'bottom' | 'middle';
  textAlignVertical?: 'auto' | 'top' | 'bottom' | 'center';
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  textDecorationStyle?: 'solid' | 'double' | 'dotted' | 'dashed';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
}

export interface BasicButtonProps extends TouchableOpacityProps, ViewStyle {
  isLoading?: boolean;
  spinnerColor?: string;
  color?: string;
  center?: boolean;
  testID?: string;
  header?: any;
  footer?: any;
  titleWidth?: any;
  screenName?: string;
  disabled?: boolean;
  onPress?: () => void;
  accessible?: boolean;
  children?: ReactNode;
  borderWidth?: number;
  activeOpacity?: number;
  titleStyle?: TextStyle;
  width?: DimensionValue;
  height?: DimensionValue;
  borderLeftWidth?: number;
  borderColor?: ColorValue;
  onLongPress?: () => void;
  borderRightWidth?: number;
  marginTop?: DimensionValue;
  borderBottomWidth?: number;
  accessibilityLabel?: string;
  marginLeft?: DimensionValue;
  borderLeftColor?: ColorValue;
  marginRight?: DimensionValue;
  backgroundColor?: any;
  marginBottom?: DimensionValue;
  borderRightColor?: ColorValue;
  borderBottomColor?: ColorValue;
  iconSource?: ImageSourcePropType;
  paddingVertical?: DimensionValue;
  marginHorizontal?: DimensionValue;
  paddingHorizontal?: DimensionValue;
  borderRadius?: AnimatableNumericValue;
  accessibilityRole?: AccessibilityRole;
  alignItems?: FlexAlignType | undefined;
  flexDirection?:
    | 'row'
    | 'column'
    | undefined
    | 'row-reverse'
    | 'column-reverse';
  alignSelf?:
    | 'auto'
    | 'center'
    | 'stretch'
    | 'flex-end'
    | 'baseline'
    | 'flex-start';
  justifyContent?:
    | 'center'
    | 'flex-end'
    | 'flex-start'
    | 'space-around'
    | 'space-between'
    | 'space-evenly';
  customDisabledColor?: string;
}

export interface BasicImageProps {
  testID?: string;
  tintColor?: string;
  style?: ImageStyle;
  marginTop?: number;
  marginLeft?: number;
  onLoad?: () => void;
  marginRight?: number;
  accessible?: boolean;
  marginBottom?: number;
  onLoadEnd?: () => void;
  onLoadStart?: () => void;
  backgroundColor?: string;
  accessibilityLabel?: string;
  resizeMode?: any;
  source: any;
  iconStyle?: any;
  alignSelf?: FlexAlignType | undefined;
  resizeMethod?: 'auto' | 'resize' | 'scale';
}
