import React from 'react';
import Color from 'themes/colors';
import Toggle from './Toggle';

const CustomSwitch = ({
  value,
  backgroundActiveColor = Color.primaryBlue,
  disabled,
  ...rest
}: any) => {
  return (
    <Toggle
      value={value}
      disabled={disabled}
      backgroundActiveColor={backgroundActiveColor}
      {...rest}
    />
  );
};

export default CustomSwitch;

CustomSwitch.defaultProps = {
  backgroundActiveColor: Color.primaryBlue,
};
