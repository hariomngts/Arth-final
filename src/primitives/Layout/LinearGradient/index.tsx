import React from 'react';
import LinearGradient, {
  LinearGradientProps,
} from 'react-native-linear-gradient';

const LinearGradientLayout = (props: LinearGradientProps) => {
  const {
    end,
    start,
    angle,
    colors,
    useAngle,
    children,
    locations,
    angleCenter,
    style,
    ...rest
  } = props;

  const selfProps = {
    end,
    angle,
    start,
    colors,
    useAngle,
    locations,
    angleCenter,
  };

  const baseStyle = {
    ...rest,
  };

  return (
    <LinearGradient {...selfProps} {...baseStyle} style={style}>
      {children}
    </LinearGradient>
  );
};

export default LinearGradientLayout;
