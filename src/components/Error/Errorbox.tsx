import {ICONS} from 'assets';
import {H2, H9, Row, Spacer, Svg} from 'primitives';
import React, {forwardRef, useEffect, useImperativeHandle, useRef} from 'react';
import {Animated, Image, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Color from 'themes/colors';

const ErrorBox = forwardRef(({label}: {label: string}, ref) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useImperativeHandle(ref, () => ({
    showError: () => {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();
      setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }).start();
      }, 2000);
    },
  }));

  return (
    <Animated.View
      style={{
        height: 220,
        width: 180,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Color.warningRed,
        opacity: fadeAnim,
        alignSelf: 'center',
        marginTop: 60,
        borderRadius: 10,
      }}>
      <Image
        style={{height: 80, width: 80}}
        source={require('../../assets/icons/warning.png')}
      />
      <Spacer smallest />
      <H2 bold color={Color.white}>
        {label}
      </H2>
    </Animated.View>
  );
});

export default React.memo(ErrorBox);

const styles = StyleSheet.create({});
