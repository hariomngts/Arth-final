import {ICONS, IMAGES} from 'assets';
import {Spacer, Svg, Touchable} from 'primitives';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Modal from 'react-native-modal';

const OtpErrorModal = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) => {
  return (
    <Modal isVisible={visible}>
      <View
        style={{
          height: 335,
          width: 280,
          backgroundColor: 'white',
          alignSelf: 'center',
          paddingVertical: 40,
          borderRadius: 7,
          borderWidth: 1,
          borderColor: '#FF2929',
        }}>
        <Touchable
          onPress={onClose}
          {...{
            height: 13,
            width: 13,
            position: 'absolute',
            top: 20,
            right: 20,
          }}>
          <Svg Component={ICONS.cross} style={{height: 13, width: 13}} />
        </Touchable>
        <Svg
          Component={IMAGES.errorOtp}
          style={{height: 220, width: 220, alignSelf: 'center'}}
        />
        <Spacer small />
        <Text
          style={{
            fontSize: 26,
            alignSelf: 'center',
            fontVariant: ['tabular-nums'],
          }}>
          Invalid OTP
        </Text>
        <Text
          style={{
            fontSize: 12,
            color: '#515151',
            alignSelf: 'center',
          }}>
          Please re-enter the otp and try again
        </Text>
      </View>
    </Modal>
  );
};

export default OtpErrorModal;

const styles = StyleSheet.create({});
