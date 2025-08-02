import {Column, H8, Image, Row, Svg, Touchable} from 'primitives';
import React from 'react';
import {TextInput} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';
import {removeEmojis} from 'utils/regex';

import {BaseInputType} from './@types';
import styles from './styles';

const BaseInput = (props: BaseInputType) => {
  const {
    label,
    value,
    leftIcon,
    rightIcon,
    errorText,
    iconStyle = styles.iconStyle,
    rightLabel,
    onChangeText,
    leftIconContainer,
    rightIconContainer,
    maxLength = 40,
    textContainerStyle,
    testID = `${label}-text-input`,
    rightLabelStyle,
    inputCustomStyle,
    onrightIconPress = () => {},
    isPng = false,
    ...rest
  } = props;

  const onChangeValue = (text: string) => {
    onChangeText(props.multiline ? text : removeEmojis(text));
  };
  let borderColor = errorText ? Color.red : Color.borderGrey3;

  return (
    <>
      <Row
        {...styles.rootContainer}
        borderColor={borderColor}
        {...textContainerStyle}>
        {leftIcon && (
          <Column center {...styles.leftIconContainer} {...leftIconContainer}>
            {isPng ? (
              <Image
                source={leftIcon}
                style={{height: 20, width: 20, marginRight: 8}}
              />
            ) : (
              <Svg
                style={styles.iconStyle}
                {...iconStyle}
                Component={leftIcon}
              />
            )}
          </Column>
        )}
        <TextInput
          value={value}
          style={[
            styles.input,
            
            inputCustomStyle,
            {
              borderColor: Color.primaryBlue,
            },
          ]}
          maxLength={maxLength}
          testID={testID}
          placeholder={label}
          placeholderTextColor={Color.midGrey}
          onChangeText={onChangeValue}
          numberOfLines={1}
          {...rest}
        />
        {!rightLabel && rightIcon && (
          <Touchable
            onPress={onrightIconPress}
            {...styles.rightIconContainer}
            {...rightIconContainer}>
            <Svg style={iconStyle} Component={rightIcon} />
          </Touchable>
        )}
        <H8 {...styles.rightLabel} center {...rightLabelStyle}>
          {rightLabel}
        </H8>
      </Row>

      {/* {errorText ? (
        <Text style={styles.error}>{errorText}</Text>
      ) : (
        <Text style={styles.error} />
      )} */}
    </>
  );
};

BaseInput.defaultProps = {
  value: '',
  testID: '',
  maxLength: 40,
  errorText: '',
  label: '',
  onChangeText: () => {},
};

export default BaseInput;
