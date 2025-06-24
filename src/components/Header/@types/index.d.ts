import { ImageStyle, ViewStyle, ColorValue } from 'react-native';

export interface SearchHeaderType {
  value?: string;
  label?: string;
  iconStyle?: ImageStyle;
  blurOnSubmit?: boolean;
  rightIcon?: ImageStyle;
  inputStyle?: ViewStyle;
  onbackPress?: () => void;
  onPressClear?: () => void;
  containerStyle?: ViewStyle;
  rightIconStyle?: ImageStyle;
  onPressRightIcon?: () => void;
  placeholderTextColor?: ColorValue;
  onChangeText?: (_text: string) => void;
}

export interface GeneralHeaderType {
  value?: string;
  label?: string;
  iconStyle?: ImageStyle;
  rightIcon?: ImageStyle;
  onbackPress?: () => void;
  onPressClear?: () => void;
  rightLabel?: string;
  containerStyle?: ViewStyle;
  rightIconStyle?: ImageStyle;
  onPressRightIcon?: () => void;
  labelStyle?: any;
  showShadow?: boolean;
  hideBackButton?: boolean;
}
