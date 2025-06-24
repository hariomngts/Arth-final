import { useNavigation } from '@react-navigation/native';
import { ICONS } from 'assets';
import { BaseButton } from 'components/Button';
import { ErrorView } from 'components/Error';
import { GeneralHeader } from 'components/Header';
import { BaseInput, TextInputField } from 'components/Inputs';
import { showSuccessToast } from 'components/Toast';
import { useSimpleReducer } from 'hooks/state';
import { Column, Spacer } from 'primitives';
import React from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SCREEN_NAMES } from 'router/ScreenNames';
import { useTypedDispatch, useTypedSelector } from 'store';
import { updatePasswordAction } from 'store/slices/user/action';
import Color from 'themes/colors';
import { vw } from 'themes/metrics';
import { passwordValidation } from 'utils/regex';

const ChangePassword = () => {
  const navigation = useNavigation<any>();
  const dispatch = useTypedDispatch();
  const { email } = useTypedSelector((state: any) => state.userReducer);
  const [state, updateState] = useSimpleReducer({
    currentPassword: '',
    password: '',
    confirmPassword: '',
    isSecureCurrentPass: true,
    isSecurePass: true,
    isSecureConfPass: true,
    passwordError: '',
    currentPasswordError: '',
    confirmPassError: '',
  });

  const handleCurrentPasswordChange = (text: string) => {
    updateState({
      ...state,
      currentPassword: text,
      passwordError: '',
      currentPasswordError: '',
      confirmPassError: '',
    });
  };
  const handlePasswordChange = (text: string) => {
    updateState({
      ...state,
      password: text,
      passwordError: '',
      currentPasswordError: '',
      confirmPassError: '',
    });
  };

  const handleConfirmPassword = (text: string) => {
    updateState({
      ...state,
      confirmPassword: text,
      passwordError: '',
      currentPasswordError: '',
      confirmPassError: '',
    });
  };
  const onPressContinue = () => {
    if (passwordValidation(state.password) && state.confirmPassword) {
      if (state.password !== state.confirmPassword) {
        // console.log('Entered password does not match with confirmed password.');
        updateState({
          ...state,
          confirmPassError:
            'Confirm password does not match with entered password.',
        });
      } else {
        // console.log('Success');
        dispatch(
          updatePasswordAction({
            email,
            current: state.currentPassword,
            new: state.password,
          }),
        ).unwrap().then((res: any) => {
          showSuccessToast({
            label: 'Success',
            description: 'You have successfully completed this.',
          });
          navigation.goBack();
        })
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
      //   console.log('Please enter confirm password.');
    } else {
      updateState({
        ...state,
        passwordError: 'Please enter a valid password..',
      });
    }
  };
  return (
    <SafeAreaView style={styles.rootContainer}>
      <GeneralHeader label="Change Password" />
      <KeyboardAwareScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 23 }}>
        <Spacer largest />
        <TextInputField
          value={state.currentPassword}
          // ref={ref => {
          //   inputRefs.current[1] = ref;
          // }}
          onIconPress={() =>
            updateState({
              ...state,
              isSecureCurrentPass: !state.isSecureCurrentPass,
            })
          }
          icon={state.isSecureCurrentPass ? ICONS.closeEye : ICONS.eye}
          label="Enter Current Password"
          secureTextEntry={state.isSecureCurrentPass}
          onChangeText={handleCurrentPasswordChange}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: state.currentPasswordError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          errorText={state.currentPasswordError}
        />
        <Spacer />
        <TextInputField
          value={state.password}
          // ref={ref => {
          //   inputRefs.current[1] = ref;
          // }}
          onIconPress={() =>
            updateState({
              ...state,
              isSecurePass: !state.isSecurePass,
            })
          }
          icon={state.isSecurePass ? ICONS.closeEye : ICONS.eye}
          label="Enter New Password"
          secureTextEntry={state.isSecurePass}
          onChangeText={handlePasswordChange}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: state.passwordError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          errorText={state.passwordError}
        />
        <Spacer />
        <TextInputField
          value={state.confirmPassword}
          // ref={ref => {
          //   inputRefs.current[1] = ref;
          // }}
          onIconPress={() =>
            updateState({
              ...state,
              isSecureConfPass: !state.isSecureConfPass,
            })
          }
          icon={state.isSecureConfPass ? ICONS.closeEye : ICONS.eye}
          label="Confirm New Password"
          secureTextEntry={state.isSecureConfPass}
          onChangeText={handleConfirmPassword}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: state.passwordError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          errorText={state.passwordError}
        />

        {(state.passwordError || state.confirmPassError) && (
          <ErrorView
            label={
              state.passwordError ? state.passwordError : state.confirmPassError
            }
          />
        )}
      </KeyboardAwareScrollView>
      <KeyboardAvoidingView>
        <Column paddingHorizontal={vw(24)}>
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

export default ChangePassword;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: '#141414',
    lineHeight: vw(24),
    paddingRight: vw(12),
    fontFamily: 'CircularStd-Book',
  },
  baseButton: {
    fontFamily: 'CircularStd-Bold',
    fontSize: vw(16),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },
});
