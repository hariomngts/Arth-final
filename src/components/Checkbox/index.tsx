import {ICONS} from 'assets';
import React from 'react';

import IconButton from '../IconButton';

const CheckBox = ({isSelected}: {isSelected: boolean}) => {
  return isSelected ? (
    <IconButton disabled={true} imageSource={ICONS.cross} />
  ) : (
    <IconButton disabled={true} imageSource={ICONS.cross} />
  );
};

export default CheckBox;
