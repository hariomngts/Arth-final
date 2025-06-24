import styles from './styles';
import Color from 'themes/colors';
import FakeInput from '../FakeInput';
import DefaultInput from '../Default';
import React, { useEffect, useState } from 'react';
import { InputWithSwitchType, SwitchDataType } from './@types';
import { Text, TouchableOpacity, View } from 'react-native';

const InputWithSwitch = (props: InputWithSwitchType) => {
  const {
    label,
    value,
    errorText,
    switchData,
    isTouchable,
    maxLength = 40,
    textContainerStyle,
    toggleSwitch = () => {},
    testID = `${label}-text-input-switch`,
    switchDataValue,
    ...rest
  } = props;

  const [currentLabel, setCurrentLabel] = useState<SwitchDataType>({
    title: 'Kg',
    id: 1,
  });

  useEffect(() => {
    if (switchDataValue) {
      const newLabel = switchData.find(
        (item) => item.title === switchDataValue,
      );

      if (newLabel) {
        setCurrentLabel(newLabel);
      }
    }
  }, [switchDataValue]);

  let borderColor = errorText ? Color.red : Color.powderGrey;

  const labelSelected = {
    backgroundColor: Color.white,
  };
  const textSelectedColor = {
    color: Color.hotPink,
  };
  const onChangeSwitchValue = (item: number) => {
    setCurrentLabel(switchData[item - 1]);
    toggleSwitch(switchData[item - 1]);
  };
  const changeSwitch = (val: number) => () => {
    onChangeSwitchValue(val);
  };
  return (
    <>
      <View
        style={[
          styles.rootContainer,
          { borderColor },
          textContainerStyle,
          isTouchable && styles.touchableContainer,
        ]}>
        {isTouchable ? (
          <FakeInput value={value} label={label} testID={testID} {...rest} />
        ) : (
          <DefaultInput
            value={value}
            label={label}
            maxLength={maxLength}
            testID={testID}
            {...rest}
          />
        )}
        <View style={styles.switchContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={changeSwitch(1)}
            disabled={currentLabel.id === 1}
            style={[styles.labelStyle, currentLabel.id === 1 && labelSelected]}>
            <Text
              style={[
                styles.labelTextStyle,
                currentLabel.id === 1 && textSelectedColor,
              ]}>
              {switchData[0].title}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={changeSwitch(2)}
            disabled={currentLabel.id === 2}
            style={[styles.labelStyle, currentLabel.id === 2 && labelSelected]}>
            <Text
              style={[
                styles.labelTextStyle,
                currentLabel.id === 2 && textSelectedColor,
              ]}>
              {switchData[1].title}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* {errorText ? (
        <Text style={styles.error}>{errorText}</Text>
      ) : (
        <Text style={styles.error} />
      )} */}
    </>
  );
};

InputWithSwitch.defaultProps = {
  value: '',
  testID: '',
  maxLength: 40,
  errorText: '',
  label: 'mg/dL',
  isTouchable: false,
  switchData: [],
  onPress: () => {},
  toggleSwitch: () => {},
  onChangeText: () => {},
};

export default InputWithSwitch;
