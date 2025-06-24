import {BasicImageProps} from 'primitives/@types';
import React from 'react';
import {Image} from 'react-native';
import FastImage from 'react-native-fast-image';
import {isIOS, platformVersion} from 'themes/metrics';

const ImageWrapper = (props: BasicImageProps) => {
  const {source, iconStyle, resizeMode, ...rest} = props;

  if (!isIOS && platformVersion <= 25) {
    return (
      <Image
        source={source}
        style={iconStyle}
        resizeMode={resizeMode}
        {...rest}
      />
    );
  }

  return (
    <FastImage
      source={source}
      style={iconStyle}
      resizeMode={resizeMode}
      {...rest}
    />
  );
};

export default ImageWrapper;

ImageWrapper.defaultProps = {
  resizeMode: 'contain',
};
