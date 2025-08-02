import messaging from "@react-native-firebase/messaging";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { setAuthorizationToken } from "apiServices/apiServices";
import { getUserApi } from "apiServices/modules/userApi";
import axios from "axios";
import { BaseButton, NavButton } from "components/Button";
import OtpErrorModal from "components/Error/OtpErrorModal";
import { EmailPhoneInput, PasswordInput } from "components/Inputs";
import { showErrorToast, showSuccessToast } from "components/Toast";
import { useSimpleReducer } from "hooks/state";
import {
  Column,
  H1,
  H7,
  H8,
  Row,
  ScrollView,
  Spacer,
  Touchable,
} from "primitives";
import React, { useEffect, useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { SCREEN_NAMES } from "router/ScreenNames";
import { ModalController } from "service/modal-controller";
import { useTypedDispatch, useTypedSelector } from "store";
import { loginAction } from "store/slices/auth/action";
import { getUserAction } from "store/slices/user/action";
import { setUserDetails } from "store/slices/user/userSlice";
import Color from "themes/colors";
import { isIOS, normalize, vh, vw } from "themes/metrics";
import { permissionComponent } from "utils";
import { REGISTER_FLAG } from "utils/enum";
import { passwordValidation, validateEmail } from "utils/regex";

const Login = () => {
  const initialState = {
    userName: "",
    password: "",
    userNameError: "",
    passwordError: "",
  };
  const [state, updateState] = useSimpleReducer(initialState);
  const [loading, setLoading] = useState<boolean>(false);
  const { userName, password } = state;
  const navigator = useNavigation<any>();
  const dispatch = useTypedDispatch();
  const data = useTypedSelector((state) => state.userReducer);
  async function handleLogin() {
    console.log("handleLogin");
    setLoading(true);
    dispatch(
      loginAction({
        params: { email: userName, password: password },
        success: async (res) => {
          console.log("resaa=====>>>. Ankit", res);
          const { user } = res;
          dispatch(setUserDetails(user));

          // await setAuthorizationToken(res?.accessToken);
          // setLoading(false);
          // showSuccessToast({
          //   label: "Success",
          //   description: "Login Successful",
          // });
          // dispatch(
          //   getUserAction({
          //     params: {userId: res.userId},
          //     success: res => {
          if (!user?.name) {
            navigator.replace(SCREEN_NAMES.AuthStack, {
              screen: SCREEN_NAMES.PersonalDetail,
            });
          } else if (
            user.registerFlag === REGISTER_FLAG.POLICY_PROOF_PAGE ||
            null
          ) {
            navigator.replace(SCREEN_NAMES.AuthStack, {
              screen: SCREEN_NAMES.UserDetailsOne,
            });
          } else if (user.registerFlag === REGISTER_FLAG.CTC_DETAILS_PAGE) {
            navigator.replace(SCREEN_NAMES.AuthStack, {
              screen: SCREEN_NAMES.UserDetailsTwo,
              params: { policyProofId: user?.policies[0]?.policyProofId },
            });
          } else if (user.registerFlag === REGISTER_FLAG.EPF_DETAILS_PAGE) {
            navigator.replace(SCREEN_NAMES.AuthStack, {
              screen: SCREEN_NAMES.EpfDetails,
              params: { ctcId: user?.policies[0]?.ctcDetails?.ctcId },
            });
          } else if (user.registerFlag === REGISTER_FLAG.DOCUMENTS_PAGE) {
            navigator.replace(SCREEN_NAMES.AuthStack, {
              screen: SCREEN_NAMES.DocumentDetail,
              params: { policyProofId: user?.policies[0]?.policyProofId },
            });
          } else if (user.registerFlag === REGISTER_FLAG.DATA_SAVED) {
            navigator.replace(SCREEN_NAMES.Dashboard);
          }
        },
        //     failure: () => {},
        //   }),
        // );
        // navigator.dispatch({
        //   ...CommonActions.reset({
        //     index: 0,
        //     routes: [{name: SCREEN_NAMES.Dashboard}],
        //   }),
        // });
        // },
        failure: (err: string) => {
          setLoading(false);
          err.includes("Email") &&
            updateState({
              ...state,
              userNameError: "Ugh Oh! Seems like a Wrong Userid or Email",
            });
          err.includes("Password") &&
            updateState({
              ...state,
              passwordError: "Ugh Oh! Seems like a wrong Password",
            });
          showErrorToast({ label: "Error", description: err });
        },
      })
    );
  }

  const onPressContinue = () => {
    if (validateEmail(state.userName)) {
      handleLogin();
    } else if (!validateEmail(state.userName)) {
      updateState({ ...state, userNameError: "Enter a valid email" });
    } else {
      updateState({ ...state, passwordError: "Enter a valid email" });
    }
  };

  const onPressForgotPassword = () => {
    navigator?.navigate(SCREEN_NAMES.ForgetPhone);
  };

  return (
    <SafeAreaView style={styles.rootContainer}>
      {/* <NavButton marginLeft={normalize(24)} /> */}
      <Spacer />
      <ScrollView
        paddingHorizontal={normalize(24)}
        keyboardShouldPersistTaps="handled"
      >
        <H1 color={Color.textBlue} bold>
          Login
        </H1>
        <Spacer small />
        <H7 {...styles.loginDes}>Enter the email adress you use to sign in.</H7>
        <Spacer />
        <EmailPhoneInput
          onChangeText={(e: any) => {
            updateState({ userName: e, userNameError: "" });
          }}
          errorText={state.userNameError}
          returnKeyType="next"
          value={userName}
          getInputType={(type) => {
            updateState({ creditialType: type, isPhone: type === "phone" });
          }}
          onPress={() => {}}
        />
        <PasswordInput
          returnKeyType="done"
          textContainerStyle={{ marginVertical: 24 }}
          onChangeText={(e: any) => {
            updateState({ password: e, passwordError: "" });
          }}
          value={password}
          errorText={state.passwordError}
        />
        <Touchable onPress={onPressForgotPassword} alignSelf="flex-end">
          <H8 {...styles.forgotPass} bold>
            {" "}
            Forgot password
          </H8>
        </Touchable>
        <Spacer />
        <Row center>
          <H8 color={Color.midGrey}>Dont have an account?</H8>
          <Touchable onPress={() => navigator?.navigate("AddEmail")}>
            <H8 bold color={Color.textBlue}>
              Sign up?
            </H8>
          </Touchable>
        </Row>
        <Spacer small />
      </ScrollView>
      <Column paddingHorizontal={normalize(24)} paddingBottom={normalize(24)}>
        <BaseButton
          title="Continue"
          isLoading={loading}
          paddingHorizontal={24}
          {...styles.baseButton}
          onPress={onPressContinue}
        />
        {!isIOS && <Spacer />}
      </Column>
    </SafeAreaView>
  );
};

export default Login;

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
