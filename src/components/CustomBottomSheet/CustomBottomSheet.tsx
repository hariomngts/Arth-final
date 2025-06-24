import ModalWrapper from 'components/ModalWrapper';
import {CustomModalWrapperProps} from 'components/ModalWrapper/@types';
import React, {forwardRef} from 'react';
import {StyleSheet, View} from 'react-native';
import Color from 'themes/colors';
import {SCREEN_WIDTH, normalize} from 'themes/metrics';

interface PropsType {
  height?: Number;
  children?: React.ReactElement;
  keyboardAvoidingViewEnabled?: boolean;
  closeOnPressMask?: boolean;
  Styles?: Object;
}

const CustomBottomSheet = forwardRef(
  (props: PropsType, ref: React.Ref<CustomModalWrapperProps | null>) => {
    return (
      <ModalWrapper
        hasBackdrop
        ref={ref}
        onModalHide={() => ref?.current?.hide()}
        modalCustomStyle={styles.wrapperStyle}>
        <View style={{...styles.bottomModalView, height: props.height}}>
          {props.children}
        </View>
      </ModalWrapper>
    );
  },
);

export default React.memo(CustomBottomSheet);

const styles = StyleSheet.create({
  wrapperStyle: {
    margin: 0,
    flex: 1,
    // zIndex: 1,
    // justifyContent: 'flex-end',
  },
  bottomModalView: {
    marginTop: 'auto',
    width: SCREEN_WIDTH,
    padding: normalize(30),
    height: '54.1%',
    backgroundColor: Color.white,
    borderTopLeftRadius: normalize(40),
    borderTopRightRadius: normalize(40),
  },
});
