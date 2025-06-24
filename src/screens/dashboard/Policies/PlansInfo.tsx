import {useNavigation, useRoute} from '@react-navigation/native';
import {IMAGES} from 'assets';
import {BaseButton} from 'components/Button';
import {GeneralHeader} from 'components/Header';
import {Column, H1, H3, H5, H6, H8, Image, Touchable} from 'primitives';
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedSelector} from 'store';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const PlansInfo = () => {
  const navigation: any = useNavigation();
  const [flag, setFlag] = useState(0);
  const {status} = useRoute<any>()?.params;
  const {userId, myPlans, subscribePlans} = useTypedSelector(
    state => state.userReducer,
  );

  const navigateToPlansInfo = (plan: string) => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.PlansInfo,
      params: {
        status: 0,
      },
    });
  };
  const ExtraCharges = () => {
    return (
      <View>
        <H6 color={'#5166E9'} bold marginBottom={vw(10)}>
          Extra Charges
        </H6>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="Plan Information" hideBackButton={true} />
      <>
        <Image source={ConstantsData[status].image} style={styles.imageStyle} />
        <Column gap={vw(20)}>
          <H1 textAlign="center" fontSize={vw(28)} color="#1C5148">
            {ConstantsData[status].title}
          </H1>
          <H8 textAlign="center">{ConstantsData[status].subTitle}</H8>
        </Column>
        <Column gap={vw(20)} alignItems="center">
          <BaseButton
            width={vw(250)}
            height={vw(43)}
            title={status === 2 ? 'View Extra charges' : 'View plans'}
            onPress={() => {
              status === 0
                ? navigation.navigate(SCREEN_NAMES.Dashboard, {
                    screen: 'Policies',
                  })
                : status === 2
                ? navigation.navigate(SCREEN_NAMES.CommonStack, {
                    screen: SCREEN_NAMES.ExtraCharges,
                  })
                : navigation.navigate(SCREEN_NAMES.CommonStack, {
                    screen: SCREEN_NAMES.SubscribePlans,
                    params: {
                      // plan,
                    },
                  });
            }}
          />
          <Touchable>
            <H8 color="#5166E9" semibold>
              Contact Customer Support
            </H8>
          </Touchable>
        </Column>
      </>
    </SafeAreaView>
  );
};

export default PlansInfo;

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

const ConstantsData = [
  {
    image: IMAGES.plans2,
    title: 'Under Review ',
    subTitle:
      'Your purchase plan is currently under review. We appreciate your patience and will notify you once the review process is complete.',
  },
  {
    image: IMAGES.plans2,
    title: 'Cheers ! Review Complete',
    subTitle:
      'Payment Complete. No extra charges required, you will be notified after it is secured.',
  },
  {
    image: IMAGES.plans3,
    title: 'Extra Charges Required',
    subTitle:
      'Payment Complete but extra charges are required for activation of your plan. Please review those changes and complete the payment.',
  },
  {
    image: IMAGES.plans4,
    title: 'Refund in process',
    subTitle:
      'Money will be deposited in your bank account is xx business days. Please wait for till we process  your payment.',
  },
];
