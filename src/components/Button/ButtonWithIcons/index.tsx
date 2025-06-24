import {Column, H4, Image, Row, Svg, Touchable} from 'primitives';
import {BasicButtonProps, BasicTextProps} from 'primitives/@types';
import React from 'react';
import Color from 'themes/colors';
import {normalize, vh} from 'themes/metrics';

import {ButtonWithIconProps} from './@types';

type Props = BasicButtonProps & ButtonWithIconProps & BasicTextProps;
const ButtonWithIcons = (props: Props) => {
  const {
    title,
    width,
    height,
    onPress,
    leftIcon,
    fontSize,
    marginTop,
    rightIcon,
    isIconSvg,
    titleWidth,
    fontFamily,
    borderRadius,
    numberOfLines,
    titleMarginTop,
    titleMarginLeft,
    borderWidth = 1,
    titleMarginBottom,
    paddingHorizontal,
    leftIconContainerStyle,
    borderColor = Color.borderGrey1,
    backgroundColor = Color.blurGrey,
    leftIconStyle = {height: normalize(42), width: normalize(42)},
    rightIconStyle = {height: normalize(42), width: normalize(42)},
    ...rest
  } = props;
  return (
    <Touchable
      shadowColor={Color.black}
      shadowOffset={{width: 0, height: 2}}
      shadowOpacity={0.2}
      elevation={2}
      width={width}
      height={height}
      onPress={onPress}
      alignItems="center"
      flexDirection="row"
      marginTop={marginTop}
      borderColor={borderColor}
      borderWidth={borderWidth}
      borderRadius={borderRadius}
      justifyContent="space-between"
      backgroundColor={backgroundColor}
      paddingHorizontal={paddingHorizontal}
      {...rest}>
      <Row>
        <Column {...leftIconContainerStyle} center>
          {leftIcon && isIconSvg ? (
            <Svg Component={leftIcon} imageStyle={leftIconStyle} />
          ) : null}
          {leftIcon && !isIconSvg ? (
            <Image source={leftIcon} iconStyle={leftIconStyle} />
          ) : null}
        </Column>
        <H4
          center
          width={titleWidth}
          fontSize={fontSize}
          fontWeight="medium"
          fontFamily={fontFamily}
          marginTop={titleMarginTop}
          marginLeft={titleMarginLeft}
          numberOfLines={numberOfLines}
          marginBottom={titleMarginBottom}>
          {title}
        </H4>
      </Row>
      {rightIcon ? <Svg Component={rightIcon} {...rightIconStyle} /> : null}
    </Touchable>
  );
};

export default ButtonWithIcons;

ButtonWithIcons.defaultProps = {
  width: '100%',
  marginTop: 0,
  height: vh(85),
  borderRadius: normalize(16),
  titleMarginLeft: normalize(27),
  paddingHorizontal: normalize(16),
  isIconSvg: true,
  leftIconStyle: {},
};
