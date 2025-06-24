import {Svg, Touchable} from 'primitives';
import {BasicButtonProps} from 'primitives/@types';
import React from 'react';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

// import {Icons} from 'assets';
import {IconButtonProps} from './@types';

type Props = IconButtonProps & BasicButtonProps;
const IconButton = (props: Props) => {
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
      alignItems="center"
      justifyContent="center"
      borderRadius={borderRadius}
      backgroundColor={backgroundColor}
      {...rest}>
      <Svg Component={iconSource} style={iconStyle} />
    </Touchable>
  );
};
IconButton.defaultProps = {
  width: normalize(56),
  height: normalize(56),
  borderRadius: normalize(12),
  // iconSource: Icons.Add,
  iconStyle: {width: '45%', height: '45%'},
};

export default IconButton;
