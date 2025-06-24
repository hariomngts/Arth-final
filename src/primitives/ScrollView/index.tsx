import React from 'react';
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from 'react-native-keyboard-aware-scroll-view';
import {ViewStyle} from 'react-native/types';

const ScrollView = (props: KeyboardAwareScrollViewProps & ViewStyle) => {
  const {
    children,
    enableOnAndroid = true,
    bounces = false,
    contentContainerStyle,
    showsVerticalScrollIndicator = false,
    showsHorizontalScrollIndicator = false,
    ...rest
  } = props;

  const baseStyle = {
    ...rest,
  };
  return (
    <KeyboardAwareScrollView
      bounces={bounces}
      style={baseStyle}
      contentContainerStyle={contentContainerStyle}
      enableOnAndroid={enableOnAndroid}
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}>
      {children}
    </KeyboardAwareScrollView>
  );
};

export default ScrollView;
