import { MealDetailsData } from 'api/meal/@types';
import { convertToDecimal, getFixedDecimal } from './number';

const convertMealMacros = (denominator: number) => (count: number) => {
  return getFixedDecimal(count * denominator, 2);
};

const getCurrentMealMacros = (
  mealData: MealDetailsData,
  selectedQuantity: string,
  selectedWeightMeasure: string,
) => {
  const {
    baseWeight,
    proteinCount,
    fatCount,
    carbsCount,
    fiberCount,
    calorieCount,
    sugarCount,
    sodiumCount,
    saturatedFatCount,
    cholesterolCount,
  } = parseMacrosFromMealData(mealData);

  const totalSelectedWeight =
    convertToDecimal(selectedQuantity) *
    convertToDecimal(selectedWeightMeasure);
  const denominator = totalSelectedWeight / baseWeight;

  const convertMacros = convertMealMacros(denominator);

  return {
    protein: convertMacros(proteinCount) || 0,
    carbs: convertMacros(carbsCount) || 0,
    fat: convertMacros(fatCount) || 0,
    fiber: convertMacros(fiberCount) || 0,
    calories: convertMacros(calorieCount) || 0,
    sugar: convertMacros(sugarCount) || 0,
    sodium: convertMacros(sodiumCount) || 0,
    saturatedFat: convertMacros(saturatedFatCount) || 0,
    cholesterol: convertMacros(cholesterolCount) || 0,
    totalSelectedWeight: getFixedDecimal(totalSelectedWeight) || 0,
  };
};

const parseMacrosFromMealData = (mealData: MealDetailsData) => {
  return {
    baseWeight: mealData?.trueWeight,
    proteinCount: mealData?.nutrients.PROCNT,
    fatCount: mealData?.nutrients.FAT,
    carbsCount: mealData?.nutrients.CHOCDF,
    fiberCount: mealData?.nutrients.FIBTG,
    calorieCount: mealData?.nutrients?.ENERC_KCAL,
    sugarCount: mealData?.nutrients?.SUGAR,
    sodiumCount: mealData?.nutrients?.NA,
    saturatedFatCount: mealData?.nutrients?.FASAT,
    cholesterolCount: mealData?.nutrients?.CHOLE,
  };
};

const mapMealMeasuresData = (
  mealData: MealDetailsData,
  preSelectedMeasure: string,
) => {
  const measures = mealData?.measures.map((ele) => ({
    id: ele.label || '',
    label: ele.label || '',
    value: ele.weight.toString(),
  }));

  const selectedMeasure: any = mealData?.measures.find(
    (ele) => ele.label === preSelectedMeasure,
  );

  return {
    measures,
    selectedMeasure: {
      label: selectedMeasure?.label || measures[0].label,
      weight: selectedMeasure?.weight || measures[0].value,
    },
  };
};

export { getCurrentMealMacros, parseMacrosFromMealData, mapMealMeasuresData };
