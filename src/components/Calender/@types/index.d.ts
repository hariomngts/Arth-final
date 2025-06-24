export interface dateType {
  year: number;
  month: number;
  day: number;
  dateString: string;
}
export interface CalenderProps {
  initialDate?: string;
  minDate?: string;
  maxDate?: string;
  onPressDay?: (DATE: {
    year: number;
    day: number;
    month: number;
    timestamp: number;
    dateString: string;
  }) => void;
  todayTextColor?: any;
  onPressSaveData?: (initialSelectedDate: {}) => void;
  initialFullDate?: dateType;
  currentDate?: string;
}
