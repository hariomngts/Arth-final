/* eslint-disable react/require-default-props */
import { StyleSheet } from 'react-native';
import React from 'react';
import { Column, H1, H7 } from 'primitives';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';
import { BasicTextProps } from 'primitives/@types';

interface ScreenHeadingProps {
  heading1: string;
  heading2: string;
  heading1Style?: BasicTextProps;
  heading2Style?: BasicTextProps;
}
const ScreenHeading = ({
  heading1,
  heading2,
  heading1Style,
  heading2Style,
}: ScreenHeadingProps) => {
  return (
    <Column marginVertical={normalize(40)}>
      <H1 bold {...styles.heading1} {...heading1Style}>
        {heading1}
      </H1>
      <H7 light {...styles.heading2} {...heading2Style}>
        {heading2}
      </H7>
    </Column>
  );
};

export default ScreenHeading;

const styles = StyleSheet.create({
  heading1: {
    color: Color.black,
  },
  heading2: {
    color: Color.textGray,
    marginTop: 8,
  },
});
