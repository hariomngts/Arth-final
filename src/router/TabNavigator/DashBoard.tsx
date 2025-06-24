import messaging from '@react-native-firebase/messaging';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React, {useEffect} from 'react';
import {KeyboardAvoidingView, Platform, SafeAreaView} from 'react-native';
import {useSelector} from 'react-redux';
import AccountTab from 'screens/dashboard/Account/AccountTab';
import Claims from 'screens/dashboard/Claims';
import Home from 'screens/dashboard/Home';
import Polices from 'screens/dashboard/Policies';
import {useTypedDispatch, useTypedSelector} from 'store';
import {permissionComponent} from 'utils';

import DashboardTabBar from './components/TabBar';

const Tab = createBottomTabNavigator();

export default function Dashboard() {
  return (
    <Tab.Navigator
      tabBar={props => <DashboardTabBar {...props} />}
      screenOptions={{headerShown: false}}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Policies" component={Polices} />
      <Tab.Screen name="Claims" component={Claims} />
      <Tab.Screen name="Account" component={AccountTab} />
    </Tab.Navigator>
  );
}
