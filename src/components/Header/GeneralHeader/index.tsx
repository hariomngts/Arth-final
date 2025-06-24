import {useNavigation} from '@react-navigation/native';
import {DummyNavButton, NavButton} from 'components/Button';
import {Column, H5, H7, Row, Svg, Touchable} from 'primitives';
import React, {forwardRef} from 'react';
import {vw} from 'themes/metrics';

import {GeneralHeaderType} from '../@types';
import styles from './styles';

const GeneralHeader = forwardRef((props: GeneralHeaderType) => {
  const navigation = useNavigation<any>();
  const {
    label,
    labelStyle,
    rightIcon,
    iconStyle,
    onbackPress = () => navigation.goBack(),
    containerStyle,
    showShadow,
    rightLabel,
    hideBackButton,
    onPressRightIcon,
    rightIconStyle = styles.icon,
  } = props;

  return (
    <Row
      {...styles.container}
      {...containerStyle}
      {...(showShadow ? styles.shadowStyle : {})}>
      {hideBackButton ? (
        <DummyNavButton />
      ) : (
        <NavButton
          onPress={onbackPress}
          iconStyle={(styles.backIcon, iconStyle)}
        />
      )}
      <H5 medium {...labelStyle}>
        {label}
      </H5>
      <Touchable onPress={onPressRightIcon}>
        <Svg style={rightIconStyle} Component={rightIcon} />
      </Touchable>
      {rightLabel && (
        <Column position="absolute" right={vw(20)}>
          <H7 numberOfLines={2} maxWidth={vw(100)} textAlign="center">
            {rightLabel}
          </H7>
        </Column>
      )}
    </Row>
  );
});

export default GeneralHeader;
