import React from 'react';
import { View } from 'react-native';
import { SeparaterType } from './@types';
import styles from './styles';

const Separater = (props: SeparaterType) => {
  const { width, height = 1, color, ...rest } = props;

  const style = [
    styles.base,
    { width, height },
    color && { backgroundColor: color },
    rest,
  ];

  return <View style={style} />;
};

export default Separater;
