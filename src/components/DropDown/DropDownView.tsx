import {nanoid} from '@reduxjs/toolkit';
import {ICONS, IMAGES} from 'assets';
import {Column, H6, H9} from 'primitives';
import React from 'react';
import {
  Animated,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import {Svg} from 'react-native-svg';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

import {ItemType, Props} from './@types';
import {useDropDownController} from './DropDownController';
import {styles} from './style';

const Dropdown = (props: Props) => {
  const {
    value = '',
    disabled = false,
    options,
    onPress = () => {},
    selectBoxView,
    showArrow,
    placeHolder,
    initialValue,
    handleSelected,
    hasError = false,
    customMainStyle,
    optionContainerStyle,
  } = props;
  const {
    isOpen,
    selectedOption,
    dropdownHeight,
    toggleDropdown,
    handleOptionSelect,
    arrowRotationValue,
  } = useDropDownController(options, handleSelected, initialValue);

  const RenderOption = ({item}: {item: ItemType}) => (
    <TouchableOpacity
      key={item?.id}
      onPress={() => handleOptionSelect(item)}
      style={styles.itemStyle}>
      <H9 numberOfLines={1} fontSize={12} {...styles.textStyle}>
        {item?.name || item?.title}
      </H9>
      {/* {selectedOption?.id === item?.id && (
        <IconButton disabled={true} imageSource={Images.icons.checkbox} />
      )} */}
    </TouchableOpacity>
  );

  return (
    <Column style={{...styles.mainView, ...customMainStyle}}>
      {
        <H6
          {...{
            height: normalize(18),
            color: '#6D8A9C',
            fontSize: 12,
            alignSelf: 'flex-start',
          }}>
          {(
            selectedOption?.name?.toString() ||
            selectedOption?.title?.toString()
          )?.length > 0 && placeHolder}
        </H6>
      }
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          selectBoxView,
          styles.buttonStyle,
          hasError &&
            !isOpen && {
              borderColor: Color.warningRed,
              borderWidth: 1,
            },
        ]}>
        <H9
          numberOfLines={1}
          color={!value ? Color.textGrey1 : Color.black}
          {...{marginRight: normalize(30)}}>
          {value || placeHolder}
        </H9>
        {showArrow && (
          <Animated.View
            style={[
              styles.arrowView,
              // {
              //   transform: [{rotate: arrowRotationValue}],
              // },
            ]}>
            <ICONS.dropDown />
          </Animated.View>
        )}
      </TouchableOpacity>

      <Animated.View style={{...styles.animatedView, height: dropdownHeight}}>
        {isOpen ? (
          <>
            <ScrollView
              contentContainerStyle={{
                ...optionContainerStyle,
              }}
              style={{
                paddingHorizontal: normalize(12),
                marginHorizontal: normalize(1),
                borderColor: Color.primaryBlue,
                borderRadius: 8,
                borderWidth: 1,
              }}
              bounces={false}
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled>
              {options?.map((item, index) => (
                <RenderOption
                  item={item}
                  key={index?.toString() + nanoid()?.toString()}
                />
              ))}
            </ScrollView>
          </>
        ) : null}
      </Animated.View>
    </Column>
  );
};

export default React.memo(Dropdown);
