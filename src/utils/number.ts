function upperBound(n: number, bound: number) {
  return n > bound ? bound : n;
}

function convertToNum(s: string) {
  return parseInt(s, 10);
}

function convertToDecimal(s: string) {
  return parseFloat(s);
}

function getFixedDecimal(num: number = 0, d: number = 2) {
  return convertToDecimal(num.toFixed(d));
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function numberWithCommas(x: number) {
  return x?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function getDecimalNum(num: number | null = null, decimalPlace: number = 1) {
  if (num === 0) return 0;
  if (!num) return null;
  return Math.floor(num * 10 * decimalPlace) / (10 * decimalPlace);
}

export {
  upperBound,
  convertToNum,
  convertToDecimal,
  getFixedDecimal,
  clamp,
  numberWithCommas,
  getDecimalNum,
};
