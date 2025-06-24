import { ViewStyle } from 'react-native';

export interface HorizontalDatePickerProps {
  date: string;
  format?: string;
  minDate?: string;
  maxDate?: string;
  containerStyle?: ViewStyle;
  onDateSelect: (date: string) => void;
  onDateLabelChange: (date: string) => void;
}
