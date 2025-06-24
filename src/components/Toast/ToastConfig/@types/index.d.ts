import { ImageSourcePropType, ImageURISource } from 'react-native';

export interface ActivityProps {
  props: {
    label: string;
    rightLabel: string;
    description: string;
    icon: ImageSourcePropType;
  };
}

export interface TomatoProps {
  props: {
    label: string;
    description: string;
  };
}
export interface ToastImageProps {
  props: {
    label: string;
    subLabel: string;
    description: string;
    rightLabel: string;
    onRightLabelPress: () => void;
    icon: ImageURISource | ImageSourcePropType;
  };
}
