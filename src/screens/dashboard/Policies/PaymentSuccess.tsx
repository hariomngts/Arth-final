import {useNavigation} from '@react-navigation/native';
import {IMAGES} from 'assets';
import {BaseButton} from 'components/Button';
import {GeneralHeader} from 'components/Header';
import {Column, H1, H8, Touchable} from 'primitives';
import React from 'react';
import {Image, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {SCREEN_NAMES} from 'router/ScreenNames';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const PaymentSuccess = () => {
  const navigation: any = useNavigation();

  const navigateToPlansInfo = (plan: string) => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.PlansInfo,
      params: {
        status: 0,
      },
    });
  };
  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="Plan Information" hideBackButton={true} />

      <Image source={IMAGES.plans1} style={styles.imageStyle} />
      <Column gap={vw(20)}>
        <H1 textAlign="center" fontSize={vw(28)} color="#1C5148">
          Payment Complete
        </H1>
        <H8 textAlign="center">Please wait till we review your plan.</H8>
      </Column>
      <Column gap={vw(20)} alignItems="center">
        <BaseButton
          width={vw(250)}
          height={vw(43)}
          title="View plans"
          onPress={navigateToPlansInfo}
        />
        <Touchable>
          <H8 color="#5166E9" semibold>
            Contact Customer Support
          </H8>
        </Touchable>
      </Column>
    </SafeAreaView>
  );
};
export default PaymentSuccess;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
    gap: vw(46),
    paddingHorizontal: vw(23),
  },
  imageStyle: {
    width: vw(300),
    height: vw(300),
    alignSelf: 'center',
    marginTop: vw(40),
  },
});
