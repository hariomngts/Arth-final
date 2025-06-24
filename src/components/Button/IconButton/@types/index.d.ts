import { ColorValue, ImageSourcePropType, ViewStyle } from 'react-native';

export interface IconButtonProps {
    iconStyle?: ViewStyle;
    onPress?: () => void;
    backgroundColor?: ColorValue & string;
    width: number;
    height: number;
    iconSource: ImageSourcePropType;
    borderRadius: number

}