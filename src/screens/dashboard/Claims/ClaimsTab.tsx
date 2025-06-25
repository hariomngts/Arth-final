import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ICONS } from 'assets';
import { GeneralHeader } from 'components/Header';
import { Column, Svg } from 'primitives';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { SCREEN_NAMES } from 'router/ScreenNames';
import { useTypedSelector } from 'store';
import { getCurrentClaimAction } from 'store/slices/claims/action';
import Color from 'themes/colors';
import { vw } from 'themes/metrics';

const ClaimsTab = () => {
  const navigation: any = useNavigation();
  const [isDisable, setIsDisable] = React.useState(false);
  const { userId } = useTypedSelector(state => state.userReducer);
  const dispatch: any = useDispatch();

  useFocusEffect(
    React.useCallback(() => {
      dispatch(
        getCurrentClaimAction({
          params: { userId: userId },
          success: (res: any) => {
            console.log('res==>>', res);
          },
          failure: (error: any) => {
            console.log('error==>>', error);
          },
        })
      );
    }, [])
  );

  const cardData = [
    {
      id: 1,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.ClaimRequest,
        });
      },
      icon: ICONS.flagIcon,
      title: 'Submit Relief Request request',
      subTitle: 'Relief Request your Workforce Aid Trust effortlessly',
    },
    {
      id: 2,
      onPress: () => {},
      icon: ICONS.docsClaim,
      title: 'Know how to file Relief Request',
      subTitle: 'Step by step guide',
    },
    {
      id: 3,
      icon: ICONS.phoneClaim,
      onPress: () => {},
      title: 'Contact an insurer',
      subTitle: 'Get in touch with an expert',
    },
    {
      id: 4,
      onPress: () => {},
      icon: ICONS.faqClaim,
      title: 'Need help?',
      subTitle: 'Talk with us about any quires',
    },
    {
      id: 5,
      onPress: () => {
        navigation.navigate(SCREEN_NAMES.CommonStack, {
          screen: SCREEN_NAMES.RequestHistory,
        });
      },
      icon: ICONS.flagIcon,
      title: 'View pending request',
      subTitle: 'View your previous request and history',
    },
  ];


  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerText}>Claims</Text>

        {cardData.map(item => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.7}
            onPress={item.onPress}
            style={styles.cardStyle}
            disabled={item.id === 1 && isDisable}>
            <Svg
              Component={
                item.id === 1 && isDisable ? ICONS.flagIconGrey : item.icon
              }
              style={styles.cardIcon}
            />

            <Column gap={vw(5)} style={{ flex: 1, flexWrap: 'wrap' }}>
              <Text
                style={[
                  styles.titleText,
                  { opacity: item.id === 1 && isDisable ? 0.3 : 1 },
                ]}>
                {item.title}
              </Text>
              <Text
                style={[
                  styles.subTitleText,
                  { opacity: item.id === 1 && isDisable ? 0.3 : 1 },
                ]}>
                {item.subTitle}
              </Text>
            </Column>

            <Svg
              Component={
                item.id === 1 && isDisable
                  ? ICONS.rightCircularGreyArrow
                  : ICONS.rightCircularArrow
              }
              style={styles.arrowStyle}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ClaimsTab;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  scrollContent: {
    paddingHorizontal: vw(23),
    paddingTop: vw(16),
    paddingBottom: vw(32),
  },
  headerText: {
    fontSize: vw(28),
    fontWeight: '600',
    marginBottom: vw(16),
    color: Color.black,
  },
  cardStyle: {
    flexDirection: 'row',
    gap: vw(14),
    alignItems: 'center',
    marginBottom: vw(16),
    backgroundColor: Color.grey2,
    padding: vw(12),
    width: '100%',
    borderRadius: vw(10),
  },
  cardIcon: {
    height: vw(45),
    width: vw(45),
  },
  titleText: {
    fontSize: vw(16),
    fontWeight: '700',
    color: Color.black,
  },
  subTitleText: {
    fontSize: vw(14),
    fontWeight: '400',
    color: '#5F5F5F',
    maxWidth: '98%',
  },
  arrowStyle: {
    height: vw(24),
    width: vw(24),
    position: 'absolute',
    right: vw(18),
  },
});
