import { ReactNode } from 'react';
import { ViewStyle } from 'react-native/types';

export interface BaseModalProps {
  onShow?: () => void;
  onHide?: () => void;
  style?: ViewStyle;
  children: ReactNode;
}
