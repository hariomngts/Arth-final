import {
  Text,
  Easing,
  Animated,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import styles from './styles';
import Color from 'themes/colors';
import { FakeInputType } from './@types';
import React, { useEffect, useRef } from 'react';
import { isIOS, normalize } from 'themes/metrics';

const FakeInput = React.forwardRef((props: FakeInputType, ref: any) => {
  const {
    label = '',
    value,
    onPress,
    errorText,
    valueStyle,
    labelStyle,
    textInputStyle,
    labelContainerStyle,
    ...rest
  } = props;
  const inputRef = useRef<TextInput>(null);
  const focusAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(focusAnim, {
      duration: 200,
      useNativeDriver: true,
      toValue: value ? 1 : 0,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    }).start();
  }, [focusAnim, value]);

  let color = value ? Color.grey : Color.midGrey;
  let borderColor = errorText ? Color.red : Color.powderGrey;
  if (errorText) {
    color = Color.red;
  }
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
          outputRange: [normalize(14), isIOS ? normalize(-25) : normalize(-22)],
        }),
      },
      {
        translateX: focusAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [16, 16 - label.length || 0],
        }),
      },
    ],
  };
  return (
    <TouchableOpacity
      ref={ref}
      style={[
        styles.input,
        {
          borderColor,
        },
        textInputStyle,
      ]}
      onPress={onPress}
      {...rest}
      activeOpacity={0.8}>
      {label ? (
        <TouchableWithoutFeedback onPress={() => inputRef.current?.focus()}>
          <Animated.View
            style={[styles.labelContainer, animate, labelContainerStyle]}>
            <Text
              style={[styles.label, { color }, labelStyle]}
              numberOfLines={1}>
              {label}
              {/* {errorText ? '*' : ''} */}
            </Text>
          </Animated.View>
        </TouchableWithoutFeedback>
      ) : null}
      <Text style={[styles.value, valueStyle]}>{value}</Text>
    </TouchableOpacity>
  );
});

export default FakeInput;

FakeInput.defaultProps = {};
