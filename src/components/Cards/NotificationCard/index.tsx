import React from 'react';
import styles from './styles';
import { NotificationCardProps } from '../@types';
import { H7, H8, H9, Spacer, Touchable } from 'primitives';

const NotificationCard = (props: NotificationCardProps) => {
  const {
    title,
    description,
    subDescription,
    containerStyle,
    onPress,
    isActive = true,
    activeTextStyle = styles.activeText,
    inActiveTextStyle = styles.inActiveText,
    activeDescTextStyle = styles.activeDescText,
    inActiveDescTextStyle = styles.inActiveDescText,
  } = props;
  return (
    <Touchable
      {...(isActive ? styles.activeConatiner : styles.inactiveContainer)}
      {...styles.containerStyle}
      {...containerStyle}
      onPress={onPress}>
      <H7 {...(isActive ? activeTextStyle : inActiveTextStyle)}>{title}</H7>
      <Spacer smallest />
      {description && (
        <H8 {...(isActive ? activeDescTextStyle : inActiveDescTextStyle)}>
          {description}
        </H8>
      )}
      <Spacer small />
      {subDescription && (
        <H9 color='#939DA7' medium>
          {subDescription}
        </H9>
      )}
    </Touchable>
  );
};

export default NotificationCard;
