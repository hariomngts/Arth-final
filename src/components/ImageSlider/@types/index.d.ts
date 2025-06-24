import { ImageSourcePropType, ImageStyle, ViewStyle } from 'react-native';

export interface ImageSliderProps {
  data: any;
  itemWidth?: number;
  screenWidth?: number;
  iconStyle?: ImageStyle;
  customDotView?: boolean;
  getItem: (_index) => void;
  autoplayInterval?: number;
  activeDotStyle?: ViewStyle;
  inactiveDotOpacity?: number;
  inactiveDotStyle?: ViewStyle;
  inactiveSlideOpacity?: number;
  dotContainerStyle?: ViewStyle;
  itemContainerStyle?: ViewStyle;
  containerCustomStyle?: ViewStyle;
}

export interface dataItemProps {
  item: {
    id: number;
    title?: string;
    subtitle?: string;
    illustration: ImageSourcePropType;
  };
}
