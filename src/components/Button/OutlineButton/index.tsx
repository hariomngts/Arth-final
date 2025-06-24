import React from 'react';
import Color from 'themes/colors';
import BaseButton from '../BaseButton';
import { BasicTextProps, BasicButtonProps } from 'primitives/@types';

type Props = BasicButtonProps & BasicTextProps;
const OutlineButton = (props: Props) => {
  const {
    onPress,
    borderWidth = 1,
    borderColor = Color.borderGrey,
    backgroundColor = Color.white,
    ...rest
  } = props;
  return (
    <BaseButton
      onPress={onPress}
      borderWidth={borderWidth}
      backgroundColor={backgroundColor}
      borderColor={borderColor}
      spinnerColor={Color.black}
      {...rest}
    />
  );
};

export default OutlineButton;
