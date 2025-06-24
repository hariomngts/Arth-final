import React, {useState} from 'react';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import FastImage from 'react-native-fast-image';

type Props = {
  style: any;
  sourceImage: any;
  isImageGreyScaled?: boolean;
};

const ProgressiveImage = (props: Props) => {
  const {style, sourceImage, isImageGreyScaled, ...rest} = props;

  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {isImageGreyScaled ? (
        <Grayscale>
          <FastImage
            source={sourceImage}
            style={style}
            resizeMode="cover"
            onLoad={() => setLoaded(true)}
            {...rest}
          />
        </Grayscale>
      ) : (
        <FastImage
          source={sourceImage}
          style={style}
          resizeMode="cover"
          onLoad={() => setLoaded(true)}
          {...rest}
        />
      )}
      {!loaded && (
        <FastImage
          resizeMode="cover"
          source={{
            uri: 'https://mobileuploads.diabeticu.net/img/Placeholder@3x.png',
          }}
          style={[
            style,
            {
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              elevation: 1,
            },
          ]}
        />
      )}
    </>
  );
};

export default ProgressiveImage;

ProgressiveImage.defaultProps = {
  isImageGreyScaled: false,
};
