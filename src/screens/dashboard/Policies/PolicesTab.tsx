import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {getSubscribedPlans} from 'apiServices/modules/userApi';
import {ICONS, IMAGES} from 'assets';
import {GeneralHeader} from 'components/Header';
import moment from 'moment';
import {Column, H4, H5, H6, H7, H8, Image, Row, Svg} from 'primitives';
import React, {useEffect, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedDispatch, useTypedSelector} from 'store';
import {
  getAllUserPlansAction,
  getSubscriptionPlansAction,
} from 'store/slices/user/action';
import Color from 'themes/colors';
import {vh, vw} from 'themes/metrics';

const PolicesTab = () => {
  const navigation: any = useNavigation();
  const dispatch = useTypedDispatch();
  const {userId, myPlans, subscribePlans} = useTypedSelector(
    state => state.userReducer,
  );

  const onPressPlans = (item: any) => {
    if (item?.status !== 'ACTIVE') {
      navigation.navigate(SCREEN_NAMES.CommonStack, {
        screen: SCREEN_NAMES.PlansInfo,
        params: {
          status:
            item?.status === 'UNDER_REVIEW'
              ? 0
              : item?.status === 'REVIEW_COMPLETED'
              ? 1
              : 2,
        },
      });
    } else {
      navigation.navigate(SCREEN_NAMES.CommonStack, {
        screen: SCREEN_NAMES.SubscribePlans,
        params: {
          plan,
        },
      });
    }
  };

  const navigateToPlanInformation = (plan: any) => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.PlanInformation,
      params: {
        plan,
      },
    });
  };

  const navigateToPlansInfo = (plan: string) => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.PlansInfo,
      params: {
        plan,
      },
    });
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(getAllUserPlansAction({params: {userId: userId}}));
    }, []),
  );

  // useEffect(() => {
  //   dispatch(
  //     getAllUserPlansAction({
  //       params: {
  //         userId: userId,
  //       },
  //     }),
  //   );
  //   // dispatch(getSubscriptionPlansAction({params: {userId: userId}}))
  //   //   .unwrap()
  //   //   .then((res: any) => {
  //   //     console.log(res);
  //   //   })
  //   //   .catch((err: any) => {});
  // }, []);

  const renderPlans = (item: any) => {
    let isSubscribed = false;

    if (!!item?.subscriptionTableId) {
      isSubscribed = true;
    }

    let Colors =
      item?.name === 'Gold'
        ? ['#FDD540', '#FDA81D', '#FB8D09']
        : item?.name === 'Silver'
        ? ['#C0C0C0', '#A9A9A9', '#808080']
        : // [
          //     'rgba(223, 224, 223, 1)',
          //     'rgba(212, 212, 212, 1)',
          //     'rgba(203, 203, 203, 1)',
          //   ]
          [
            'rgba(244, 147, 58, 1)',
            'rgba(233, 129, 35, 1)',
            'rgba(219, 108, 7, 1)',
          ];
    let icon =
      item?.name === 'Gold'
        ? IMAGES.goldCard
        : item?.name === 'Silver'
        ? IMAGES.silverCard
        : IMAGES.bronzeCard;

    return (
      <Row {...styles.card} key={item?.planInfoId}>
        <Image source={icon} style={styles.image} />
        <LinearGradient
          style={styles.gredientView}
          start={{x: 0, y: 0}}
          colors={Colors}>
          <Column>
            <H5 bold color="#fff">
              {`${item?.name} Plan`}
            </H5>
            <H6 bold color="#fff">
              {`₹ ${item?.monthlyPremiumAmount}/month`}
            </H6>
          </Column>
          <Pressable
            onPress={() =>
              isSubscribed
                ? onPressPlans(item)
                : navigateToPlanInformation(item)
            }
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
            <Svg
              Component={ICONS.rightWhiteCircleArrow}
              style={styles.arrowIcon}
            />
          </Pressable>
        </LinearGradient>
      </Row>
    );
  };
  let sub = myPlans?.find((item: any) => !!item?.subscriptionTableId);
  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="Assistance Program" hideBackButton />
      <Column marginTop={vh(50)} gap={vh(20)}>
        {!!sub?.subscriptionTableId && (
          <H4>
            {sub?.status === 'Active plan' ? 'Active plan' : 'Under Review'}
            <H8 color="#189E61">{`  (Valid till ${moment(sub?.validTill).format(
              'DD MMM YY',
            )})`}</H8>
          </H4>
        )}
        {!!sub?.subscriptionTableId &&
          renderPlans(
            myPlans?.find((item: any) => !!item?.subscriptionTableId),
          )}

        <H4>Plan available</H4>
        {myPlans
          ?.filter((item: any) => !item?.subscriptionTableId)
          ?.map(renderPlans)}
      </Column>
    </SafeAreaView>
  );
};

export default PolicesTab;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
    paddingHorizontal: vw(23),
  },
  card: {
    height: vh(90),
    width: '100%',
    overflow: 'hidden',
    borderRadius: vw(10),
    borderWidth: 1,
    alignItems: 'center',
    borderColor: Color.borderGrey,
  },
  gredientView: {
    flex: 1,
    flexDirection: 'row',
    height: vh(90),
    paddingVertical: vh(10),
    paddingHorizontal: vw(20),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  image: {
    height: vh(90),
    width: vh(90),
    margin: vw(10),
    resizeMode: 'cover',
  },
  arrowIcon: {
    height: vw(24),
    width: vw(24),
  },
});