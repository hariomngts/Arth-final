import { SVGProps } from 'react';
import { StyleProp, TouchableOpacityProps, ViewStyle } from 'react-native';

export interface BadgeButtonProps extends TouchableOpacityProps {
  onPress: () => void;
  Icon: SVGProps;
  containerStyle?: TouchableOpacityProps | ViewStyle;
  iconStyle?: StyleProp;
}
