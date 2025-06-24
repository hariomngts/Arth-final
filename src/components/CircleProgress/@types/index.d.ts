import { ReactNode } from 'react';
import { ColorValue } from 'react-native';

export interface CircleProgressBarProps {
  size: number;
  strokeWidth: number;
  backgroundStrokeWidth?: number;
  children?: ReactNode;
  bgColor?: ColorValue;
  progressPercent?: number;
  pgColor?: ColorValue & string;
}
