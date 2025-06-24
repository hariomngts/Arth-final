import {BaseText, Touchable} from 'primitives';
import {BasicButtonProps, BasicTextProps} from 'primitives/@types';
import React from 'react';
import {ActivityIndicator} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

type Props = BasicButtonProps & BasicTextProps;
const BaseButton = (props: Props) => {
  const {
    bold,
    light,
    title,
    center,
    width,
    height,
    medium,
    disabled,
    children,
    fontSize,
    semibold,
    textColor,
    uppercase,
    fontFamily,
    fontWeight,
    borderWidth,
    borderColor,
    textTestId,
    testID = '',
    borderRadius,
    backgroundColor = Color.primaryBlue,
    marginHorizontal,
    onPress = () => {},
    activeOpacity = 0.7,
    isLoading,
    spinnerColor,
    customDisabledColor,
    ...rest
  } = props;

  return (
    <LinearGradient
      colors={['#558EFD', '#505AE3']}
      style={{
        borderRadius: 10,
      }}
      start={{x: 0, y: 1}}
      end={{x: 1, y: 0}}>
      <Touchable
        accessible
        width={width}
        testID={testID}
        height={height}
        alignItems="center"
        justifyContent="center"
        onPress={isLoading || disabled ? undefined : onPress}
        accessibilityRole="button"
        borderColor={borderColor}
        borderRadius={borderRadius}
        borderWidth={borderWidth}
        activeOpacity={activeOpacity}
        marginHorizontal={marginHorizontal}
        accessibilityLabel={`${'Click to'} ${title}`}
        backgroundColor={disabled ? customDisabledColor || Color.fadedBg : null}
        disabled={disabled}
        {...rest}>
        {isLoading ? (
          <ActivityIndicator color={spinnerColor || Color.white} />
        ) : (
          children || (
            <BaseText
              bold={bold}
              light={light}
              center={center}
              medium={medium}
              color={textColor}
              testID={textTestId}
              semibold={semibold}
              fontSize={fontSize}
              uppercase={uppercase}
              fontFamily={fontFamily}
              fontWeight={fontWeight}>
              {title}
            </BaseText>
          )
        )}
      </Touchable>
    </LinearGradient>
  );
};

export default BaseButton;

BaseButton.defaultProps = {
  isLoading: false,
  title: '',
  testID: '',
  disabled: false,
  onPress: () => {},
  activeOpacity: 0.7,
  textTestId: 'button',
  height: normalize(60),
  textColor: Color.white,
  fontSize: normalize(16),
  borderRadius: normalize(16),
  backgroundColor: Color.primaryBlue,
};
