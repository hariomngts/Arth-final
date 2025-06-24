import { ImageSourcePropType, ImageStyle, ViewStyle } from 'react-native';

export type Props = {
  disabled?: boolean;
  onPress?: () => void;
  containerCustomStyle?: ViewStyle | Array<ViewStyle>;
  imageSource: ImageSourcePropType;
  imageStyle?: ImageStyle;
};
