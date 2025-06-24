import OTPInputView from '@twotalltotems/react-native-otp-input';
import React from 'react';
import {useEffect, useRef} from 'react';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

export const OtpView = (props: any) => {
  const otpRef = useRef<any>(null);
  const {code, setCode, onFillCode, pinCount = 6, ...rest} = props;

  useEffect(() => {
    setTimeout(() => otpRef?.current?.focusField(0), 250);
  }, []);

  const onChangeCode = (_res: string) => {
    setCode(_res);
  };

  const onFilledCode = (_filledCode: string) => {
    onFillCode(_filledCode);
  };

  return (
    <OTPInputView
      ref={otpRef}
      code={code}
      pinCount={pinCount}
      autoFocusOnLoad={false}
      style={{width: '90%', height: 100, alignSelf: 'center'}}
      keyboardType="number-pad"
      // secureTextEntry
      codeInputFieldStyle={[
        {
          borderRadius: 8,
          color: '#5166E9',
          width: normalize(50),
          height: normalize(52),
          fontSize: normalize(18),
          backgroundColor: '#E9E9E9',
        },
        props?.hasError && {borderWidth: 1, borderColor: '#FF4545'},
      ]}
      onCodeChanged={(_res: string) => onChangeCode(_res)}
      onCodeFilled={_filledCode => onFilledCode(_filledCode)}
      {...rest}
    />
  );
};
