import React from 'react';
import { Svg, Touchable } from 'primitives';
import { BadgeButtonProps } from './@types';
import styles from './styles';

const BadgeButton = ({
  onPress = () => {},
  Icon,
  containerStyle,
  iconStyle = {},
  ...rest
}: BadgeButtonProps) => {
  return (
    <Touchable
      onPress={onPress}
      {...styles.container}
      {...containerStyle}
      {...rest}>
      <Svg Component={Icon} {...styles.iconStyle} {...iconStyle} />
    </Touchable>
  );
};

export default BadgeButton;
