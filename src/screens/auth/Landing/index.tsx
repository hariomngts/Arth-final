import {useNavigation} from '@react-navigation/native';
import {IMAGES} from 'assets';
import {BaseButton} from 'components/Button';
import {Column, Image, Spacer, Svg, Touchable} from 'primitives';
import React, {useRef} from 'react';
import {Alert, ImageSourcePropType, Text, View} from 'react-native';
import Swiper from 'react-native-swiper';
import {useTypedDispatch} from 'store';
import {setAuthState} from 'store/slices/auth/authSlice';
import {normalize} from 'themes/metrics';

import {styles} from './styles';

export default function Landing() {
  const swiperRef = useRef<any>(null);
  const navigator = useNavigation<any>();
  const dispatch = useTypedDispatch();

  const setIsFirstInstall = () => {
    dispatch(setAuthState({isFirstInstall: false, showTutorial: false}));
  };
  const Sliders = ({
    count,
    image,
    headerText,
    subHeaderText,
  }: {
    count: number;
    image: ImageSourcePropType;
    headerText: string;
    subHeaderText: string;
  }) => {
    const handleButtonPress = () => {
      if (swiperRef.current) {
        swiperRef.current.scrollBy(1);
      }
    };

    return (
      <Column {...styles.mainView}>
        <Image
          style={styles.tutorialImageStyle}
          source={image}
          resizeMethod="resize"
          resizeMode="stretch"
        />
        <Text style={styles.headerText}>{headerText}</Text>
        <Text style={styles.subHeaderText}>{subHeaderText}</Text>
        <Column {...styles.buttonView}>
          {count != 3 && (
            <Column paddingHorizontal={normalize(24)} width={'100%'}>
              <BaseButton
                onPress={handleButtonPress}
                title={count === 1 ? 'Get Started' : 'Start the signup process'}
                {...styles.baseButton}
              />
              <Spacer />
            </Column>
          )}
          {count === 3 && (
            <Column paddingHorizontal={normalize(24)} width={'100%'}>
              <BaseButton
                title="Next"
                onPress={() => {
                  // navigator.navigate('Login');
                  navigator.navigate('AddEmail');
                  setIsFirstInstall();
                }}
                {...styles.baseButton}
              />
              <Spacer />
            </Column>
          )}
        </Column>
      </Column>
    );
  };

  return (
    <Column {...{flex: 1, backgroundColor: 'white'}}>
      <Swiper
        ref={swiperRef}
        autoplay={true}
        loop={false}
        dot={<View style={styles.dotStyle} />}
        activeDot={<View style={styles.activeDotStyles} />}
        paginationStyle={styles.paginationStyle}
        scrollEnabled={true}>
        <Sliders
          count={1}
          image={IMAGES.landingOne}
          headerText="Start your Workforce Aid Trust"
          subHeaderText="Use Arth to start your travel Workforce Aid Trust and travel without worries"
        />
        <Sliders
          count={2}
          image={IMAGES.landingTwo}
          headerText="Select the plan"
          subHeaderText="Select the plan that suits your needs perfectly."
        />
        <Sliders
          count={3}
          image={IMAGES.landingThree}
          headerText="Setup your account"
          subHeaderText="Onboard on the application using our easy signup process"
        />
      </Swiper>
      <Touchable
        {...styles.contactUsStyle}
        onPress={() => {
          navigator.navigate('Login');
          setIsFirstInstall();
        }}>
        <Text style={[styles.contactButtonText]}>
          {'Already have an account? '}
          <Text style={{textDecorationLine: 'underline'}}>Login</Text>
        </Text>
      </Touchable>
    </Column>
  );
}
