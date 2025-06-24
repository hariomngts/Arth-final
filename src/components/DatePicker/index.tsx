import styles from './styles';
import Color from 'themes/colors';
import React, { useState } from 'react';
import { dateTimeProps, day } from './@types';
import { useTranslation } from 'react-i18next';
import CustomCalender from 'components/Calender';
import { ModalController } from 'service/modal-controller';
import { Column, H4, H6, Row, Separater, Spacer, Touchable } from 'primitives';

const DatePicker = (props: dateTimeProps) => {
  const { t } = useTranslation();
  const [date, setDate] = useState({});
  const {
    onPressSaveData = () => {},
    maxDate,
    minDate,
    currentDate,
    todayTextColor,
    initialFullDate,
  } = props;

  const onPressCancel = () => {
    ModalController.close(ModalController.BOTTOM_BASE_SHEET);
  };

  const onPressSave = () => {
    if (Object.keys(date).length > 0) {
      onPressSaveData(date);
      ModalController.close(ModalController.BOTTOM_BASE_SHEET);
    }
  };

  // const subtractYears = (currentDate: any, years: any) => {
  //   currentDate.setFullYear(currentDate.getFullYear() - years);
  //   return currentDate;
  // };

  return (
    <Column>
      <Column>
        <H4 bold>{t('Select Date')}</H4>
        <Spacer />
        <Separater />
        <Spacer />
        <CustomCalender
          minDate={minDate}
          maxDate={maxDate}
          currentDate={currentDate}
          initialFullDate={initialFullDate}
          onPressSaveData={(savedData: any) => {
            setDate(savedData);
          }}
          onPressDay={(res: day) => {
            setDate(res);
          }}
          todayTextColor={todayTextColor}
        />
      </Column>
      <Column>
        <Row justifyContent='space-between' paddingBottom={10}>
          <Touchable {...styles.button} onPress={onPressCancel}>
            <H6 color={Color.white} bold>
              {t('cancel')}
            </H6>
          </Touchable>
          <Touchable {...styles.button} onPress={onPressSave}>
            <H6 color={Color.white} bold>
              {t('saveData')}
            </H6>
          </Touchable>
        </Row>
      </Column>
    </Column>
  );
};

export default DatePicker;
