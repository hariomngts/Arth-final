import {Svg} from 'primitives';
import React from 'react';
import {Image, TouchableOpacity} from 'react-native';

import {Props} from './@types';
import styles from './styles';

/**
 *
 * @param props
 * @returns IconButton.
 */
const IconButton = (props: Props) => {
  const {
    onPress,
    imageStyle,
    imageSource,
    disabled = false,
    containerCustomStyle,
  } = props;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.5}
      hitSlop={styles.hitslop}
      style={[styles.containerStyle, containerCustomStyle]}>
      {/* <Image style={imageStyle} source={imageSource} /> */}
      <Svg Component={imageSource} {...imageStyle} />
    </TouchableOpacity>
  );
};

export default React.memo(IconButton);
