import React from 'react';
import { View } from 'react-native';
import { SeparatorLineProps } from './@types';

import styles, { DEFAULT_SIZE, HAIRLINE_SIZE } from './styles';
import LinearGradientLayout from 'primitives/Layout/LinearGradient';

const SeparatorLine = ({
  vertical,
  color,
  marginVertical,
  marginHorizontal,
  hairline,
  hidden,
  isGradient,
  gradientProps = {},
  ...rest
}: SeparatorLineProps) => {
  const baseStyle = [
    styles.base,
    vertical ? styles.vertical : styles.horizontal,
    color ? { backgroundColor: color } : {},
    marginVertical ? { marginVertical } : {},
    marginHorizontal ? { marginHorizontal } : {},
    hairline && !vertical ? styles.hairlineHorizontal : {},
    hairline && vertical ? styles.hairlineVertical : {},
    { ...rest },
  ];

  if (hidden) {
    return null;
  }

  if (isGradient) {
    return (
      <LinearGradientLayout
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        {...gradientProps}
        style={baseStyle}
      />
    );
  }

  return <View style={baseStyle} />;
};

SeparatorLine.DEFAULT_SIZE = DEFAULT_SIZE;
SeparatorLine.HAIRLINE_SIZE = HAIRLINE_SIZE;

SeparatorLine.defaultProps = {
  vertical: false,
  color: undefined,
  marginVertical: undefined,
  marginHorizontal: undefined,
  hairline: false,
  hidden: false,
};

export default SeparatorLine;
