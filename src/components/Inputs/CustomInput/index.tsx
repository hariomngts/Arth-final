import {Column, H8, Row, Spacer, Svg} from 'primitives';
import React from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import Color from 'themes/colors';
import {normalize, vh, vw} from 'themes/metrics';

export interface CustomInputProps extends TextInputProps {
  value: string;
  rightIcon: any;
  secureText?: boolean;
  placeHolderText: string;
  onChangeText: (_value: string) => void;
  onPressRightIcon: () => void;
  placeholderTextColor?: string;

  containerStyle?: any;
  label: string;
  inputStyle?: any;
}
export const CustomInput = (props: CustomInputProps) => {
  const {
    value,
    label = 'Email',
    rightIcon,
    secureText,
    onChangeText,
    inputStyle,
    keyboardType,
    containerStyle,
    placeHolderText,
    onPressRightIcon,
    placeholderTextColor,
    ...rest
  } = props;
  return (
    <Column {...styless.rootContainer} {...containerStyle}>
      <Row alignItems="center" justifyContent="space-between">
        <Column>
          <H8 bold color={Color.blue}>
            {label}
          </H8>
          <Spacer smallest />
          <TextInput
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            secureTextEntry={secureText}
            placeholder={placeHolderText}
            style={[styless.input, {...inputStyle}]}
            placeholderTextColor={placeholderTextColor}
            {...rest}
          />
        </Column>
        {rightIcon && (
          <TouchableOpacity activeOpacity={0.7} onPress={onPressRightIcon}>
            <Svg
              Component={rightIcon}
              {...{width: normalize(20), height: normalize(20)}}
            />
          </TouchableOpacity>
        )}
      </Row>
    </Column>
  );
};

const styless = StyleSheet.create({
  rootContainer: {
    height: vw(60),
    backgroundColor: '#E9E9E9',
    borderRadius: 8,
    paddingHorizontal: vw(20),
    justifyContent: 'center',
  },
  input: {
    height: '40%',
    paddingVertical: 0,
    alignItems: 'center',
    marginRight: vw(20),
    color: Color.black,
  },
});

CustomInput.defaultProps = {
  secureText: false,
  placeholderTextColor: 'grey',
  inputStyle: {},
  containerStyle: {},
};
