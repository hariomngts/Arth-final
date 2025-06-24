import { ReactNode } from 'react';
import { ViewStyle } from 'react-native';

export interface CollapsibleViewProps {
  title?: string;
  children?: ReactNode;
  titleContainerStyle?: ViewStyle;
  withToggle?: boolean;
  onToggle?: (value: boolean) => void;
  toggleValue?: boolean;
  htmlTitle?: any;
  htmlSubtitle?: any;
  buttonStyle?: ViewStyle;
  collapsed?: boolean;
}
