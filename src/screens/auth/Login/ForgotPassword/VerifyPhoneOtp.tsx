import {useNavigation, useRoute} from '@react-navigation/native';
import {
  validateEmailWithOtpApi,
  validatePhonewithOtpAPi,
} from 'apiServices/modules/authApi';
import axios from 'axios';
import {BaseButton, NavButton} from 'components/Button';
import {ErrorView, Errorbox} from 'components/Error';
import OtpErrorModal from 'components/Error/OtpErrorModal';
import {OtpView} from 'components/OTP';
import {showSuccessToast} from 'components/Toast';
import {useSimpleReducer} from 'hooks/state';
import {Column, H1, H7, Spacer} from 'primitives';
import React, {useEffect, useRef, useState} from 'react';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';
import {signUpWithOtpAction} from 'store/slices/auth/action';
import Color from 'themes/colors';
import {normalize, vh, vw} from 'themes/metrics';
import {isIOS} from 'utils/platform';

const VerifyPhoneOtp = () => {
  const [state, updateState] = useSimpleReducer({
    code: '',
    error: '',
    loading: false,
  });
  const [showOtpError, setShowOtpError] = useState<boolean>(false);

  const navigator = useNavigation<any>();
  const routeParams = useRoute<any>()?.params;
  console.log('routeParams', routeParams);
  const errorRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      updateState({
        code: '',
        error: '',
        apiError: '',
        loading: false,
      });
    };
  }, []);

  const validatePhonelWithOtp = async () => {
    try {
      const response = await validatePhonewithOtpAPi({
        phoneNumber: routeParams?.phoneNumber,
        otp: state.code,
      });
      console.log('response', response);
      if (response?.data?.success) {
        showSuccessToast({
          label: 'Success',
          description: 'OTP verified successfully.',
        });
        navigator.navigate('Password');
      }
    } catch (error: any) {
      console.log('error', error);
      updateState({...state, apiError: error.message, loading: false});
    } finally {
      updateState({...state, loading: false});
    }
  };

  const onPressContinue = () => {
    // errorRef?.current?.showError();
    if (state.code.length < 6) {
      updateState({...state, error: 'Please enter a valid OTP'});
      setShowOtpError(true);
    } else {
      updateState({...state, loading: true});
      // routeParams.comingFrom === 'Email'
      //   ? validateEmailWithOtp()
      //   : validatePhonelWithOtp();
      navigator.navigate('ChangePassword');
    }
  };

  const onSetCode = (codee: string) => {
    updateState({...state, code: codee, error: ''});
  };
  const onFillCode = () => {};

  return (
    <SafeAreaView style={styles.rootContainer}>
      <NavButton
        onPress={() => {
          navigator.goBack();
        }}
        marginLeft={normalize(24)}
      />
      <Spacer largest />
      <ScrollView
        contentContainerStyle={{paddingHorizontal: normalize(24)}}
        keyboardShouldPersistTaps="handled">
        <H1 color={Color.textBlue}>{'Verify your phone number'}</H1>
        <Spacer small />
        <H7 {...styles.loginDes}>
          {`Please enter the code we have send to ${routeParams.phoneNumber}`}
        </H7>
        <Spacer largest />
        <OtpView
          hasError={state.error}
          code={state.code}
          onFillCode={() => {
            onFillCode();
          }}
          setCode={(res: any) => onSetCode(res)}
        />
        {state.error && (
          <ErrorView label={state.error} customStyle={{alignSelf: 'center'}} />
        )}
        <Errorbox label={state.apiError} ref={errorRef} />
      </ScrollView>
      <OtpErrorModal
        onClose={() => setShowOtpError(false)}
        visible={showOtpError}
      />
      <Column paddingHorizontal={normalize(24)}>
        <BaseButton
          title="Continue"
          paddingHorizontal={24}
          isLoading={state?.loading}
          {...styles.baseButton}
          onPress={onPressContinue}
        />
        <Spacer />
      </Column>
    </SafeAreaView>
  );
};

export default VerifyPhoneOtp;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  logo: {
    width: normalize(52),
    height: normalize(60),
    marginVertical: normalize(30),
  },
  socialButton: {
    height: vh(60),
    width: vw(60),
    borderWidth: 1,
    backgroundColor: Color.white,
    borderColor: Color.powderGrey,
    borderRadius: normalize(30),
    marginHorizontal: normalize(32),
    // aspectRatio: normalize(113 / 60),
  },
  iconStyle: {
    width: normalize(24),
    height: normalize(24),
  },
  googleIconStyle: {
    width: normalize(30),
    height: normalize(30),
  },
  loginDes: {
    color: Color.textGrey,
    lineHeight: normalize(24),
    paddingRight: normalize(12),
    fontFamily: 'CircularStd-Book',
  },
  forgotPass: {
    fontFamily: 'CircularStd-Book',
    color: Color.textBlue,
    lineHeight: normalize(21),
  },
  baseButton: {
    fontFamily: 'CircularStd-Bold',
    fontSize: normalize(16),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },
  orContinue: {
    fontFamily: 'CircularStd-Book',
    lineHeight: normalize(22),
    letterSpacing: 1,
    color: Color.midGrey,
    marginHorizontal: normalize(16),
  },
});
function setOtp(arg0: (prev: any) => any) {
  throw new Error('Function not implemented.');
}
