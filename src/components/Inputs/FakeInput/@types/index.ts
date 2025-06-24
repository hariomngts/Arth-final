import { StyleProp, TextStyle, ViewStyle } from 'react-native/types';

export interface FakeInputType {
  label: string;
  value: string;
  testID?: string;
  style?: ViewStyle;
  onPress: () => void;
  errorText?: string | null;
  valueStyle?: TextStyle;
  labelStyle?: TextStyle;
  labelContainerStyle?: ViewStyle;
  textInputStyle?: StyleProp<TextStyle> | undefined;
}
