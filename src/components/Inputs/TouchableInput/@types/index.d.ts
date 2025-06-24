import { FakeInputType } from 'components/Inputs/FakeInput/@types';
import {
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
  ImageStyle,
  StyleProp,
} from 'react-native/types';

interface Props {
  icon?: any;
  label: string;
  value: string;
  style?: TextStyle;
  rightLabel?: string;
  onPress: () => void;
  iconStyle?: ImageStyle;
  onIconPress?: () => void;
  customBorderColor?: any;
  errorText?: string | null;
  textContainerStyle?: ViewStyle;
  rightLabelStyle?: TextStyle;
  textInputStyle?: StyleProp<TextStyle> | undefined;
}

export type TouchableInputType = Props & TouchableOpacityProps & FakeInputType;
