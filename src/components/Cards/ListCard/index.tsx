import ProgressiveImage from 'components/ProgressiveImage';
import {Column, H7, H9, Row, Svg, Touchable} from 'primitives';
import React from 'react';
import {TouchableOpacity} from 'react-native';
// import { Icons } from 'assets';
import Color from 'themes/colors';

import {ListCardProps} from './@types';
import styles from './styles';

const ListCard = (props: ListCardProps) => {
  const {
    title,
    calories,
    isCalorie,
    titleStyle,
    onPressCard,
    imageSource,
    titleViewStyle,
    activeOpacity = 0.9,
    imageStyle = styles.image,
    onRightIconPress = onPressCard,
    rightIconStyle = styles.rightIcon,
    rightIcon = null,
    containerStyle = styles.containerStyle,
    imageContainerStyle = styles.cardImage,
    contentContainerStyle = styles.contentContainer,
    calorieContainerStyle = styles.calorieContainer,
  } = props;

  return (
    <TouchableOpacity
      onPress={onPressCard}
      activeOpacity={activeOpacity}
      style={containerStyle}>
      <Row>
        <Column {...imageContainerStyle}>
          <ProgressiveImage sourceImage={imageSource} style={imageStyle} />
        </Column>
        <Column {...contentContainerStyle}>
          <Column {...titleViewStyle}>
            <H7 medium numberOfLines={1} {...titleStyle}>
              {title}
            </H7>
          </Column>
          {isCalorie && (
            <Row {...calorieContainerStyle}>
              {/* <Svg Component={Icons.burn} style={styles.burnImage} /> */}
              <H9 color={Color.green1} medium>
                {calories}
              </H9>
            </Row>
          )}
        </Column>
        <Touchable onPress={onRightIconPress}>
          <Svg Component={rightIcon} style={{...rightIconStyle}} />
        </Touchable>
      </Row>
    </TouchableOpacity>
  );
};

export default ListCard;
