import { ViewStyle } from 'react-native/types';

export interface SwitchDataType {
  title: string;
  id: number;
}

export interface InputWithSwitchType {
  label: string;
  value: string;
  testID?: string;
  switchData: SwitchDataType[];
  switchDataValue: string;
  errorText?: string;
  maxLength?: number;
  isTouchable?: boolean;
  textContainerStyle?: ViewStyle;
  toggleSwitch?: (_value: SwitchDataType) => void;
  onChangeText?: (_value: string) => void;
  onPress?: (_value: string) => void;
}
