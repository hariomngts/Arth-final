import {ICONS} from 'assets';
import {BaseButton} from 'components/Button';
import {GeneralHeader} from 'components/Header';
import {Column, Row, ScrollView, Svg, Touchable} from 'primitives';
import React, {useState} from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SCREEN_NAMES} from 'router/ScreenNames';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const SelectResumeTheme = () => {
  const [show, setShow] = useState(false);
  const toggleModal = (index: number) => {
    setCurrentTheme(index);
    setShow(prev => !prev);
  };
  const [currentTheme, setCurrentTheme] = useState(0);
  const Data = [ICONS.temp1, ICONS.temp2, ICONS.temp3, ICONS.temp4];
  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="Select Theme" />
      <ScrollView>
        <Row
          gap={vw(10)}
          flexWrap="wrap"
          marginLeft={vw(10)}
          marginTop={vw(40)}>
          {Data.map((item, index) => (
            <TouchableOpacity
              onPress={() => toggleModal(index)}
              activeOpacity={0.7}
              style={{
                width: vw(189),
                height: vw(176),
                backgroundColor: Color.bluishGrey,
              }}>
              <Svg Component={item} style={{width: vw(189), height: vw(176)}} />
            </TouchableOpacity>
          ))}
        </Row>
      </ScrollView>

      <Modal visible={show} transparent={false}>
        <Pressable
          onPress={() => toggleModal(0)}
          style={{
            flex: 1,
            flexDirection: 'column',
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: vw(100),
          }}>
          <View
            style={{
              width: vw(350),
              height: vw(500),
              backgroundColor: Color.white,
              borderRadius: vw(10),
            }}>
            <Svg
              Component={Data[currentTheme]}
              style={{width: '100%', height: '100%'}}
            />
          </View>
          <Column
            // marginTop={vw(200)}
            marginBottom={vw(20)}
            marginHorizontal={vw(10)}
            width={vw(350)}>
            <BaseButton
              title="Finalize"
              onPress={() => {
                // navigation.navigate(SCREEN_NAMES.CommonStack, {
                //   screen: SCREEN_NAMES.SelectResumeTheme,
                // });
              }}
            />
          </Column>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

export default SelectResumeTheme;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
    paddingHorizontal: vw(10),
  },
  loginDes: {
    color: '#141414',
    lineHeight: vw(24),
    paddingRight: vw(12),
    fontFamily: 'CircularStd-Book',
  },
  baseButton: {
    fontFamily: 'CircularStd-Bold',
    fontSize: vw(16),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },
});
