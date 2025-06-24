import React from 'react';
import Color from 'themes/colors';
import { AddButtonProps } from './@types';
import { normalize } from 'themes/metrics';
import { Svg, Touchable } from 'primitives';
import { BasicButtonProps } from 'primitives/@types';

type Props = BasicButtonProps & AddButtonProps;
const AddButton = (props: Props) => {
  const {
    width,
    height,
    onPress,
    iconStyle,
    iconSource,
    borderRadius,
    backgroundColor = Color.hotPink,
    ...rest
  } = props;

  return (
    <Touchable
      width={width}
      height={height}
      onPress={onPress}
      alignItems='center'
      justifyContent='center'
      borderRadius={borderRadius}
      backgroundColor={backgroundColor}
      {...rest}>
      <Svg Component={iconSource} imageStyle={iconStyle} />
    </Touchable>
  );
};

export default AddButton;

AddButton.defaultProps = {
  width: normalize(56),
  height: normalize(56),
  borderRadius: normalize(30),
};
