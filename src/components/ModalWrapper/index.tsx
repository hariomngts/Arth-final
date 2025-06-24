import React, {forwardRef, useImperativeHandle, useState} from 'react';
import Modal from 'react-native-modal';

import {CustomModalWrapperProps} from './@types';

const CustomModalWrapper = forwardRef<unknown, CustomModalWrapperProps>(
  (props, ref) => {
    const {
      modalCustomStyle,
      hasBackdrop = false,
      children,
      onModalHide,
      onBackdropPress,
      // ...rest
    } = props;
    const [isOpen, setIsOpen] = useState(false);
    const show = () => {
      setIsOpen(true);
    };

    const hide = () => {
      setIsOpen(false);
    };

    useImperativeHandle(ref, () => ({
      show,
      hide,
    }));

    return (
      <Modal
        avoidKeyboard
        hasBackdrop={hasBackdrop}
        onBackButtonPress={hide}
        isVisible={isOpen}
        animationIn={'fadeInUp'}
        animationOut={'fadeOutDown'}
        style={[modalCustomStyle]}
        backdropColor={'rgba(52, 52, 52, 0.6)'}
        onBackdropPress={hide}
        // {...rest}
        onModalHide={onModalHide}>
        {children}
      </Modal>
    );
  },
);

CustomModalWrapper.defaultProps = {
  title: '',
  buttonText: '',
  modalCustomStyle: {},
  onClose: () => {},
  customViewEnable: false,
  onPressButton: () => {},
  show: () => {},
  hide: () => {},
  onModalHide: () => {},
};

export default React.memo(CustomModalWrapper);
