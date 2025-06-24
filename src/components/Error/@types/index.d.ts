import { ImageRequireSource, ViewStyle } from 'react-native';

export interface NoResultProps {
  title?: string;
  description?: string;
  buttonTitle?: string;
  image?: ImageRequireSource;
  onButtonPress: () => void;
  rootContainerStyle?: ViewStyle;
}
