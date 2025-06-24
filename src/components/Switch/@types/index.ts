import { TextStyle, ViewStyle } from 'react-native/types';

export interface SwitchType {
  initialValue?: any;
  toggleSwitch: Function;
  containerStyle?: ViewStyle;
  labelTextStyle?: TextStyle;
  labelSelectedColor?: string;
  labelTextSelectedColor?: string;
  labelContainerStyle?: ViewStyle;
  switchData: { title: string; id: number }[];
}
