import { useNavigation, useRoute } from "@react-navigation/native";
import {
  validateEmailWithOtpApi,
  validatePhonewithOtpAPi,
} from "apiServices/modules/authApi";
import { BaseButton, NavButton } from "components/Button";
import { ErrorView, Errorbox } from "components/Error";
import OtpErrorModal from "components/Error/OtpErrorModal";
import { OtpView } from "components/OTP";
import { showErrorToast, showSuccessToast } from "components/Toast";
import { useSimpleReducer } from "hooks/state";
import { Column, H1, H7, Spacer } from "primitives";
import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";
import { useTypedDispatch } from "store";
import { setUserDetails } from "store/slices/user/userSlice";
import Color from "themes/colors";
import { isIOS, normalize, vh, vw } from "themes/metrics";

const VerifyOtp = () => {
  const [state, updateState] = useSimpleReducer({
    code: "",
    error: "",
    loading: false,
  });
  const navigator = useNavigation<any>();
  const routeParams = useRoute<any>()?.params;
  console.log("routeParams", routeParams);
  const errorRef = useRef<any>(null);
  const [showOtpError, setShowOtpError] = useState<boolean>(false);
  const dispatch = useTypedDispatch();
  useEffect(() => {
    return () => {
      updateState({
        code: "",
        error: "",
        apiError: "",
        loading: false,
      });
    };
  }, []);

  const validateEmailWithOtp = async () => {
    try {
      console.log("idhr");
      const response = await validateEmailWithOtpApi({
        email: routeParams?.email,
        otp: state.code,
      });
      console.log("response", response);
      if (response.data.success) {
        updateState({ ...state, loading: false });
        dispatch(setUserDetails({ email: routeParams?.email }));
        showSuccessToast({
          label: "Success",
          description: "OTP verified successfully.",
        });
        navigator.navigate("PhoneNumber");
      }
    } catch (error: any) {
      console.log("error", error);
      updateState({ ...state, apiError: error.message, loading: false });
      // setTimeout(() => errorRef?.current?.showError(), 200);
      showErrorToast({ label: "Error", description: error.message });
    }
  };

  const validatePhonelWithOtp = async () => {
    try {
      const response = await validatePhonewithOtpAPi({
        phoneNumber: routeParams?.phoneNumber,
        otp: state.code,
      });
      console.log("response", response);
      if (response?.data?.success) {
        updateState({ ...state, loading: false });
        dispatch(setUserDetails({ phoneNumber: routeParams?.phoneNumber }));
        showSuccessToast({
          label: "Success",
          description: "OTP verified successfully.",
        });
        navigator.navigate("Password");
      }
    } catch (error: any) {
      console.log("error", error);
      updateState({ ...state, apiError: error.message, loading: false });
    }
  };

  const onPressContinue = () => {
    // errorRef?.current?.showError();
    if (state.code.length < 6) {
      updateState({ ...state, error: "Please enter a valid OTP" });
      setShowOtpError(true);
    } else {
      updateState({ ...state, loading: true });
      routeParams.comingFrom === "Email"
        ? validateEmailWithOtp()
        : validatePhonelWithOtp();
      // navigator.navigate('Password');
    }
  };

  const onSetCode = (codee: string) => {
    updateState({ ...state, code: codee, error: "" });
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
        contentContainerStyle={{ paddingHorizontal: normalize(24) }}
        keyboardShouldPersistTaps="handled"
      >
        <H1 color={Color.textBlue} bold>{`Verify your ${
          routeParams.comingFrom === "Email" ? "email address" : "phone number"
        }`}</H1>
        <Spacer small />
        <H7 {...styles.loginDes}>
          {`Please enter the code we have send to ${
            routeParams.comingFrom === "Email"
              ? routeParams?.email
              : routeParams?.phoneNumber
          }`}
        </H7>
        <Spacer small />
        <OtpView
          hasError={state.error}
          code={state.code}
          onFillCode={() => {
            onFillCode();
          }}
          setCode={(res: any) => onSetCode(res)}
        />
        {state.error && (
          <ErrorView
            label={state.error}
            customStyle={{ alignSelf: "center" }}
          />
        )}
        <Errorbox label={state.apiError} ref={errorRef} />
      </ScrollView>
      <Column paddingHorizontal={normalize(24)} paddingBottom={normalize(24)}>
        <BaseButton
          title="Continue"
          paddingHorizontal={24}
          isLoading={state?.loading}
          {...styles.baseButton}
          onPress={onPressContinue}
        />
        {!isIOS && <Spacer />}
      </Column>
      <OtpErrorModal
        onClose={() => setShowOtpError(false)}
        visible={showOtpError}
      />
    </SafeAreaView>
  );
};

export default VerifyOtp;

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
    fontFamily: "CircularStd-Book",
  },
  forgotPass: {
    fontFamily: "CircularStd-Book",
    color: Color.textBlue,
    lineHeight: normalize(21),
  },
  baseButton: {
    fontFamily: "CircularStd-Bold",
    fontSize: normalize(16),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },
  orContinue: {
    fontFamily: "CircularStd-Book",
    lineHeight: normalize(22),
    letterSpacing: 1,
    color: Color.midGrey,
    marginHorizontal: normalize(16),
  },
});
function setOtp(arg0: (prev: any) => any) {
  throw new Error("Function not implemented.");
}
