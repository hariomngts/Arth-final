import {Column} from 'primitives';
import React from 'react';
import {SvgUri} from 'react-native-svg';

import {SvgProps} from './@types';

type props = SvgProps;

const Svg = ({Component, imageStyle, uri, style, ...rest}: props) => (
  <Column {...rest} {...style}>
    {Component ? (
      <Component width="100%" height="100%" {...imageStyle} />
    ) : null}

    {uri ? (
      <SvgUri uri={uri} width="100%" height="100%" {...imageStyle} />
    ) : null}
  </Column>
);

export default Svg;
