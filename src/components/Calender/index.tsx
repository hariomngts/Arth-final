import Color from 'themes/colors';
import { CalenderProps } from './@types';
import { Calendar } from 'react-native-calendars';
import React, { useEffect, useMemo, useState } from 'react';

const CustomCalender = (props: CalenderProps) => {
  const initialSelectedDate = {
    day: new Date().getDay(),
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
    dateString: new Date().toISOString().split('T')[0],
  };

  const {
    maxDate,
    minDate,
    currentDate,
    initialDate,
    initialFullDate,
    onPressDay = () => {},
    onPressSaveData = () => {},
    todayTextColor = Color.black,
  } = props;

  const [selected, setSelected] = useState<any>(
    initialFullDate?.dateString || initialSelectedDate.dateString,
  );

  useEffect(() => {
    if (initialFullDate && initialFullDate.dateString) {
      onPressSaveData(initialFullDate);
    } else {
      onPressSaveData(initialSelectedDate);
    }
  }, []);

  const markedDates = useMemo(
    () => ({
      [selected]: {
        customStyles: {
          container: {
            backgroundColor: Color.hotPink,
            borderRadius: 10,
          },
          text: {
            color: Color.white,
          },
        },
        selected: true,
      },
    }),
    [selected],
  );

  const onDayPress = (DATE: any) => {
    setSelected(DATE.dateString);
    onPressDay(DATE);
  };

  return (
    <Calendar
      {...props}
      minDate={minDate}
      maxDate={maxDate}
      current={currentDate}
      markingType='custom'
      initialDate={initialDate}
      markedDates={markedDates}
      disableAllTouchEventsForInactiveDays
      theme={{
        arrowColor: Color.black,
        todayTextColor,
        arrowStyle: {
          backgroundColor: Color.white,
          borderRadius: 5,
          borderColor: Color.borderGrey,
          borderWidth: 1,
        },
      }}
      onDayPress={(Date) => {
        onDayPress(Date);
      }}
    />
  );
};

export default CustomCalender;
