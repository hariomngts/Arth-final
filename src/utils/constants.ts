const length_check = /^(?=.{8,15}$)/; // 8-15 character length
const upper_case = /(.*[A-Z].*)/;
const lower_case = /(.*[a-z].*)/;
const numeric_char = /(.*\d.*)/;
const _specialChar = /[@$%&]+/;

const DUMMY_URI_IMAGE =
  'https://images.unsplash.com/photo-1606787366850-de6330128bfc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8OHx8fGVufDB8fHx8fA%3D%3D&w=1000&q=80';

const FAV_URI_IMAGE = 'https://mobileuploads.diabeticu.net/img/favourite.png';
const MEAL_LIST_IMAGE = 'https://mobileuploads.diabeticu.net/img/meal.png';
const EXERCISE_LIST_IMAGE =
  'https://mobileuploads.diabeticu.net/img/exercise_placeholder.png';
const FAV_EXERCISE_IMAGE =
  'https://mobileuploads.diabeticu.net/img/fav_exercise.png';

const POLICY_URL = 'https://diabeticu.com/privacy-policy-2/';

const checklength = (char: string) => {
  return length_check.test(char);
};
const checkUpperCase = (char: string) => {
  return upper_case.test(char);
};
const checkLowerCase = (char: string) => {
  return lower_case.test(char);
};
const checkSpecialChar = (char: string) => {
  return _specialChar.test(char);
};
const checkNumeric = (char: string) => {
  return numeric_char.test(char);
};
const formatData = (data: any): any => {
  const formattData = [];
  for (let index = 0; index < data.length; index++) {
    formattData.push({
      ...data[index],
      title: data[index].name,
      id: data[index]._id,
    });
  }
  return formattData;
};

export {
  formatData,
  checklength,
  checkNumeric,
  checkUpperCase,
  checkLowerCase,
  checkSpecialChar,
  POLICY_URL,
  DUMMY_URI_IMAGE,
  FAV_URI_IMAGE,
  MEAL_LIST_IMAGE,
  FAV_EXERCISE_IMAGE,
  EXERCISE_LIST_IMAGE,
};
