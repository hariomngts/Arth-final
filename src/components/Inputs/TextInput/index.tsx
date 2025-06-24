import {Svg} from 'primitives';
import React, {forwardRef} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import Color from 'themes/colors';
import {removeEmojis} from 'utils/regex';

import DefaultInput from '../Default';
import {TextInputFieldType} from './@types';
import styles from './styles';

const TextInputField = forwardRef((props: TextInputFieldType, ref) => {
  const {
    icon,
    label = '',
    value,
    onBlur,
    onFocus,
    hitSlop = {top: 10, bottom: 10, left: 10, right: 10},
    iconStyle = {},
    onChangeText = () => {},
    errorText = '',
    rightLabel,
    onIconPress,
    textInputStyle,
    rightLabelStyle = styles.rightLabel,
    textContainerStyle,
    ...restOfProps
  } = props;
  let borderColor = errorText ? Color.red : Color.powderGrey;

  const onChangeValue = (text: string) => {
    onChangeText(removeEmojis(text));
  };

  return (
    <>
      <View style={[styles.rootContainer, {borderColor}, textContainerStyle]}>
        <DefaultInput
          ref={ref}
          value={value}
          label={label}
          onBlur={onBlur}
          onFocus={onFocus}
          errorText={errorText}
          onChangeText={onChangeValue}
          textInputStyle={textInputStyle}
          {...restOfProps}
        />
        {icon || rightLabel ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onIconPress}
            disabled={!onIconPress}
            hitSlop={hitSlop}
            style={[styles.iconContainer]}>
            {rightLabel ? (
              <Text style={rightLabelStyle}>{rightLabel}</Text>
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
});

export default TextInputField;
