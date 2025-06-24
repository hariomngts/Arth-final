import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react';
import {Animated, StyleSheet, Text, View} from 'react-native';
import Color from 'themes/colors';

const AnimatedButton = forwardRef((props, ref) => {
  const [translationAnimation] = useState(new Animated.Value(0));
  const [colorAnimation] = useState(new Animated.Value(0));

  useImperativeHandle(ref, () => ({
    animate: handleAnimate,
  }));

  const handleAnimate = () => {
    Animated.timing(translationAnimation, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        fadeInOutColor();
      }, 200);
    });
  };

  const fadeInOutColor = () => {
    Animated.sequence([
      Animated.timing(colorAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(colorAnimation, {
        toValue: 0,
        duration: 2000,
        useNativeDriver: true,
      }),
    ]).start();
  };
  return (
    <View style={{flex: 1, paddingHorizontal: 10}}>
      <View
        style={{
          height: 52,
          marginTop: 20,
          justifyContent: 'center',
          borderRadius: 10,
          backgroundColor: Color.primaryBlue,
        }}>
        <Animated.View
          style={{
            height: 45,
            width: 45,
            borderWidth: 1,
            borderRadius: 25,
            transform: [
              {
                translateX: translationAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 306],
                }),
              },
            ],
            backgroundColor: colorAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: ['yellow', 'green'],
            }),
          }}
        />
      </View>
    </View>
  );
});

export default AnimatedButton;

const styles = StyleSheet.create({});
