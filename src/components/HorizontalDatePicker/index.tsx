import { Moment } from 'moment';
import React from 'react';
import CalenderStrip from 'react-native-calendar-strip';
import Color from 'themes/colors';
import { vh } from 'themes/metrics';
import {
  formatCalendarHeader,
  formatDate,
  getAfterDate,
  getBeforeDate,
  isDateSame,
  momentObject,
} from 'utils/date';
import { HorizontalDatePickerProps } from './@types';
import styles from './styles';
import { Column } from 'primitives';

const HorizontalDatePicker = ({
  date,
  format = 'YYYY-MM-DD',
  containerStyle,
  minDate = getBeforeDate(3, 'month'),
  maxDate = getAfterDate(14, 'days'),
  onDateSelect = () => {},
  onDateLabelChange = () => {},
}: HorizontalDatePickerProps) => {
  const onDateSelected = (d: Moment) => {
    onDateSelect(formatDate(format, d));
  };

  const onWeekScrollEnd = (start: Moment, end: Moment) => {
    onDateLabelChange(
      formatCalendarHeader(
        'MMM,YYYY',
        'MMM[\n]YYYY',
        isDateSame(start, end) ? end.toISOString() : undefined,
        start.toISOString(),
        end.toISOString(),
      ),
    );
  };

  const datesBlacklistFunc = (dateObj: Moment) => {
    return dateObj.isBefore(minDate);
  };

  return (
    <Column {...containerStyle}>
      <CalenderStrip
        scrollable
        style={styles.pickerStyle}
        showMonth={false}
        dayComponentHeight={vh(82)}
        onWeekChanged={onWeekScrollEnd}
        // startingDate={momentObject(getCurrentFirstWeekDate())}
        // onWeekScrollEnd={onWeekScrollEnd}
        datesBlacklist={datesBlacklistFunc}
        disabledDateNameStyle={styles.disableStyle}
        disabledDateNumberStyle={styles.disableStyle}
        minDate={momentObject(minDate)}
        maxDate={momentObject(maxDate)}
        selectedDate={momentObject(date)}
        iconContainer={styles.iconContainerStyle}
        onDateSelected={onDateSelected}
        dateNumberStyle={styles.dateNumberStyle}
        dayContainerStyle={styles.dayContainerStyle}
        dateNameStyle={styles.dateNameStyle}
        highlightDateContainerStyle={styles.highlightDateContainerStyle}
        highlightDateNameStyle={styles.highlightDateNameStyle}
        highlightDateNumberStyle={styles.highlightDateNumberStyle}
        markedDates={[
          {
            date,
            dots: [
              {
                color: Color.transparent,
                selectedColor: Color.white,
              },
            ],
          },
        ]}
      />
    </Column>
  );
};

export default HorizontalDatePicker;
