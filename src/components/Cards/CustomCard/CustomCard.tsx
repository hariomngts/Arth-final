import {ICONS} from 'assets';
import {Column, Svg} from 'primitives';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';
interface Props {
  title: string;
  subTitle: string;
  onPress?: () => void;
  leftIcon?: any;
  isDisable?: boolean;
  container?: ViewStyle;
}
const CustomCard = ({
  title,
  subTitle,
  onPress = () => {},
  leftIcon,
  isDisable,
  container,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.cardStyle, container]}
      disabled={isDisable}>
      {!!leftIcon && (
        <Svg
          Component={isDisable ? ICONS.flagIconGrey : leftIcon}
          style={styles.cardIcon}
        />
      )}

      <Column gap={vw(5)}>
        <Text style={[styles.titleText, {opacity: isDisable ? 0.3 : 1}]}>
          {title}
        </Text>
        <Text style={[styles.subTitleText, {opacity: isDisable ? 0.3 : 1}]}>
          {subTitle}
        </Text>
      </Column>
      <Svg
        Component={
          isDisable ? ICONS.rightCircularGreyArrow : ICONS.rightCircularArrow
        }
        style={styles.arrowStyle}
      />
    </TouchableOpacity>
  );
};

export default CustomCard;

const styles = StyleSheet.create({
  titleText: {
    fontSize: vw(16),
    fontWeight: '700',
    color: Color.black,
  },
  subTitleText: {
    fontSize: vw(14),
    fontWeight: '400',
    color: '#5F5F5F',
  },
  arrowStyle: {
    height: vw(24),
    width: vw(24),
    position: 'absolute',
    right: vw(18),
  },
  cardStyle: {
    flexDirection: 'row',
    gap: vw(14),
    alignItems: 'center',
    marginVertical: vw(20),
    backgroundColor: Color.grey2,
    padding: vw(12),
    width: '100%',
    borderRadius: vw(10),
  },
  cardIcon: {
    height: vw(45),
    width: vw(45),
  },
});
