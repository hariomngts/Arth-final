import {NavButton} from 'components/Button';
import {Row, Svg, Touchable} from 'primitives';
import React, {forwardRef} from 'react';
import {useTranslation} from 'react-i18next';
import {TextInput} from 'react-native';
// import { Icons } from 'assets';
import Color from 'themes/colors';
import {removeEmojis} from 'utils/regex';

import {SearchHeaderType} from '../@types';
import styles from './styles';

const SearchHeader = forwardRef((props: SearchHeaderType, ref: any) => {
  const {t} = useTranslation();
  const {
    value,
    iconStyle,
    inputStyle,
    onbackPress,
    onPressClear,
    containerStyle,
    onPressRightIcon,
    blurOnSubmit = false,
    onChangeText = () => {},
    label = t('search_medicine'),
    rightIconStyle = styles.icon,
    placeholderTextColor = Color.textGrey1,
    rightIcon = null,
  } = props;

  const onChangeValue = (text: string) => {
    onChangeText(removeEmojis(text));
  };

  return (
    <Row paddingBottom={5} backgroundColor={Color.white} overflow="hidden">
      <Row {...styles.container} {...containerStyle}>
        <NavButton
          backgroundColor={Color.white}
          iconStyle={(styles.backIcon, iconStyle)}
          onPress={onbackPress}
        />
        <Row alignItems="center">
          <TextInput
            ref={ref}
            value={value}
            maxLength={40}
            placeholder={label}
            blurOnSubmit={blurOnSubmit}
            onChangeText={onChangeValue}
            placeholderTextColor={placeholderTextColor}
            hitSlop={{
              left: 10,
              right: 0,
              top: 20,
              bottom: 20,
            }}
            style={[styles.textInput, inputStyle]}
          />
          {!value ? (
            <Touchable onPress={onPressRightIcon}>
              <Svg style={rightIconStyle} Component={rightIcon} />
            </Touchable>
          ) : (
            <Touchable onPress={onPressClear}>
              {/* <Svg style={styles.icon} Component={Icons.GreyCross} /> */}
            </Touchable>
          )}
        </Row>
      </Row>
    </Row>
  );
});

export default SearchHeader;
