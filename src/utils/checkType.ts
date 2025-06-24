/* eslint-disable no-restricted-globals */

const isNumberLike = (n: any) =>
  typeof n === 'number' || !Number.isNaN(Number(n));

const checkNumber = (n: any) => {
  return typeof n === 'number';
};

const isNumeric = (str: string) => {
  if (typeof str !== 'string') return false; // we only process strings!
  return (
    // @ts-ignore
    !isNaN(str) && // use type coercion to parse the entirety of the string (`parseFloat` alone does not do this)...
    !isNaN(parseFloat(str))
  ); // ...and ensure strings of whitespace fail
};

export { isNumberLike, checkNumber, isNumeric };
