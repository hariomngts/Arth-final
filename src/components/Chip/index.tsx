import React from 'react';
import Color from 'themes/colors';
import { ChipProps } from './@types';
import { H8, Touchable } from 'primitives';
import { normalize } from 'themes/metrics';

const Chip = (props: ChipProps) => {
  const {
    item,
    style,
    onSelect = () => {},
    active,
    textprops,
    bgColor = Color.blurGrey,
    pgColor = Color.textBlue,
    activeBgColor = Color.hotPink,
    activePgColor = Color.white,
  } = props;
  const getSelectedItem = () => {
    onSelect(item);
  };
  return (
    <Touchable
      disabled={active}
      backgroundColor={active ? activeBgColor : bgColor}
      borderRadius={normalize(8)}
      onPress={getSelectedItem}
      {...style}>
      <H8
        bold={active}
        lineHeight={normalize(22)}
        paddingVertical={normalize(8)}
        paddingHorizontal={normalize(16)}
        {...textprops}
        // fontWeight={active && '700'}
        color={active ? activePgColor : pgColor}>
        {item.name}
      </H8>
    </Touchable>
  );
};

export default Chip;
