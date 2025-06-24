import {
  StyleProp,
  TextInputProps,
  TextStyle,
  ViewStyle,
} from 'react-native/types';

export interface DefaultInputType extends TextInputProps {
  label: string;
  value: string;
  onBlur?: () => void;
  onFocus?: () => void;
  maxLength?: number;
  style?: ViewStyle;
  testID?: string;
  errorText?: string | null;
  textInputStyle?: StyleProp<TextStyle> | undefined;
  onChangeText?: (_value: string) => void;
}
