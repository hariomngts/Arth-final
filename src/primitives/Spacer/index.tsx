import React from 'react';
import { View } from 'react-native';
import { normalize } from 'themes/metrics';
import { SpacerProps, SizeType, dimensionProps } from './@types';

const SIZES: SizeType = {
  smallest: normalize(5),
  small: normalize(10),
  default: normalize(15),
  medium: normalize(20),
  large: normalize(25),
  largest: normalize(40),
};

const getDimensions = ({
  smallest,
  small,
  medium,
  large,
  largest,
}: dimensionProps) => {
  let type = 'default';
  if (smallest) {
    type = 'smallest';
  }
  if (small) {
    type = 'small';
  }
  if (medium) {
    type = 'medium';
  }
  if (large) {
    type = 'large';
  }
  if (largest) {
    type = 'largest';
  }
  const size = SIZES[type as keyof SizeType];
  return {
    width: normalize(size),
    height: normalize(size),
  };
};

const Spacer = (props: SpacerProps & dimensionProps) => {
  const { fullWidth, ...rest } = props;

  const baseStyle = [
    getDimensions(props),
    fullWidth && { width: '100%' },
    { ...rest },
  ];
  return <View style={baseStyle} />;
};

Spacer.SIZES = SIZES;

export default Spacer;
