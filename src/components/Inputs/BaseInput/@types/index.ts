import {TextStyle} from 'react-native';
import {ImageStyle, TextInputProps, ViewStyle} from 'react-native/types';

export interface BaseInputType extends TextInputProps {
  label?: string;
  value: string;
  testID?: string;
  errorText?: string;
  rightLabelStyle?: TextStyle;
  leftIcon?: any;
  iconStyle?: ImageStyle;
  rightIcon?: any;
  maxLength?: number;
  rightLabel?: string;
  leftIconContainer?: ViewStyle;
  rightIconContainer?: ViewStyle;
  inputCustomStyle?: TextStyle;
  textContainerStyle?: ViewStyle;
  onChangeText: (_value: string) => void;
  multiline?: boolean;
  isPng?: boolean;
}
