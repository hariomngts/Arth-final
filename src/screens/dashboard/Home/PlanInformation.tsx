import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {ICONS, IMAGES} from 'assets';
import {GeneralHeader} from 'components/Header';
import {Column, Row, Spacer, Svg} from 'primitives';
import React, {useEffect, useState} from 'react';
import {
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedSelector} from 'store';
import Color from 'themes/colors';
import {vh, vw} from 'themes/metrics';

type PlanInformationRouteParams = {
  PlanInformation: {
    plan: any;
  };
};

const CheckListDataGold = [
  'Priority Relief Request for all Relief Request',
  'Technical assistance for all Relief Request',
  'Instant assistance for filing Relief Request',
  '3 months Free trial for other amazing services offered by our platform',
];

const CheckListDataSilver = [
  'Priority Relief Request for all Relief Request',
  'Technical assistance for all Relief Request',
  'Instant assistance for filing Relief Request',
  '1 months Free trial for other amazing services offered by our platform',
];

const CheckListDataBronze = [
  'Priority Relief Request for all Relief Request',
  'Technical assistance for all Relief Request',
  'Assistance for filing Relief Request',
];

const PlanInformation = () => {
  const route =
    useRoute<RouteProp<PlanInformationRouteParams, 'PlanInformation'>>();
  const {plan} = route.params;
  const navigation: any = useNavigation();
  const [planType, setPlanType] = useState<'Gold' | 'Silver' | 'Bronze'>(
    'Bronze',
  );
  const {myPlans} = useTypedSelector(state => state.userReducer);

  useEffect(() => {
    const type = plan?.name?.toLowerCase();
    if (type === 'gold') setPlanType('Gold');
    else if (type === 'silver') setPlanType('Silver');
    else setPlanType('Bronze');
  }, [plan]);

  const tierAssets = {
    Gold: {
      bg: IMAGES.goldBg,
      icon: IMAGES.goldStar,
      color: '#FDB125',
      plan: myPlans?.[2],
      checklist: CheckListDataGold,
    },
    Silver: {
      bg: IMAGES.silverBg,
      icon: IMAGES.silverStar,
      color: '#4B5563',
      plan: myPlans?.[1],
      checklist: CheckListDataSilver,
    },
    Bronze: {
      bg: IMAGES.bronzeBg,
      icon: IMAGES.bronzeStar,
      color: '#E98225',
      plan: myPlans?.[0],
      checklist: CheckListDataBronze,
    },
  };

  const {bg, icon, color, checklist} = tierAssets[planType];
  const textColor = planType === 'Silver' ? '#4B5563' : Color.white;

  const navigateToPlansInfo = () => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.DocumentUpload,
      params: {plan},
    });
  };

  if (!plan) return null;
  return (
    <View style={styles.main}>
      <GeneralHeader label="Plan Information" />
      <Image style={styles.image} source={icon} />
      <ImageBackground source={bg} style={styles.bgImage}>
        <View style={styles.headerChip}>
          <Text style={{...styles.headerTitle, color}}>{planType}</Text>
        </View>

        <Spacer largest />
        <Text style={[styles.priceText, {color: textColor}]}>
          ₹ {plan?.monthlyPremiumAmount}/month
        </Text>

        <Spacer largest />
        <View
          style={[
            styles.validityView,
            {
              backgroundColor:
                planType === 'Silver'
                  ? 'rgba(159, 159, 159, 0.4)'
                  : 'rgba(255, 255, 255, 0.18)',
            },
          ]}>
          <Text style={styles.validityText}>{plan?.validityPeriod} months</Text>
        </View>

        <Spacer largest />
        <Column paddingHorizontal={vw(20)} gap={vw(15)}>
          <Text style={[styles.b15, {color: textColor}]}>
            Benefits of {planType} Tier Insurance
          </Text>
          {checklist.map((item, index) => (
            <Row key={index} gap={vw(12)}>
              <Svg
                Component={
                  planType === 'Silver'
                    ? ICONS.check_circle
                    : ICONS.checkCircleWhite
                }
                style={styles.iconsStyle}
              />
              <Text style={[styles.validityText, {color: textColor}]}>
                {item}
              </Text>
            </Row>
          ))}
        </Column>

        <Spacer largest />
        <Column
          width={vw(320)}
          alignSelf="center"
          position="absolute"
          bottom={vh(60)}>
          <TouchableOpacity
            style={styles.btnStyle}
            onPress={navigateToPlansInfo}>
            <Text style={[styles.validityText, {color}]}>Subscribe</Text>
          </TouchableOpacity>
        </Column>
      </ImageBackground>
    </View>
  );
};

export default PlanInformation;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
    paddingTop: vw(40),
  },
  image: {
    width: vw(200),
    height: vh(160),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  header: {
    width: '100%',
    height: vh(54),
    justifyContent: 'center',
    paddingHorizontal: vw(20),
  },
  headerChip: {
    height: vh(46),
    width: vw(176),
    borderRadius: 5,
    marginTop: vh(25),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.white,
    // position: 'absolute',
    alignSelf: 'center',
    // top: vh(304),
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  validityView: {
    width: vw(155),
    height: vh(52),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: vw(17),
    alignSelf: 'center',
  },
  headerTitle: {
    fontSize: vh(19),
    fontWeight: '700',
  },
  priceText: {
    fontSize: vw(32),
    fontWeight: '700',
    alignSelf: 'center',
  },
  b15: {
    fontSize: vw(15),
    fontWeight: '700',
    color: Color.black,
  },
  validityText: {
    fontSize: vw(16),
    fontWeight: '700',
    color: Color.white,
  },
  iconsStyle: {
    height: vw(18),
    width: vw(18),
    resizeMode: 'contain',
  },
  textInputStyle: {
    borderWidth: 1,
    borderColor: '#5166E9',
    borderRadius: 2,
    height: vw(30),
    width: vw(100),
    paddingHorizontal: 10,
    fontSize: vw(12),
    justifyContent: 'center',
    paddingBottom: Platform.OS === 'android' ? 6 : 0,
  },
  btnStyle: {
    backgroundColor: Color.white,
    borderRadius: 10,
    height: vw(47),
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomBtnView: {
    width: vw(112),
    height: vw(32),
    backgroundColor: Color.primaryBlue,
    borderRadius: vw(5),
    borderWidth: 1,
    padding: vw(7),
    justifyContent: 'center',
    alignItems: 'center',
  },
  bgImage: {
    width: '100%',
    height: vh(641),
    resizeMode: 'cover',
    position: 'absolute',
    bottom: 0,
  },
});
