import React from 'react';
import Fonts from '../Fonts';
import styles from './styles';
import Color from 'themes/colors';
import { Text } from 'react-native';
import { normalize } from 'themes/metrics';
import { BasicTextProps } from 'primitives/@types';

const BaseText = (props: BasicTextProps) => {
  const {
    color,
    bold,
    light,
    center,
    medium,
    testID,
    setRef,
    onPress,
    fontSize,
    semibold,
    children,
    uppercase,
    underline,
    fontWeight,
    onLongPress,
    ellipsizeMode,
    numberOfLines,
    ...rest
  } = props;

  const baseStyle = [
    styles.base,
    color && { color },
    fontSize && { fontSize },
    center && { alignSelf: 'center' },
    bold && Fonts.fontWeightProp('bold'),
    Fonts.defaultLineHeightProp(fontSize),
    light && Fonts.fontWeightProp('light'),
    medium && Fonts.fontWeightProp('medium'),
    uppercase && { textTransform: 'uppercase' },
    semibold && Fonts.fontWeightProp('semibold'),
    fontWeight && Fonts.fontWeightProp(fontWeight),
    underline && { textDecorationLine: 'underline' },
    { ...rest },
  ];
  return (
    <Text
      ref={setRef}
      testID={testID}
      style={baseStyle}
      onPress={onPress}
      onLongPress={onLongPress}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}>
      {children}
    </Text>
  );
};

export default BaseText;

BaseText.defaultProps = {
  center: false,
  uppercase: false,
  setRef: undefined,
  color: Color.black,
  fontSize: normalize(16),
};
