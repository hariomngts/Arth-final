import {Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import Color from 'themes/colors';
import {SwitchType} from './@types';

const Switch = (props: SwitchType) => {
  const {
    switchData,
    toggleSwitch,
    containerStyle,
    labelTextStyle,
    labelContainerStyle,
    labelSelectedColor = Color.white,
    labelTextSelectedColor = Color.hotPink,
  } = props;
  const [currentLabel, setCurrentLabel] = useState({
    title: 'Kg',
    id: 1,
  });

  useEffect(() => {
    if (props?.initialValue) setCurrentLabel(props?.initialValue);
  }, [props?.initialValue]);

  const onChangeSwitchValue = (item: number) => {
    setCurrentLabel(switchData[item - 1]);
    toggleSwitch(switchData[item - 1]);
  };
  const labelSelected = {
    backgroundColor: labelSelectedColor,
  };

  const textSelectedColor = {
    color: labelTextSelectedColor,
  };

  return (
    <View style={[styles.switchContainer, containerStyle]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => onChangeSwitchValue(1)}
        disabled={currentLabel.id === 1}
        style={[
          styles.labelStyle,
          currentLabel.id === 1 && labelSelected,
          labelContainerStyle,
        ]}>
        <Text
          style={[
            styles.labelTextStyle,
            currentLabel.id === 1 && textSelectedColor,
            labelTextStyle,
          ]}>
          {switchData[0].title}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => onChangeSwitchValue(2)}
        disabled={currentLabel.id === 2}
        style={[
          styles.labelStyle,
          currentLabel.id === 2 && labelSelected,
          labelContainerStyle,
        ]}>
        <Text
          style={[
            styles.labelTextStyle,
            currentLabel.id === 2 && textSelectedColor,
            labelTextStyle,
          ]}>
          {switchData[1].title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Switch;
