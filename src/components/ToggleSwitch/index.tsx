import React from 'react';
import { TouchableNativeFeedbackProps } from 'react-native';
import { Switch as RNSwitch, SwitchProps } from 'react-native-switch';
import Color from 'themes/colors';
import { vh } from 'themes/metrics';

interface ToggleSwitchProps {
  value: boolean;
  backgroundActiveColor?: string;
}

const ToggleSwitch = ({
  value,
  backgroundActiveColor = Color.blue,
  ...rest
}: ToggleSwitchProps & SwitchProps & TouchableNativeFeedbackProps) => {
  return (
    <RNSwitch
      backgroundActive={backgroundActiveColor}
      backgroundInactive={Color.heather}
      renderActiveText={false}
      renderInActiveText={false}
      circleBorderWidth={0}
      innerCircleStyle={{
        marginRight: value ? 5 : null,
        marginLeft: value ? null : 5,
      }}
      barHeight={vh(24)}
      circleSize={vh(20)}
      value={value}
      hitSlop={{
        left: 20,
        right: 5,
        top: 15,
        bottom: 10,
      }}
      {...rest}
    />
  );
};

export default ToggleSwitch;

ToggleSwitch.defaultProps = {
  backgroundActiveColor: Color.blue,
};
