import moment from 'moment';
import { SCHEDULE_TYPE } from './enum';

function insulinTypeFormatedData(
  data: Array<{ _id: string; name: string }> = [],
) {
  let format = data.map((item) => {
    return {
      id: item._id,
      title: item.name,
      value: item.name,
    };
  });
  return format;
}

function insuliBrandFormatedData(
  _id: string,
  data: Array<{ _id: string; name: string; brand: any }> = [],
) {
  const index = data.findIndex((item: any) => item._id === _id);

  if (index !== -1) {
    const brandList: any = data[index].brand || [];

    let format = brandList.map((item: any) => {
      return {
        id: item._id,
        label: item.name,
        value: item.name,
      };
    });

    return format;
  }

  return [];
}

function onboardingQuestionFormat(data = []) {
  return data.map((item: any) => ({
    ...item,
    tags: item.tags.map((tag: any) => ({ ...tag, title: tag.name })),
  }));
}

export const WEEKDAY = [
  { id: 1, name: 'Sunday' },
  { id: 2, name: 'Monday' },
  { id: 3, name: 'Tuesday' },
  { id: 4, name: 'Wednesday' },
  { id: 5, name: 'Thursday' },
  { id: 6, name: 'Friday' },
  { id: 7, name: 'Saturday' },
];

function addMedicationFormat(data = []) {
  return data.map((item: any) => {
    let myObj;
    if (item)
      Object.keys(item).map(() => {
        myObj = {
          InsulinType: item.InsulinType || '',
          days: item.days || [],
          dose:
            item.dose &&
            item.dose.map((ite: any) => {
              return { dose: ite.dose, time: ite.time };
            }),
          endDate: item.endDate || '',
          id: item._id || '',
          isEdit: item.isEdit || false,
          name: item.name || '',
          isTypeInsulin: item.type === SCHEDULE_TYPE.INSULIN,
          startDate: item.startDate || '',
          selectDay:
            item.days &&
            item.days?.map((day: number) => {
              return WEEKDAY[day];
            }),
          dayCategory:
            item.days.length > 6
              ? 'Daily'
              : item.days.map((day: any, index: number, arr: any) => {
                  return `${WEEKDAY[day - 1]?.name?.slice(0, 3)}${
                    // eslint-disable-next-line no-unsafe-optional-chaining
                    index !== arr?.length - 1 ? ', ' : ''
                  }`;
                }),
          doseCount: item.dose.length || 0,
          isEndDateAvailable: Boolean(item?.endDate),
          selectedInsulin: {
            id: item?.insulin?.typeId,
            title: item?.insulin?.type,
          },
        };
        return {};
      });
    return myObj;
  });
}
function dateSlashFormat(date: string) {
  return moment(date, 'YYYY/MM/DD').format('MM/DD/YYYY');
}

function dateHyphenFormat(date: string) {
  return moment(date, 'YYYY/MM/DD').format('YYYY-MM-DD');
}
function timeDateFormat(date: string) {
  return moment(date, 'YYYY/MM/DD').format('hh A, DD MMM');
}

export {
  dateSlashFormat,
  dateHyphenFormat,
  timeDateFormat,
  addMedicationFormat,
  insulinTypeFormatedData,
  insuliBrandFormatedData,
  onboardingQuestionFormat,
};
