import {CommonActions, useNavigation} from '@react-navigation/native';
import {ICONS} from 'assets';
import {BaseButton, NavButton} from 'components/Button';
import {ErrorView} from 'components/Error';
import {BaseInput} from 'components/Inputs';
import {showSuccessToast} from 'components/Toast';
import {useSimpleReducer} from 'hooks/state';
import {Column, H1, H7, Spacer} from 'primitives';
import React from 'react';
import {KeyboardAvoidingView, SafeAreaView, StyleSheet} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedDispatch} from 'store';
import {logoutUser} from 'store/slices/auth/authSlice';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';
import {passwordValidation} from 'utils/regex';

const ConfirmPassword = () => {
  const navigator = useNavigation<any>();
  const dispatch = useTypedDispatch();
  const [state, updateState] = useSimpleReducer({
    password: '',
    isSecureConfPass: true,
    isSecurePass: true,
    confirmPassword: '',
    passwordError: '',
    confirmPassError: '',
  });

  const handlePasswordChange = (text: string) => {
    updateState({
      ...state,
      password: text,
      passwordError: '',
      confirmPassError: '',
    });
  };

  const handleConfirmPassword = (text: string) => {
    updateState({
      ...state,
      confirmPassword: text,
      passwordError: '',
      confirmPassError: '',
    });
  };

  const onPressContinue = () => {
    if (passwordValidation(state.password) && state.confirmPassword) {
      if (state.password !== state.confirmPassword) {
        console.log('Entered password does not match with confirmed password.');
        updateState({
          ...state,
          confirmPassError:
            'Confirm password does not match with entered password.',
        });
      } else {
        console.log('Success');
        navigator.navigate(SCREEN_NAMES.Login);
        showSuccessToast({
          label: 'Success',
          description: 'You have successfully completed this.',
        });
      }
    } else if (!state.confirmPassword) {
      !state.password
        ? updateState({
            ...state,
            passwordError: 'Please enter password..',
          })
        : updateState({
            ...state,
            confirmPassError: 'Please enter confirm password..',
          });
      console.log('Please enter confirm password.');
    } else {
      updateState({
        ...state,
        passwordError: 'Please enter a valid password..',
      });
    }
  };

  return (
    <SafeAreaView style={styles.rootContainer}>
      <NavButton
        onPress={() => {
          if (navigator.canGoBack()) {
            navigator.goBack();
          } else {
            dispatch(logoutUser());
            // firebaseSignout()
            navigator.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [{name: 'AuthStack', params: {screen: 'Login'}}],
              }),
            );
          }
        }}
        marginLeft={normalize(24)}
      />
      <KeyboardAwareScrollView contentContainerStyle={{paddingHorizontal: 23}}>
        <Spacer />
        <H1 color={Color.textBlue}>Create a new password</H1>
        <Spacer small />
        <H7 {...styles.loginDes}>
          Your password must be different from previous used password.
        </H7>
        <Spacer largest />
        <BaseInput
          onrightIconPress={() => {
            updateState({...state, isSecurePass: !state.isSecurePass});
          }}
          secureTextEntry={state.isSecurePass}
          onChangeText={handlePasswordChange}
          value={state.password}
          rightIcon={state.isSecurePass ? ICONS.closeEye : ICONS.eye}
          placeholder="Enter password"
          inputCustomStyle={{
            color: '#676767',
            width: '82%',
          }}
          textContainerStyle={
            state.passwordError ? {borderColor: '#FF4545'} : {}
          }
        />
        <Spacer />
        <BaseInput
          onrightIconPress={() => {
            updateState({...state, isSecureConfPass: !state.isSecureConfPass});
          }}
          secureTextEntry={state.isSecureConfPas}
          onChangeText={handleConfirmPassword}
          value={state.confirmPassword}
          placeholder="Confirm password"
          rightIcon={state.isSecureConfPas ? ICONS.closeEye : ICONS.eye}
          textContainerStyle={
            state.confirmPassError ? {borderColor: '#FF4545'} : {}
          }
          inputCustomStyle={{
            color: '#676767',
            marginTop: 3,
            width: '82%',
          }}
        />
        <Spacer />
        {(state.passwordError || state.confirmPassError) && (
          <ErrorView
            label={
              state.passwordError ? state.passwordError : state.confirmPassError
            }
          />
        )}
      </KeyboardAwareScrollView>
      <KeyboardAvoidingView>
        <Column paddingHorizontal={normalize(24)}>
          <BaseButton
            title="Continue"
            paddingHorizontal={24}
            {...styles.baseButton}
            onPress={onPressContinue}
          />
          <Spacer />
        </Column>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ConfirmPassword;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: '#141414',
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
