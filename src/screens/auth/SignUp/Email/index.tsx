import { CommonActions, useNavigation } from "@react-navigation/native";
import { verifyEmailApi } from "apiServices/modules/authApi";
import { BaseButton, NavButton } from "components/Button";
import { ErrorView, Errorbox } from "components/Error";
import { BaseInput } from "components/Inputs";
import { showErrorToast, showSuccessToast } from "components/Toast";
import { useSimpleReducer } from "hooks/state";
import { Column, H1, H7, Spacer } from "primitives";
import React, { useRef } from "react";
import { KeyboardAvoidingView, SafeAreaView, StyleSheet } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useTypedDispatch } from "store";
import { logoutUser } from "store/slices/auth/authSlice";
import Color from "themes/colors";
import { normalize, vw } from "themes/metrics";
import { isIOS } from "utils/platform";
import { validateEmail } from "utils/regex";

const AddEmail = () => {
  const [state, updateState] = useSimpleReducer({
    email: "",
    emailError: "",
    apiError: "",
    loading: false,
  });
  const navigator = useNavigation<any>();
  const errorRef = useRef<any>(null);
  const buttonRef = useRef<any>(null);
  const dispatch = useTypedDispatch();
  const sendOtpToEmail = async () => {
    try {
      updateState({ ...state, loading: true });
      const response = await verifyEmailApi({
        email: state.email.toLowerCase().trim(),
      });
      const { data } = response;
      if (data?.success) {
        showSuccessToast({
          label: "Success",
          description: "OTP sent to email!",
        });
        navigator.navigate("VerifyOTP", {
          comingFrom: "Email",
          email: state.email.toLowerCase().trim(),
        });
        updateState({ ...state, loading: false });
      } else {
        throw new Error("Something went wrong!");
      }
    } catch (error: any) {
      let errorMessage = error?.response?.data?.data?.message;
      updateState({ ...state, apiError: errorMessage, loading: false });
      console.log("error", error);
      showErrorToast({
        label: "Error",
        description: errorMessage || "Something went wrong!",
      });
    }
  };
  // console.log('apiError', state.apiError);
  const onPressContinue = () => {
    // navigator.navigate('VerifyOTP', {
    //   comingFrom: 'Email',
    //   email: state.email,
    // });
    buttonRef?.current?.animate();
    if (validateEmail(state.email.toLowerCase().trim())) {
      updateState({ ...state, loading: true });
      sendOtpToEmail();
      // navigator.navigate('VerifyOTP', {
      //   comingFrom: 'Email',
      //   email: state.email,
      // });
    } else {
      // updateState({...state, emailError: 'Enter a valid email'});
    }
  };

  const handleOnChange = (text: string) => {
    updateState({ ...state, email: text, emailError: "" });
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
                routes: [{ name: "AuthStack", params: { screen: "Login" } }],
              })
            );
          }
        }}
        marginLeft={normalize(24)}
      />
      <KeyboardAwareScrollView
        contentContainerStyle={{ paddingHorizontal: 23 }}
      >
        <Spacer />
        <H1 color={Color.textBlue} bold>
          What is your email address?
        </H1>
        <Spacer small />
        <H7 {...styles.loginDes}>
          Create an account so we can mange your policies even faster.
        </H7>
        <Spacer largest />
        <BaseInput
          value={state.email}
          onChangeText={handleOnChange}
          keyboardType={"email-address"}
          autoCapitalize="none" // ✅ prevents first-letter caps
          placeholder="Enter your email address"
          textContainerStyle={
            state.emailError ? { borderColor: "#FF4545" } : {}
          }
          inputCustomStyle={{
            color: "#676767",
          }}
        />
        <Spacer small />
        {state.emailError && <ErrorView label="Enter a valid email" />}
        <Errorbox label={state.apiError} ref={errorRef} />
      </KeyboardAwareScrollView>
      {/* <AnimatedButton ref={buttonRef} /> */}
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

export default AddEmail;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: "#141414",
    lineHeight: normalize(24),
    paddingRight: normalize(12),
    fontFamily: "CircularStd-Book",
  },
  baseButton: {
    fontFamily: "CircularStd-Bold",
    fontSize: normalize(16),
  },
});
