import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, Text, View} from 'react-native';
import {normalize} from 'themes/metrics';

const ProgressIndicator = ({step = 1}: {step: number}) => {
  const animRef = useRef(new Animated.Value(-normalize(382))).current;

  useEffect(() => {
    Animated.timing(animRef, {
      toValue: -normalize(382 - 95.5 * step),
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [animRef]);

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[{transform: [{translateX: animRef}]}, styles.animatedView]}
      />
    </View>
  );
};

export default React.memo(ProgressIndicator);

const styles = StyleSheet.create({
  wrapper: {
    height: 10,
    marginVertical: 26,
    borderWidth: 1,
    borderRadius: 7,
    borderColor: '#D4F0FF',
    width: normalize(382),
    overflow: 'hidden',
  },
  animatedView: {
    width: normalize(382),
    height: 10,
    backgroundColor: '#558EFD',
  },
});
