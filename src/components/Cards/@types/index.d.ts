import { ReactNode } from 'react';
import {
  ImageProps,
  ViewStyle,
  ImageStyle,
  TextStyle,
  ImageSourcePropType,
} from 'react-native';

export interface InteractiveListCardProps {
  tag?: string;
  title: string;
  label?: string;
  tagIcon?: ImageProps;
  cardImage?: string;
  labelStyle?: TextStyle;
  titleStyle?: TextStyle;
  imageStyle?: ImageStyle;
  tagTextStyle?: TextStyle;
  containerStyle?: ViewStyle;
  showIconHorizontal?: Boolean;
  tagContainerStyle?: ViewStyle;
  primaryIconStyle?: ImageStyle;
  rightConatinerStyle?: ViewStyle;
  secondaryIconStyle?: ImageStyle;
  onPressPrimaryIcon?: () => void;
  onPressSecondaryIcon?: () => void;
  primaryIcon?: ImageSourcePropType;
  secondaryIcon?: ImageSourcePropType;
  tagSecondary?: string;
  tagSecondaryIcon?: ImageProps;
  tagSecondaryTextStyle?: ViewStyle;
  tagSecondaryContainerStyle?: ViewStyle;
}

export interface CategoryCardProps {
  title?: string;
  subTitle?: string;
  tagTitle?: string;
  children?: ReactNode;
  titleStyle?: any;
  tagVariant?: any;
  SVGIcon1?: any;
  SVGIcon2?: any;
  onPressIcon1?: () => void;
  onPressIcon2?: () => void;
  tagIconStyle?: ViewStyle;
  iconStyle?: ViewStyle;
  subTitleStyle?: any;
  containerStyle?: ViewStyle;
  tagContainerStyle?: ViewStyle;
  rightContainerStyle?: ViewStyle;
}

export interface MealCardProps {
  title?: string;
  label?: string;
  rightLabel?: string;
  rightLabelStyle?: any;
  labelStyle?: any;
  labelViewStyle?: ViewStyle;
  titleStyle?: any;
  onPressCard?: () => void;
  imageSource?: any;
  isImageGreyScaled?: boolean;
  titleViewStyle?: ViewStyle;
  activeOpacity?: number;
  imageStyle?: ImageStyle;
  onRightIconPress?: () => void;
  rightIconStyle?: ViewStyle;
  rightIcon?: any;
  containerStyle?: ViewStyle;
  imageContainerStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  rightLabelContainerStyle?: ViewStyle;
}

export interface NotificationCardProps {
  title: string;
  description?: string;
  subDescription?: string;
  containerStyle?: ViewStyle;
  onPress: () => void;
  isActive?: boolean;
  activeTextStyle?: any;
  inActiveTextStyle?: any;
  activeDescTextStyle?: any;
  inActiveDescTextStyle?: any;
}
