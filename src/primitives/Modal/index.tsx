import React, { forwardRef, memo, useImperativeHandle, useState } from 'react';
import RNModal, { ModalProps as RNModalProps } from 'react-native-modal';
import { ModalProps } from 'react-native/types';
import { BaseModalProps } from './@types';

const Modal = forwardRef(
  (
    {
      onShow,
      onHide,
      style = {},
      children,
      ...rest
    }: BaseModalProps & ModalProps & Partial<RNModalProps>,
    ref,
  ) => {
    const [isVisible, setIsVisible] = useState(false);

    const show = () => {
      setIsVisible(true);

      if (onShow) {
        onShow();
      }
    };

    const hide = () => {
      setIsVisible(false);

      if (onHide) {
        onHide();
      }
    };

    useImperativeHandle(ref, () => ({
      show,
      hide,
    }));

    const baseStyle = [{ margin: 0 }, style];

    return (
      <RNModal
        style={baseStyle}
        backdropTransitionOutTiming={0} // fixes onClose flicker https://github.com/react-native-community/react-native-modal#the-modal-enterexit-animation-flickers
        isVisible={isVisible}
        useNativeDriver
        {...rest}>
        {children}
      </RNModal>
    );
  },
);

Modal.defaultProps = {
  onShow: () => {},
  onHide: () => {},
  style: {},
};

const MemoizedModal = memo(Modal);

export default MemoizedModal;
