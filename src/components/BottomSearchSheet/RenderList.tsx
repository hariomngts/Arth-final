import {ICONS} from 'assets';
import CheckBox from 'components/Checkbox';
import IconButton from 'components/IconButton';
import {Column, H1, H6} from 'primitives';
import React from 'react';
import {Pressable} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

import {styles} from './styles';

const RenderList = ({
  item,
  index,
  dataArray,
  selected,
  handleSelectedItems,
  chipViewEnabled,
}: {
  item: any;
  index: number;
  dataArray: Array<any>;
  selected: Array<any>;
  handleSelectedItems: (data: any) => void;
  chipViewEnabled?: boolean;
}) => {
  // const {Gutters, Images, Colors} = useTheme();

  const isSelected = selected === item;

  const handleOnSelect = () => {
    !isSelected ? handleSelectedItems(item) : handleSelectedItems(null);
  };
  return (
    <Pressable
      hitSlop={5}
      onPress={handleOnSelect}
      style={[
        styles.pressableStyle,
        isSelected && {borderColor: Color.primaryBlue},
      ]}>
      {/* <CheckBox isSelected={isSelected} /> */}
      <H1 fontSize={normalize(12)} {...styles.textStyle}>
        {item}
      </H1>
    </Pressable>
  );
};

export default RenderList;
