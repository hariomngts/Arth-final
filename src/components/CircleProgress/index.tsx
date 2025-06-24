import React from 'react';
import { Column } from 'primitives';
import { Svg, Circle } from 'react-native-svg';
import { CircleProgressBarProps } from './@types';

const CircularProgress = (props: CircleProgressBarProps) => {
  const {
    size,
    bgColor,
    children,
    strokeWidth,
    backgroundStrokeWidth,
    pgColor = '#3b5998',
    progressPercent = 10,
  } = props;

  const radius = (size - strokeWidth) / 2;
  const circum = radius * 2 * Math.PI;
  const svgProgress = 100 - progressPercent;

  return (
    <Column center overflow='hidden'>
      <Svg
        width={size}
        height={size}
        style={{ justifyContent: 'center', alignItems: 'center' }}>
        {/* Background Circle */}
        <Circle
          stroke={bgColor || `${pgColor}25`}
          fill='none'
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={backgroundStrokeWidth || strokeWidth}
        />

        {/* Progress Circle */}
        <Circle
          stroke={pgColor}
          fill='none'
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeDasharray={`${circum} ${circum}`}
          strokeDashoffset={radius * Math.PI * 2 * (svgProgress / 100)}
          strokeLinecap='round'
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
          {...{ strokeWidth }}
        />
      </Svg>
      <Column position='absolute'>{children}</Column>
    </Column>
  );
};

export default CircularProgress;
