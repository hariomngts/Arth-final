import { BasicTextProps } from 'primitives/@types';
import { ColorValue, ViewStyle } from 'react-native';

export interface ChipProps {
  item: any;
  style?: ViewStyle;
  onSelect?: (_item: any) => void;
  active?: boolean;
  textprops?: BasicTextProps;
  bgColor?: ColorValue;
  pgColor?: ColorValue;
  activeBgColor?: ColorValue;
  activePgColor?: ColorValue;
}
