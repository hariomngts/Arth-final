import React from 'react';
import { View } from 'react-native';
import { BasicButtonProps } from 'primitives/@types';
import { BaseViewProps } from './@types';

type Props = BasicButtonProps & BaseViewProps;
const BaseLayout = (props: Props) => {
  const { children, center, fillScreen, setRef, absoluteFill, ...rest } = props;

  const condApply = (condition: any, obj: any) => {
    return condition ? obj : {};
  };

  const baseStyle = {
    ...condApply(center, {
      justifyContent: 'center',
      alignItems: 'center',
    }),
    ...condApply(fillScreen, {
      flex: 1,
    }),
    ...condApply(absoluteFill, {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    }),
    ...rest,
  };

  return (
    <View style={baseStyle} ref={setRef}>
      {children}
    </View>
  );
};

export default BaseLayout;
