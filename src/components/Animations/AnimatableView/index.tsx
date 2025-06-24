import React from 'react';
import * as Animatable from 'react-native-animatable';
import { AnimatableViewProps } from './@types';

/*
  Add delay method for imperative usage
  
  this.view.delay(200).then(() => this.view.bounce())
*/
Animatable.initializeRegistryWithDefinitions({ delay: { from: {}, to: {} } });

const AnimatableView = ({
  duration,
  delayed,
  animation,
  style = {},
  onLayout,
  children,
}: AnimatableViewProps) => {
  const config = {
    useNativeDriver: true,
    duration: duration || 400,
    delay: delayed ? 250 : undefined,
    animation,
  };

  return (
    <Animatable.View {...config} style={style} onLayout={onLayout}>
      {children}
    </Animatable.View>
  );
};

export default AnimatableView;
