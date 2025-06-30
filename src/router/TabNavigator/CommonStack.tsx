import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {Text, View} from 'react-native';
import {SCREEN_NAMES} from 'router/ScreenNames';
import AddProject from 'screens/dashboard/Account/AddProject';
import ChangePassword from 'screens/dashboard/Account/ChangePassword';
import EditProfile from 'screens/dashboard/Account/EditProfile';
import FAQs from 'screens/dashboard/Account/FAQs';
import PaymentHistory from 'screens/dashboard/Account/PaymentHistory';
import ReportIssue from 'screens/dashboard/Account/ReportIssue';
import ResumeDetails from 'screens/dashboard/Account/ResumeDetails';
import SelectResumeTheme from 'screens/dashboard/Account/SelectResumeTheme';
import Setting from 'screens/dashboard/Account/Setting';
import ClaimRequest from 'screens/dashboard/Claims/ClaimRequest';
import ClaimRequestSubmit from 'screens/dashboard/Claims/ClaimRequestSubmit';
import RequestHistory from 'screens/dashboard/Claims/RequestHistory';
import Notifications from 'screens/dashboard/Home/Notifications';
import PlanInformation from 'screens/dashboard/Home/PlanInformation';
import DocumentUpload from 'screens/dashboard/Policies/DocumentUpload';
import ExtraCharges from 'screens/dashboard/Policies/ExtraCharges';
import PaymentSuccess from 'screens/dashboard/Policies/PaymentSuccess';
import PlansInfo from 'screens/dashboard/Policies/PlansInfo';
import SubscribePlans from 'screens/dashboard/Policies/SubscribePlans';

const CommonStack = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={SCREEN_NAMES.Setting} component={Setting} />
      <Stack.Screen name={SCREEN_NAMES.EditProfile} component={EditProfile} />
      <Stack.Screen name={SCREEN_NAMES.ResumeDetails} component={ResumeDetails} />
      <Stack.Screen
        name={SCREEN_NAMES.ChangePassword}
        component={ChangePassword}
      />
      <Stack.Screen
        name={SCREEN_NAMES.SelectResumeTheme}
        component={SelectResumeTheme}
      />
      <Stack.Screen name={SCREEN_NAMES.ClaimRequest} component={ClaimRequest} />
      <Stack.Screen name={SCREEN_NAMES.ClaimRequestSubmit} component={ClaimRequestSubmit} />
      <Stack.Screen
        name={SCREEN_NAMES.RequestHistory}
        component={RequestHistory}
      />
      <Stack.Screen
        name={SCREEN_NAMES.Notifications}
        component={Notifications}
      />
      <Stack.Screen name={SCREEN_NAMES.AddProject} component={AddProject} />
      <Stack.Screen
        name={SCREEN_NAMES.PaymentHistory}
        component={PaymentHistory}
      />
      <Stack.Screen name={SCREEN_NAMES.ReportIssue} component={ReportIssue} />
      <Stack.Screen name={SCREEN_NAMES.FAQs} component={FAQs} />
      <Stack.Screen
        name={SCREEN_NAMES.PlanInformation}
        component={PlanInformation}
      />
      <Stack.Screen
        name={SCREEN_NAMES.SubscribePlans}
        component={SubscribePlans}
      />
      <Stack.Screen name={SCREEN_NAMES.PlansInfo} component={PlansInfo} />
      <Stack.Screen
        name={SCREEN_NAMES.PaymentSuccess}
        component={PaymentSuccess}
      />
      <Stack.Screen
        name={SCREEN_NAMES.DocumentUpload}
        component={DocumentUpload}
      />
      <Stack.Screen
        name={SCREEN_NAMES.ExtraCharges}
        component={ExtraCharges}
      />
    </Stack.Navigator>
  );
};

export default CommonStack;
