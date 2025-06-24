import { ReactNode } from 'react';
import { ViewStyle } from 'react-native';

export interface AnimatableViewProps {
  duration?: number;
  delayed?: boolean;
  animation: string;
  style?: ViewStyle;
  onLayout?: () => {};
  children: ReactNode;
}
