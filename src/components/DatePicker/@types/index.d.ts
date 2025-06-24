import { dateType } from 'components/Calender/@types';

export interface day {
  day: number;
  year: number;
  month: number;
  timestamp: number;
  dateString: string;
}

export interface dateTimeProps {
  onPressSaveData: (res: any) => void;
  maxDate?: string;
  minDate?: string;
  initialFullDate?: dateType;
  todayTextColor?: any;
  currentDate?: string;
}
