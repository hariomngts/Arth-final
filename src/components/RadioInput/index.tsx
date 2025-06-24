import {Svg} from 'primitives';
import React, {useCallback} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

// import { Icons } from 'assets';
import {RadioInputTypes} from './@types';
import styles from './styles';

const RadioInput = (props: RadioInputTypes) => {
  const {
    data,
    onPressInput,
    buttonActive,
    headerTextStyle,
    buttonContainerStyle,
    descriptionTextStyle,
    descriptionContainerStyle,
    activeIcon = null,
    inactiveIcon = null,
    ...rest
  } = props;

  const {title, description} = data;
  const onPress = useCallback(() => {
    onPressInput(data);
  }, [data, onPressInput]);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.container,
        buttonActive ? styles.activeContainer : styles.inActiveConatiner,
        buttonContainerStyle,
      ]}
      {...rest}>
      <View style={styles.childContainer}>
        <View style={[styles.descriptionContainer, descriptionContainerStyle]}>
          <Text style={[styles.headertext, headerTextStyle]}>{title}</Text>
          {description && (
            <Text style={[styles.subDescription, descriptionTextStyle]}>
              {description}
            </Text>
          )}
        </View>
        <Svg
          style={styles.radioButtonStyle}
          Component={buttonActive ? activeIcon : inactiveIcon}
        />
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(RadioInput);
