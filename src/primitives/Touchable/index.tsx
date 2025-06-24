import React from 'react';
import { TouchableOpacity } from 'react-native';
import { BasicButtonProps } from 'primitives/@types';

const Touchable = (props: BasicButtonProps) => {
  const {
    testID,
    children,
    disabled,
    accessible = true,
    accessibilityRole,
    accessibilityLabel,
    onPress = () => {},
    activeOpacity = 0.7,
    onLongPress = () => {},
    ...rest
  } = props;

  const baseStyle = {
    ...rest,
  };

  return (
    <TouchableOpacity
      testID={testID}
      style={baseStyle}
      onPress={onPress}
      accessible={accessible}
      onLongPress={onLongPress}
      activeOpacity={activeOpacity}
      disabled={disabled || false}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}>
      {children}
    </TouchableOpacity>
  );
};

export default Touchable;
