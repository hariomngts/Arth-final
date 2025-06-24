import {ImageURISource} from 'react-native';
import Toast from 'react-native-toast-message';

import {ActivityProps} from './ToastConfig/@types';

export const showErrorToast = (props: {
  label?: string;
  description: string;
}) => {
  Toast.show({
    type: 'error',
    text1: props.description,
    topOffset: 50,
    onPress: () => Toast.hide(),
    visibilityTime: 2000,
  });
};
export const showSuccessToast = (props: {
  label?: string;
  description: string;
}) => {
  Toast.show({
    text1: props.description,
    topOffset: 50,
    onPress: () => Toast.hide(),
    visibilityTime: 2000,
  });
};

export const showActivityToast = (props: ActivityProps) => {
  Toast.show({
    props,
    position: 'bottom',
    type: 'activityToast',
    visibilityTime: 2000,
  });
};

export const showImageToast = (props: {
  icon?: ImageURISource;
  label?: string;
  rightLabel?: string;
  description?: string;
  subLabel?: string;
  onRightLabelPress?: () => void;
}) => {
  Toast.show({
    props,
    position: 'bottom',
    type: 'imageToast',
    visibilityTime: 2000,
  });
};
