import {t} from 'i18next';
import React, {forwardRef} from 'react';
import {FlatList, ViewStyle} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

import OutlineButton from '../OutlineButton';
// import { fontFamily } from 'assets';

interface ButtonData {
  name: string;
  _id: string;
}

interface SwitchButtonsProps {
  buttonsData: ButtonData[];
  onPressButton: (item: ButtonData) => void;
  selected: ButtonData;
  containerStyle?: ViewStyle;
  onScrollToIndexFailed?: any;
}

const SwitchButtons: React.FC<SwitchButtonsProps> = forwardRef(
  (
    {
      buttonsData,
      onPressButton,
      selected,
      containerStyle,
      onScrollToIndexFailed,
    },
    ref,
  ) => {
    const data: ButtonData[] = [{name: t('all'), _id: '1'}, ...buttonsData];

    return (
      <FlatList
        ref={ref}
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={containerStyle}
        onScrollToIndexFailed={onScrollToIndexFailed}
        renderItem={({item}) => (
          <OutlineButton
            disabled={selected._id === item._id}
            // fontFamily={
            //   selected._id === item._id
            //     ? fontFamily.CircularStdBold
            //     : fontFamily.CircularStdBook
            // }
            onPress={() => onPressButton(item)}
            textColor={
              selected._id === item._id ? Color.white : Color.steelBlue
            }
            title={item.name}
            backgroundColor={
              selected._id === item._id ? Color.pink1 : Color.transparent
            }
            paddingVertical={normalize(6)}
            paddingHorizontal={normalize(16)}
            marginHorizontal={normalize(6)}
            height={normalize(36)}
            borderRadius={normalize(8)}
            customDisabledColor={Color.pink1}
          />
        )}
      />
    );
  },
);

export default SwitchButtons;
