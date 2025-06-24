import React from 'react';
import {StyleSheet, Text, TextInput, View, ViewStyle} from 'react-native';
import {vw} from 'themes/metrics';

interface Props {
  value: any;
  icon?: any;
  label?: string;
  onIconPress?: any;
  onChangeText: any;
  errorText?: string;
  editable?: boolean;
  placeholder?: string;
  keyboardType?: string;
  placeholderTextColor?: string;
  mainContainerStyle?: ViewStyle;
}
const CustomTextInput = React.forwardRef(
  (
    {
      placeholder,
      onChangeText,
      value,
      label = 'Name',
      icon,
      onIconPress,
      mainContainerStyle,
    }: Props,
    ref: any,
  ) => {
    return (
      <View style={[styles.main, mainContainerStyle]}>
        {!!label && <Text>{label}</Text>}
        <TextInput
          ref={ref}
          placeholder={placeholder}
          style={styles.inputStyle}
          onChangeText={onChangeText}
        />
      </View>
    );
  },
);

export default CustomTextInput;

const styles = StyleSheet.create({
  main: {
    width: '100%',
    backgroundColor: 'rgba(253, 253, 253, 1)',
    borderWidth: 1,
    borderColor: 'rgba(238, 238, 238, 1)',
    borderRadius: vw(10),
    overflow: 'hidden',
  },
  inputStyle: {
    backgroundColor: 'rgba(225, 225, 225, 1)',
    fontSize: vw(16),
    alignSelf: 'stretch',
    height: vw(60),
  },
});
