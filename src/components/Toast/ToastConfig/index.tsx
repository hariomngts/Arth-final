import {Column, H7, H8, Image, Row, Touchable} from 'primitives';
import React from 'react';
import {Image as Img} from 'react-native';
// import { Icons } from 'assets';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

import {ActivityProps, ToastImageProps, TomatoProps} from './@types';
import styles from './styles';

const toastConfig = {
  tomatoToast: ({props}: TomatoProps) => (
    <Row {...styles.container}>
      {/* <Image source={Icons.Error} iconStyle={styles.errorImage} /> */}
      <Column marginHorizontal={normalize(15)}>
        {props.label ? (
          <H7 fontWeight="bold" color={Color.white}>
            {props.label}
          </H7>
        ) : null}

        {props.description ? (
          <H8 color={Color.white} marginTop={5}>
            {props.description}
          </H8>
        ) : null}
      </Column>
    </Row>
  ),
  greenToast: ({props}: TomatoProps) => (
    <Row {...styles.successContainer}>
      {/* <Image source={Icons.Error} iconStyle={styles.errorImage} /> */}
      <Column marginHorizontal={normalize(15)}>
        <H7 fontWeight="bold" color={Color.white}>
          {props.label}
        </H7>
        <H8 color={Color.white} marginTop={5}>
          {props.description}
        </H8>
      </Column>
    </Row>
  ),

  imageToast: ({props}: ToastImageProps) => (
    <Row {...styles.imageContainer} center>
      <Row alignItems="center" flex={1}>
        <Img source={props.icon} style={styles.imageToast} />
        <Column marginLeft={normalize(10)} flex={1}>
          {props.label && (
            <H7 bold color={Color.white}>
              {props.label}
              {props.subLabel ? (
                <H8 fontWeight="normal" color={Color.white1}>
                  {' '}
                  {props.subLabel}
                </H8>
              ) : null}
            </H7>
          )}
          {props.description && (
            <H8 color={Color.white}>{props.description}</H8>
          )}
        </Column>
      </Row>
      <Touchable center onPress={props.onRightLabelPress}>
        <H8 bold color={Color.white}>
          {props.rightLabel}
        </H8>
      </Touchable>
    </Row>
  ),
  activityToast: ({props}: ActivityProps) => (
    <Column {...styles.activityContainer}>
      <Row justifyContent="space-between">
        <Row marginLeft={10}>
          <Image source={props.icon} iconStyle={styles.activityImage} />
          <Column marginHorizontal={10}>
            <H7 {...styles.activityLabel}>{props.label}</H7>
            <H8 color={Color.white}>{props.description}</H8>
          </Column>
        </Row>
        <H8 {...styles.activityRightLabel}>{props.rightLabel}</H8>
      </Row>
    </Column>
  ),
};

export default toastConfig;
