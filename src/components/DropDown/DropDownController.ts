import React, {useRef, useState} from 'react';
import {Animated} from 'react-native';
import {SCREEN_HEIGHT, normalize} from 'themes/metrics';

import {ItemType} from './@types';

export const useDropDownController = (
  options: Array<ItemType>,
  handleSelected: (option: ItemType) => void,
  initialValue: ItemType | null | undefined,
) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<any>(
    initialValue ? initialValue : {},
  );

  React.useEffect(() => {
    setSelectedOption(initialValue ? initialValue : {});
  }, [initialValue]);

  const dropdownHeight = useRef(new Animated.Value(0)).current;
  const arrowRotation = useRef(new Animated.Value(0)).current;
  const arrowRotationValue = arrowRotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  /**
   * @description Animation to rotate the dropdown arrow.
   */
  const toggleDropdown = () => {
    const toValue = isOpen
      ? 0
      : options?.length * normalize(SCREEN_HEIGHT > 650 ? 33 : 40) <
        normalize(173)
      ? options?.length * normalize(SCREEN_HEIGHT > 650 ? 33 : 40)
      : normalize(173);
    const rotationValue = isOpen ? 0 : 180;
    Animated.parallel([
      Animated.timing(dropdownHeight, {
        toValue,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(arrowRotation, {
        toValue: rotationValue,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start(() => {});
    setIsOpen(prev => !prev);
  };

  const handleOptionSelect = (option: ItemType) => {
    setSelectedOption(option);
    handleSelected(option);
    toggleDropdown();
  };

  return {
    handleOptionSelect,
    arrowRotationValue,
    selectedOption,
    setSelectedOption,
    dropdownHeight,
    arrowRotation,
    isOpen,
    setIsOpen,
    toggleDropdown,
  };
};
