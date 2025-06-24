import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import * as React from 'react';
import {SafeAreaView} from 'react-native';
import VerifyOtp from 'screens/auth/SignUp/VerifyOTP';
import Splash from 'screens/auth/Splash';

import AuthNavigator from './AuthNavigator/AuthNavigator';
import {SCREEN_NAMES} from './ScreenNames';
import CommonStack from './TabNavigator/CommonStack';
import Dashboard from './TabNavigator/DashBoard';

const Stack = createNativeStackNavigator();

export default function ApplicationNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        // initialRouteName={SCREEN_NAMES.Dashboard}
        screenOptions={{headerShown: false, gestureEnabled: false}}>
        <Stack.Screen component={Splash} name={SCREEN_NAMES.Splash} />
        <Stack.Screen
          options={{
            animation: 'fade_from_bottom',
          }}
          component={AuthNavigator}
          name={SCREEN_NAMES.AuthStack}
        />
        <Stack.Screen
          options={
            {
              // animation: 'fade_from_bottom',
            }
          }
          component={Dashboard}
          name={SCREEN_NAMES.Dashboard}
        />

        <Stack.Screen component={CommonStack} name={SCREEN_NAMES.CommonStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
