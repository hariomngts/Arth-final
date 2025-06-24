import {ICONS} from 'assets';
/* eslint-disable @typescript-eslint/no-unused-vars */
import {t} from 'i18next';
import {Column, H8, Row, Spacer, Svg, Touchable} from 'primitives';
import React, {forwardRef, useEffect, useState} from 'react';
import Color from 'themes/colors';
// import { Icons } from 'assets';
import {normalize, vw} from 'themes/metrics';
import {isNumberLike} from 'utils/checkType';

import TextInputField from '../TextInput';
import {TextInputFieldType} from '../TextInput/@types';

const EmailPhoneInput = forwardRef((props: TextInputFieldType, ref) => {
  const {
    value,
    errorText,
    hardLabel = '',
    onChangeText = () => {},
    onPressCode = () => {},
    countryCode,
    countryFlag,
    onPress,
    getInputType = () => {},
    ...rest
  } = props;
  const [type, setType] = useState('email');
  // const [isInputFocus, setisInputFocus] = useState(false);

  /**
   * @description set lael type when hardlabel is passed.
   */
  useEffect(() => {
    setType(hardLabel);
    getInputType(hardLabel);
  }, [hardLabel]);

  const updateType = (types: string) => {
    setType(types);
    getInputType(types);
  };
  /**
   *
   * @param labels
   * @description check label type is Phone/Email
   */
  const validateLabelType = (labels: string) => {
    if (labels && isNumberLike(labels)) updateType('phone');
    else updateType('email');
  };

  /**
   *
   * @param item on change string
   */
  const onChangeInput = (item: string) => {
    // if (!hardLabel) {
    //   validateLabelType(item);
    // }
    onChangeText(item);
  };

  const handleLabelType = () => {
    return 'Email or User Id';
    return t('phone_email');
  };

  return (
    <Row>
      {type === 'phone' && (
        <Touchable
          flex={0.3}
          height={50}
          borderRadius={10}
          backgroundColor="#E9E9E9"
          alignItems="center"
          justifyContent="space-between"
          paddingHorizontal={vw(8)}
          flexDirection="row"
          activeOpacity={0.9}
          onPress={onPressCode}>
          <Column>
            <H8 bold color={Color.blue}>
              Country
            </H8>
            <Spacer smallest />
            <Row>
              <Svg Component={ICONS.flag} style={{height: 18, width: 18}} />
              <Spacer small />
              <H8>+91</H8>
            </Row>
          </Column>
        </Touchable>
      )}
      <TextInputField
        ref={ref}
        textContainerStyle={{flex: 1}}
        errorText={errorText}
        label={handleLabelType()}
        maxLength={40}
        value={value}
        onChangeText={onChangeInput}
        {...rest}
      />
    </Row>
  );
});

export default EmailPhoneInput;
