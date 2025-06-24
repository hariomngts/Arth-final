import { BasicTextProps } from 'primitives/@types';
import { ViewStyle } from 'react-native';

export interface ListCardProps {
  title: string;
  rightIcon?: any;
  calories?: string;
  imageStyle?: any;
  imageSource: any;
  isCalorie?: boolean;
  rightIconStyle?: any;
  activeOpacity?: number;
  onPressCard: () => void;
  titleViewStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  titleStyle?: BasicTextProps;
  onRightIconPress?: () => void;
  imageContainerStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  calorieContainerStyle?: ViewStyle;
}
