import { TextStyle, ViewStyle } from 'react-native/types';

export interface TabType {
    tabData: { title: string; id: number }[];
    toggleTab: Function;
    containerStyle?: ViewStyle;
    labelContainerStyle?: ViewStyle;
    labelTextStyle?: TextStyle;
    labelSelectedColor?: string;
    labelTextSelectedColor?: string;
    tabBackgroundColor?: string;
}
