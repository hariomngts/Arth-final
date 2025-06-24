import {
  ImageStyle,
  StyleProp,
  TextInputProps,
  TextStyle,
  ViewStyle,
} from 'react-native/types';

interface Props extends TextInputProps {
  icon?: any;
  label?: string;
  value: string;
  style?: TextStyle;
  rightLabel?: string;
  iconStyle?: ImageStyle;
  rightLabelStyle?: any;
  countryCode?: string;
  onPressCode?: () => void;
  countryFlag?: any;
  hardLabel?: 'phone' | 'email' | '';
  onFocus?: () => void;
  onBlur?: () => void;
  onIconPress?: () => void;
  getInputType?: (_type) => void;
  onChangeText?: (_item) => void;
  errorText?: string | null;
  textContainerStyle?: ViewStyle;
  textInputStyle?: StyleProp<TextStyle>;
  onPress?: () => void;
  hitSlop?: {top?: number; bottom?: number; left?: number; right?: number};
}

export type TextInputFieldType = Props;
