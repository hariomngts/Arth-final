import moment from 'moment';

function showEvent(start: string, end: string, now = moment()) {
  const start_time = moment(start);
  const end_time = moment(end);
  const daysToStart = Math.floor(
    moment.duration(start_time.diff(now)).asDays(),
  );
  start_time.subtract(daysToStart, 'days');

  const daysToEnd = Math.floor(moment.duration(end_time.diff(now)).asDays());
  end_time.subtract(daysToEnd, 'days');
  return daysToStart < 0 && daysToEnd >= 0;
}

export default showEvent;
