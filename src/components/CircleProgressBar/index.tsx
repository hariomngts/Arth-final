/* eslint-disable react/require-default-props */
import React from 'react';
import Color from 'themes/colors';
import { vh } from 'themes/metrics';
import { Column } from 'primitives';
import { Image, ImageSourcePropType, ImageStyle } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

interface CircleProgressBarProps {
  value: number;
  size?: number;
  fillcolor: string;
  arcWidth?: number;
  unfillColor?: string;
  imageStyle?: ImageStyle;
  animationTiming?: number;
  imageIcon?: ImageSourcePropType;
}

const CircleProgressBar: React.FC<CircleProgressBarProps> = (props) => {
  const {
    size,
    value,
    arcWidth,
    imageIcon,
    fillcolor,
    imageStyle,
    unfillColor,
    animationTiming,
  } = props;

  return (
    <AnimatedCircularProgress
      width={arcWidth}
      rotation={0}
      lineCap='round'
      size={vh(size || 100)}
      duration={animationTiming || 1000}
      tintColor={fillcolor}
      fill={value}
      backgroundColor={unfillColor || Color.powderGrey}>
      {() => (
        <Column {...imageStyle}>
          {imageIcon ? (
            <Image
              source={imageIcon}
              style={{ height: '100%', width: '100%', resizeMode: 'cover' }}
            />
          ) : (
            <></>
          )}
        </Column>
      )}
    </AnimatedCircularProgress>
  );
};

CircleProgressBar.defaultProps = {
  size: 100,
  arcWidth: 7,
  animationTiming: 1000,
  unfillColor: Color.powderGrey,
};

export default CircleProgressBar;
