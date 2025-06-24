import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import Color from 'themes/colors';
import {SCREEN_HEIGHT, SCREEN_WIDTH, vh, vw} from 'themes/metrics';

interface Props {
  visible?: boolean;
}

/**
 * Renders a loader component based on the visibility prop.
 *
 * @param {Props} props - The component props.
 * @param {boolean} [props.visible=true] - Determines whether the loader is visible or not.
 * @return {JSX.Element | null} The loader component or null if it is not visible.
 */
export default function Loader({visible = true}: Props) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.innerCon}>
        <ActivityIndicator size="large" color={Color.primaryBlue} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    top: 0,
    left: 0,
    width: SCREEN_WIDTH,
    alignItems: 'center',
    position: 'absolute',
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  innerCon: {
    width: vw(90),
    height: vh(70),
    alignItems: 'center',
    borderRadius: vh(10),
    justifyContent: 'center',
    backgroundColor: Color.white,
  },
});
