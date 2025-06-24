import {ICONS} from 'assets';
import {Svg, Touchable} from 'primitives';
import {BasicButtonProps} from 'primitives/@types';
import React from 'react';
import {View} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

import {NavButtonProps} from './@types';

type Props = BasicButtonProps & NavButtonProps;
const NavButton = (props: Props) => {
  const {
    width,
    height,
    onPress = () => {},
    borderRadius,
    backgroundColor,
    iconSource = ICONS.back,
    iconStyle = {height: 22, width: 22},
    ...rest
  } = props;
  return (
    <Touchable
      opacity={1}
      width={width}
      height={height}
      onPress={onPress}
      justifyContent="center"
      borderRadius={borderRadius}
      // backgroundColor={backgroundColor}
      {...rest}>
      <Svg Component={iconSource} imageStyle={iconStyle} />
    </Touchable>
  );
};

export const DummyNavButton = () => {
  return (
    <View
      style={{
        width: normalize(48),
        height: normalize(48),
      }}
    />
  );
};

export default NavButton;

NavButton.defaultProps = {
  width: normalize(48),
  height: normalize(48),
  borderRadius: normalize(16),
  backgroundColor: Color.lightGrey,
};
