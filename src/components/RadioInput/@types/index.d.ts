import {
  TextStyle,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native/types';

export interface InputDataType {
  tagId?: number;
  title: string;
  id: number | string;
  description?: string;
}
interface radioProps {
  tagId?: any;
  title?: string;
  activeIcon?: Object;
  inactiveIcon?: Object;
  description?: string;
  onPressInput: Function;
  buttonActive?: boolean;
  headerTextStyle?: TextStyle;
  buttonContainerStyle?: ViewStyle;
  descriptionTextStyle?: TextStyle;
  descriptionContainerStyle?: ViewStyle;
  data: InputDataType;
}

export type RadioInputTypes = radioProps & TouchableOpacityProps;
