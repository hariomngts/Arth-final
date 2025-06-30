import {CommonActions, useNavigation} from '@react-navigation/native';
import {ICONS} from 'assets';
import ListCard from 'components/Cards/ListCard';
import {GeneralHeader} from 'components/Header';
import {Column, H7, Row, Spacer, Svg, Touchable} from 'primitives';
import React from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {polaroid} from 'react-native-color-matrix-image-filters';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedDispatch} from 'store';
import {logoutUser} from 'store/slices/auth/authSlice';
import Color from 'themes/colors';
import {vh, vw} from 'themes/metrics';

type SettingProps = {
  ref?: React.Ref<any>;
};

const Setting = ({ref}: SettingProps) => {
  const navigation = useNavigation<any>();
  const dispatch = useTypedDispatch();

  const confirmLogout = () => {
    dispatch(logoutUser());
    // firebaseSignout()
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{name: 'AuthStack', params: {screen: 'Login'}}],
      }),
    );
  };

  const RenderListData = [
    {
      title: 'Resume Details',
      icon: ICONS.security,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.ResumeDetails,
        });
      },
    },
    {
      title: 'Change Password',
      icon: ICONS.security,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.ChangePassword,
        });
      },
    },
    {
      title: 'Payment History',
      icon: ICONS.paymentInf,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.PaymentHistory,
        });
      },
    },

    {
      title: 'FAQ’s',
      icon: ICONS.faqs,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.FAQs,
        });
      },
    },
  ];
  const RenderBottomList = [
    {
      title: 'Report an Issue',
      icon: ICONS.reportIssue,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.ReportIssue,
        });
      },
    },
    {
      title: 'Logout',
      icon: ICONS.logout,
      onPress: () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
          {text: 'Yes', onPress: confirmLogout},
          {
            style: 'destructive',
            text: 'No',
          },
        ]);
      },
    },
  ];
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Color.white}}>
      {RenderListData.map((item, index) => (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={item.onPress}
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            paddingVertical: vw(12),
            borderBottomColor: Color.borderGrey,
            paddingHorizontal: vw(22),
          }}>
          <Row alignContent="center" gap={vw(12)}>
            <Svg
              Component={item.icon}
              style={{height: vw(30), width: vw(30)}}
            />
            <H7 medium color={Color.textBlue}>
              {item.title}
            </H7>
          </Row>
          <Svg
            Component={ICONS.rightArrow}
            style={{height: vw(16), width: vw(16)}}
          />
        </TouchableOpacity>
      ))}
      <View />
      {RenderBottomList.map((item, index) => (
        <TouchableOpacity
          onPress={item.onPress}
          activeOpacity={0.7}
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            paddingVertical: vw(12),
            borderBottomColor: Color.borderGrey,
            paddingHorizontal: vw(22),
          }}>
          <Row alignContent="center" gap={vw(12)}>
            <Svg
              Component={item.icon}
              style={{height: vw(30), width: vw(30)}}
            />
            <H7 medium color={Color.textBlue}>
              {item.title}
            </H7>
          </Row>
          <Svg
            Component={ICONS.rightArrow}
            style={{height: vw(16), width: vw(16)}}
          />
        </TouchableOpacity>
      ))}
    </SafeAreaView>
  );
};

export default Setting;

const styles = StyleSheet.create({});
