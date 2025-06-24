import React, {forwardRef, useEffect, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  Text,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import Color from 'themes/colors';
import {isIOS, normalize, vw} from 'themes/metrics';
import {mergeRefs} from 'utils/ref';
import {removeEmojis} from 'utils/regex';

import {DefaultInputType} from './@types';
import styles from './styles';

const DefaultInput = forwardRef((props: DefaultInputType, ref) => {
  const {
    label,
    value,
    onBlur,
    onFocus,
    errorText = '',
    maxLength = 40,
    textInputStyle,
    onChangeText = () => {},
    testID = `${label}-text-input`,
    ...rest
  } = props;

  const [isFocused, setIsFocused] = useState(false);
  const focusAnim = useRef(new Animated.Value(0)).current;
  const inputRef = useRef<TextInput>(null);

  let color =
    isFocused || value || rest.placeholder ? Color.textBlue : Color.grey;
  let fontWeight = !!value || isFocused || rest.placeholder ? '700' : '400';
  let borderColor = errorText ? Color.red : Color.powderGrey;
  if (errorText) {
    color = Color.red;
  }

  useEffect(() => {
    Animated.timing(focusAnim, {
      duration: 200,
      useNativeDriver: true,
      toValue: isFocused || value || rest.placeholder ? 1 : 0,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    }).start();
  }, [focusAnim, isFocused, value, rest.placeholder]);

  const animate = {
    transform: [
      {
        scale: focusAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.8],
        }),
      },
      {
        translateY: focusAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [normalize(14), isIOS ? normalize(-7) : normalize(-5)],
        }),
      },
      {
        translateX: focusAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [normalize(16), normalize(16 - label.length) || 0],
        }),
      },
    ],
  };
  const onChangeValue = (text: string) => {
    onChangeText(removeEmojis(text));
  };
  return (
    <>
      <TextInput
        value={value}
        style={[styles.input, {borderColor}, textInputStyle]}
        maxLength={maxLength}
        testID={testID}
        ref={mergeRefs(inputRef, ref)}
        autoCapitalize="none"
        onBlur={() => {
          setIsFocused(false);
          if (onBlur) {
            onBlur();
          }
        }}
        onFocus={() => {
          setIsFocused(true);
          if (onFocus) {
            onFocus();
          }
        }}
        onChangeText={onChangeValue}
        {...rest}
      />
      {label ? (
        <TouchableWithoutFeedback onPress={() => inputRef.current?.focus()}>
          <Animated.View style={[styles.labelContainer, animate]}>
            <Text
              style={[
                styles.label,
                {color: color},
                {
                  fontWeight: fontWeight,
                  top: isFocused || value || rest.placeholder ? vw(14) : vw(4),
                },
              ]}>
              {label}
            </Text>
          </Animated.View>
        </TouchableWithoutFeedback>
      ) : null}
    </>
  );
});

export default DefaultInput;

DefaultInput.defaultProps = {
  label: '',
  value: '',
  // onIconPress: () => {},
  onChangeText: () => {},
};
