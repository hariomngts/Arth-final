import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Dashboard from 'router/TabNavigator/DashBoard';
import DocumentDetail from 'screens/auth/Details/DocumentDetail';
import EpfDetails from 'screens/auth/Details/EpfDetails';
import UserDetailsOne from 'screens/auth/Details/UserDetailsOne';
import UserDetailsTwo from 'screens/auth/Details/UserDetailsTwo';
import Landing from 'screens/auth/Landing';
import Login from 'screens/auth/Login';
import ConfirmPassword from 'screens/auth/Login/ForgotPassword/ConfirmPassword';
import InputPhone from 'screens/auth/Login/ForgotPassword/InputPhone';
import VerifyPhoneOtp from 'screens/auth/Login/ForgotPassword/VerifyPhoneOtp';
import AddEmail from 'screens/auth/SignUp/Email';
import Password from 'screens/auth/SignUp/Password';
import PersonalDetail from 'screens/auth/SignUp/PersonalDetail';
import PhoneNumber from 'screens/auth/SignUp/Phone';
import VerifyOtp from 'screens/auth/SignUp/VerifyOTP';

import {SCREEN_NAMES} from '../ScreenNames';

const styles = StyleSheet.create({});

const AuthStack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <AuthStack.Navigator
      // initialRouteName="Landing"
      // initialRouteName="PersonalDetail"
      screenOptions={{
        headerShown: false,
      }}>
      <AuthStack.Screen component={Landing} name={SCREEN_NAMES.Landing} />
      <AuthStack.Screen component={Login} name={SCREEN_NAMES.Login} />
      <AuthStack.Screen
        component={InputPhone}
        name={SCREEN_NAMES.ForgetPhone}
      />
      <AuthStack.Screen
        component={VerifyPhoneOtp}
        name={SCREEN_NAMES.VerifyForgetPhone}
      />
      <AuthStack.Screen
        component={ConfirmPassword}
        name={SCREEN_NAMES.ChangePassword}
      />
      <AuthStack.Screen component={AddEmail} name={SCREEN_NAMES.AddEmail} />
      <AuthStack.Screen component={VerifyOtp} name={SCREEN_NAMES.VerifyOTP} />
      <AuthStack.Screen
        component={PhoneNumber}
        name={SCREEN_NAMES.PhoneNumber}
      />
      <AuthStack.Screen component={Password} name={SCREEN_NAMES.Password} />
      <AuthStack.Screen
        component={UserDetailsOne}
        name={SCREEN_NAMES.UserDetailsOne}
      />
      <AuthStack.Screen
        component={UserDetailsTwo}
        name={SCREEN_NAMES.UserDetailsTwo}
      />
      <AuthStack.Screen component={EpfDetails} name={SCREEN_NAMES.EpfDetails} />
      <AuthStack.Screen
        component={DocumentDetail}
        name={SCREEN_NAMES.DocumentDetail}
      />
      <AuthStack.Screen
        component={PersonalDetail}
        name={SCREEN_NAMES.PersonalDetail}
      />
    </AuthStack.Navigator>
  );
};

export default AuthNavigator;
