import {ICONS} from 'assets';
import {H9, Row, Svg} from 'primitives';
import React from 'react';
import {StyleSheet, Text, View, ViewStyle} from 'react-native';

const ErrorView = ({
  customStyle = {},
  label,
}: {
  customStyle?: ViewStyle;
  label: string;
}) => {
  return (
    <Row {...customStyle}>
      <Svg
        imageStyle={{height: 20, width: 20, marginRight: 6}}
        Component={ICONS.info}
      />
      <H9 center color="#FF4545">
        {label}
      </H9>
    </Row>
  );
};

export default React.memo(ErrorView);

const styles = StyleSheet.create({});
