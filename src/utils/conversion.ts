import { convertToDecimal, convertToNum } from './number';

const MIN_KG_VALUE = 30.0;
const MAX_KG_VALUE = 299.9;
const MIN_POUND_VALUE = 66.0;
const MAX_POUND_VALUE = 659.9;

function cmToFeetAndInches(cm: string): {
  ft: string;
  inch: string;
} {
  if (!cm) return { ft: '', inch: '' };

  const cmValue = convertToNum(cm);

  // 1 inch = 2.54 cm
  const inches = cmValue / 2.54;

  // 1 foot = 12 inches
  let feet = Math.floor(inches / 12);

  // Calculate the remaining inches
  let remainingInches = Math.round(inches % 12);

  if (remainingInches === 12) {
    remainingInches = 0;
    feet += 1;
  }

  return { ft: feet.toString(), inch: remainingInches.toString() };
}

function feetAndInchesToCm(feet: string, inches: string): string {
  if (!feet || !inches) return '';

  const feetValue = convertToNum(feet);
  const inchesValue = convertToNum(inches);

  // 1 foot = 30.48 cm
  const feetInCm = feetValue * 30.48;

  // 1 inch = 2.54 cm
  const inchesInCm = inchesValue * 2.54;

  // Total centimeters
  const totalCm = feetInCm + inchesInCm;

  return Math.round(totalCm).toString();
}

function poundsToKilograms(pounds: string): string {
  if (pounds === '.') return '.';

  let value = convertToDecimal(pounds);

  let kilograms = value * 0.453592;

  kilograms = Math.min(Math.max(kilograms, MIN_KG_VALUE), MAX_KG_VALUE);

  return kilograms.toFixed(1);
}

function kilogramsToPounds(kilograms: string): string {
  if (kilograms === '.') return '.';

  let value = convertToDecimal(kilograms);

  let pounds = value * 2.20462;

  pounds = Math.min(Math.max(pounds, MIN_POUND_VALUE), MAX_POUND_VALUE);

  return pounds.toFixed(1);
}

export {
  cmToFeetAndInches,
  feetAndInchesToCm,
  poundsToKilograms,
  kilogramsToPounds,
};
