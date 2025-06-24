import React from 'react';
import styles from './styles';
import { Svg } from 'primitives';
import Color from 'themes/colors';
import FakeInput from '../FakeInput';
import { TouchableInputType } from './@types';
import { Text, View, TouchableOpacity } from 'react-native';

const TouchableInput = (props: TouchableInputType) => {
  const {
    icon,
    label,
    value,
    iconStyle,
    errorText = '',
    rightLabel,
    onPress,
    onIconPress = onPress,
    textInputStyle,
    textContainerStyle,
    rightLabelStyle,
    customBorderColor = Color.powderGrey,
    ...restOfProps
  } = props;
  let borderColor = errorText ? Color.red : customBorderColor;
  return (
    <>
      <View style={[styles.rootContainer, { borderColor }, textContainerStyle]}>
        <FakeInput
          value={value}
          label={label}
          onPress={onPress}
          textInputStyle={textInputStyle}
          errorText={errorText}
          {...restOfProps}
        />
        {icon || rightLabel ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onIconPress}
            disabled={!onIconPress}
            style={[styles.iconContainer]}>
            {rightLabel ? (
              <Text style={[styles.rightLabel, rightLabelStyle]}>
                {rightLabel}
              </Text>
            ) : (
              <Svg Component={icon} {...styles.imageStyle} {...iconStyle} />
            )}
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>
      {/* {errorText ? (
        <Text style={styles.error}>{errorText}</Text>
      ) : (
        <Text style={styles.error} />
      )} */}
    </>
  );
};

export default TouchableInput;
