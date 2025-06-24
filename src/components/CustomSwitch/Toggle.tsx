import Color from 'themes/colors';
import React, { useState } from 'react';
import { normalize } from 'themes/metrics';
import { View, TouchableOpacity, Animated } from 'react-native';

const Toggle = ({
  value,
  onValueChange,
  backgroundActiveColor,
  disabled,
}: any) => {
  const [switchValue, setSwitchValue] = useState(value);
  const animatedValue = new Animated.Value(switchValue ? 1 : 0);

  const toggleSwitch = () => {
    const newValue = !switchValue;
    setSwitchValue(newValue);
    onValueChange(newValue);
    Animated.timing(animatedValue, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  return (
    <TouchableOpacity
      onPress={toggleSwitch}
      activeOpacity={0.9}
      hitSlop={{
        left: normalize(20),
        right: normalize(5),
        top: normalize(15),
        bottom: normalize(10),
      }}
      disabled={disabled}>
      <View
        style={{
          width: normalize(46),
          height: normalize(24),
          borderRadius: 24,
          backgroundColor: switchValue ? backgroundActiveColor : Color.heather,
          justifyContent: 'center',
        }}>
        <Animated.View
          style={{
            width: normalize(19),
            height: normalize(19),
            borderRadius: 10,
            marginLeft: 2,
            backgroundColor: 'white',
            position: 'absolute',
            transform: [{ translateX }],
          }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default Toggle;
