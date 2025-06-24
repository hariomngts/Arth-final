import moment, { Moment, MomentInput, unitOfTime } from 'moment';

const getBeforeDate = (
  count: number,
  type: 'days' | 'month' | 'year' | 'minute' | 'hour' | 'second',
  date = new Date(),
  format: string = 'YYYY-MM-DD',
) => {
  return moment(date).subtract(count, type).format(format);
};

const getAfterDate = (
  count: number,
  type: 'days' | 'month' | 'year' | 'minute' | 'hour' | 'second',
  date = new Date(),
  format: string = 'YYYY-MM-DD',
) => {
  return moment(date).add(count, type).format(format);
};

const getCurrentDate = (format: string = 'YYYY-MM-DD') => {
  return moment().format(format);
};

const formatDate = (
  format: string = 'YYYY-MM-DD',
  date: string | Date | Moment = new Date(),
) => {
  return moment(date).format(format);
};

const formatTime = (
  originalFormat: string = 'hh:mm a',
  format: string = 'hh:mm a',
  time = new Date(),
) => {
  return moment(time, originalFormat).format(format);
};

function createUtcTimeFromInputs(
  inputHours: number,
  inputMinutes: number,
  inputPeriod: string,
) {
  const time = moment.utc().set({
    hour: inputPeriod === 'PM' ? inputHours + 12 : inputHours,
    minute: inputMinutes,
    second: 0,
    millisecond: 0,
  });
  return time.toISOString();
}

const convertUtcToIst = (time: string) => {
  return moment.utc(time).format('hh:mm A');
};

const getdayMonthYear = (inputDate: string) => {
  return moment(inputDate).format('D MMM, YYYY');
};

function extractTimeInfo(utcTimeString: string) {
  const utcTime = moment.utc(utcTimeString);

  const hours = utcTime.format('HH');
  const hours12 = utcTime.format('h');
  const minutes = utcTime.format('mm');
  const period = utcTime.format('A');

  // Return the extracted information as an object
  return {
    hours,
    minutes,
    period,
    hours12,
  };
}

const momentObject = (date: Date | string = new Date()): Moment => {
  return moment(date);
};

const getCurrentFirstWeekDate = (
  date: string | Date = new Date(),
  format: string = 'YYYY-MM-DD',
): string => {
  const currentDate = new Date(date);

  return moment(date).subtract(currentDate.getDay(), 'days').format(format);
};

const getCurrentEndWeekDate = (
  date: string | Date = new Date(),
  format: string = 'YYYY-MM-DD',
): string => {
  const currentDate = new Date(date);

  return moment(date)
    .add(6 - currentDate.getDay(), 'days')
    .format(format);
};

const formatCalendarHeader = (
  calendarHeaderFormat = 'MMM,YYYY',
  splitFormat = calendarHeaderFormat,
  date: string | Date = new Date(),
  startDate: string | Date = '',
  endDate: string | Date = '',
) => {
  const startWeekDate = momentObject(
    startDate || getCurrentFirstWeekDate(date),
  );
  const endWeekDate = momentObject(endDate || getCurrentEndWeekDate(date));

  let monthFormatting = '';
  // Parsing the month part of the user defined formating
  if ((calendarHeaderFormat.match(/Mo/g) || []).length > 0) {
    monthFormatting = 'Mo';
  } else if ((calendarHeaderFormat.match(/M/g) || []).length > 0) {
    for (let i = (calendarHeaderFormat.match(/M/g) || []).length; i > 0; i--) {
      monthFormatting += 'M';
    }
  }

  if (startWeekDate.month() === endWeekDate.month()) {
    return startWeekDate.format(calendarHeaderFormat);
  }
  if (startWeekDate.year() !== endWeekDate.year()) {
    return `${startWeekDate.format(monthFormatting)}-${endWeekDate.format(
      calendarHeaderFormat,
    )}`;
  }

  return `${
    monthFormatting.length > 1 ? startWeekDate.format(monthFormatting) : ''
  }${monthFormatting.length > 1 ? '-' : ''}${endWeekDate.format(splitFormat)}`;
};
function getRelativeMoment(offset: number, format: string = 'YYYY-MM-DD') {
  const res = moment().add(offset, 'days');
  return formatDate(format, res.toISOString());
}

function isDateInRange(
  date: string | Date,
  a: MomentInput,
  b: MomentInput,
  granularity: any = undefined,
  inclusively: '()' | '[)' | '(]' | '[]' = '(]',
) {
  return moment(date).isBetween(a, b, granularity, inclusively);
}

const formatDateToUtc = (time: string, format: string) => {
  return moment.utc(time).format(format);
};

const utcDateTime = () => {
  const localDate = formatDate('YYYY-MM-DD');
  const localTime = formatDate('hh:mm A');
  const combinedDateTime = `${localDate} ${localTime}`;
  return moment
    .utc(combinedDateTime, 'YYYY-MM-DD hh:mm A')
    .format('YYYY-MM-DDTHH:mm:ss.SSS[Z]');
};

function isDateSame(date: MomentInput, compareDate: MomentInput) {
  return moment(date).isSame(compareDate);
}
const convertUtcToLocal = (time: string | Date, format: string) => {
  return moment.utc(time).local().format(format);
};

const getNextSevenDays = () => {
  let days = [];
  let daysRequired = 7;

  for (let i = 1; i <= daysRequired; i++) {
    days.push(getAfterDate(i, 'days'));
  }
  return days;
};

const getPreviousSevenDays = () => {
  let days = [];
  let daysRequired = 7;

  for (let i = 1; i <= daysRequired; i++) {
    days.push(getBeforeDate(i, 'days'));
  }
  return days.reverse();
};

const getDateDiffer = (
  date1: MomentInput | Date = new Date(),
  date2: MomentInput | Date = new Date(),
  unit: unitOfTime.Diff = 'days',
) => {
  return moment(date1).diff(date2, unit);
};

export {
  utcDateTime,
  convertUtcToIst,
  getBeforeDate,
  getAfterDate,
  getCurrentDate,
  formatDate,
  formatTime,
  extractTimeInfo,
  getRelativeMoment,
  getdayMonthYear,
  createUtcTimeFromInputs,
  momentObject,
  getCurrentFirstWeekDate,
  formatCalendarHeader,
  isDateInRange,
  formatDateToUtc,
  isDateSame,
  convertUtcToLocal,
  getNextSevenDays,
  getPreviousSevenDays,
  getDateDiffer,
};
