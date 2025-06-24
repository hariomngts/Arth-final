import {CommonActions, useNavigation} from '@react-navigation/native';
import {verifyPhoneApi} from 'apiServices/modules/authApi';
import {ICONS} from 'assets';
import {BaseButton, NavButton} from 'components/Button';
import {ErrorView, Errorbox} from 'components/Error';
import {BaseInput} from 'components/Inputs';
import {CustomInput} from 'components/Inputs/CustomInput';
import {showErrorToast, showSuccessToast} from 'components/Toast';
import {useSimpleReducer} from 'hooks/state';
import {Column, H1, H2, H7, H8, Row, Spacer, Svg, Touchable} from 'primitives';
import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Color from 'themes/colors';
import {isIOS, normalize} from 'themes/metrics';

const PhoneNumber = () => {
  const [state, updateState] = useSimpleReducer({
    phoneNumber: '',
    phoneError: '',
    apiError: '',
    loading: false,
  });
  const errorRef = useRef<any>(null);

  const handleChange = (text: string) => {
    updateState({...state, phoneNumber: text, phoneError: ''});
  };

  const sendOtpToPhone = async () => {
    try {
      const response = await verifyPhoneApi({phoneNumber: state.phoneNumber});
      if (response?.data?.success) {
        showSuccessToast({
          label: 'Success',
          description: 'OTP sent to phone number!',
        });
        navigator.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              {
                name: 'VerifyOTP',
                params: {comingFrom: 'Phone', phoneNumber: state.phoneNumber},
              },
            ],
          }),
        );
        updateState({...state, loading: false});
      } else {
        throw new Error('Something went wrong!');
      }
    } catch (error: any) {
      // setTimeout(() => errorRef?.current?.showError(), 200);
      showErrorToast({label: 'Error', description: error.message});
      updateState({...state, apiError: error.message, loading: false});
    }
  };

  const onPressContinue = () => {
    if (state.phoneNumber.length === 10) {
      updateState({...state, loading: true});
      sendOtpToPhone();
    } else {
      updateState({...state, phoneError: 'Enter a valid phone number.'});
    }
  };

  const onPressCode = () => {};

  const navigator = useNavigation<any>();

  return (
    <SafeAreaView style={styles.rootContainer}>
      <NavButton
        onPress={() => navigator.goBack()}
        marginLeft={normalize(24)}
      />
      <KeyboardAwareScrollView contentContainerStyle={{paddingHorizontal: 23}}>
        <Spacer />
        <H1 color={Color.textBlue} bold>
          What is your Mobile Number?
        </H1>
        <Spacer small />
        <H7 {...styles.loginDes}>
          Create an account so we can mange your policies even faster.
        </H7>
        <Spacer largest />
        <Row>
          <Touchable
            flex={0.4}
            height={50}
            borderRadius={10}
            backgroundColor="#E9E9E9"
            alignItems="center"
            justifyContent="space-between"
            paddingHorizontal={10}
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
          <Spacer smallest />
          <CustomInput
            containerStyle={{
              ...{flex: 1},
              ...(state.phoneError
                ? {borderColor: '#FF4545', borderWidth: 1}
                : {}),
            }}
            inputStyle={{marginRight: 30}}
            onPressRightIcon={() => {}}
            maxLength={10}
            keyboardType="number-pad"
            label="Phone Number"
            onChangeText={handleChange}
            placeHolderText="Enter your phone number"
            value={state.phoneNumber}
          />
        </Row>
        <Spacer small />
        {state.phoneError && <ErrorView label="Enter a valid phone Number" />}
        <Errorbox label={state.apiError} ref={errorRef} />
      </KeyboardAwareScrollView>
      <KeyboardAvoidingView>
        <Column paddingHorizontal={normalize(24)} paddingBottom={normalize(24)}>
          <BaseButton
            title="Continue"
            paddingHorizontal={24}
            {...styles.baseButton}
            isLoading={state.loading}
            onPress={onPressContinue}
          />
          {!isIOS && <Spacer />}
        </Column>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PhoneNumber;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: Color.textGrey,
    lineHeight: normalize(24),
    paddingRight: normalize(12),
    fontFamily: 'CircularStd-Book',
  },
  baseButton: {
    fontFamily: 'CircularStd-Bold',
    fontSize: normalize(16),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },
});
