import React from 'react';
import styles from './styles';
import {ButtonWithIconsTextProps} from './@types';
import {Column, H7, H8, H9, Image, Row, Touchable} from 'primitives';
// import {Icons} from 'assets';

const ButtonWithIconsText = (props: ButtonWithIconsTextProps) => {
  const {
    samples,
    disabled,
    primaryText,
    onPressCard,
    imageSource,
    secondaryText,
    containerStyle,
    boldPrimaryText,
    rightIconEnable,
    primaryTextColor,
    boldSecondaryText,
    textContainerStyle,
    secondaryTextColor,
    imageStyle = styles.imageStyle,
    rightIcon,
  } = props;
  function normalize(_arg0: number): import('react-native').DimensionValue {
    throw new Error('Function not implemented.');
  }

  return (
    <Touchable
      {...styles.containerStyle}
      {...containerStyle}
      activeOpacity={0.9}
      onPress={onPressCard}
      disabled={disabled}>
      {samples && (
        <Column {...styles.sampleView}>
          <H9>{samples}</H9>
        </Column>
      )}

      <Row alignItems="center" justifyContent="space-between">
        <Row>
          <Image source={imageSource} style={imageStyle} />
          <Column marginLeft={normalize(18)} {...textContainerStyle}>
            <H7 bold={boldPrimaryText} color={primaryTextColor}>
              {primaryText}
            </H7>
            <H8
              marginTop={10}
              bold={boldSecondaryText}
              color={secondaryTextColor}>
              {secondaryText}
            </H8>
          </Column>
        </Row>
        {rightIconEnable && (
          <Image source={rightIcon} style={{height: 10, width: 10}} />
        )}
      </Row>
    </Touchable>
  );
};

export default ButtonWithIconsText;
