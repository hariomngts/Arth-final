import { Platform } from 'react-native';
import Color from 'themes/colors';

export type FontWeightProps =
  | 'extralight'
  | 'thin'
  | 'light'
  | 'normal'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'heavy'
  | 'black';

export type FontWeightValues =
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'
  | 'normal'
  | 'bold'
  | undefined;

const weights = {
  ...Platform.select({
    ios: {
      extralight: '100',
      thin: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      heavy: '800',
      black: '900',
    },
    android: {
      extralight: 'normal',
      thin: 'normal',
      light: 'normal',
      normal: 'normal',
      medium: 'bold',
      semibold: 'bold',
      bold: 'bold',
      heavy: 'bold',
      black: 'bold',
    },
  }),
};

/**
 * Formats a text prop based on the given font weight
 *
 * @param {string} weight
 * @returns {object}
 */
const fontWeightProp = (
  weight: FontWeightProps,
): {
  fontWeight: FontWeightValues;
  fontFamily: string;
} => {
  // on Android only normal and bold weights are supported
  // to support semibold we have to use another fontFamily
  if (weight === 'light') {
    return {
      fontFamily:
        Platform.OS === 'ios'
          ? 'CircularSpotifyText-Light'
          : 'CircularStd-Light',
      fontWeight: '300',
    };
  }
  if (weight === 'medium') {
    return {
      fontFamily: 'CircularStd-Medium',
      fontWeight: '500',
    };
  }
  if (weight === 'bold') {
    return {
      fontFamily: 'CircularStd-Bold',
      fontWeight: '700',
    };
  }
  if (weight === 'black') {
    return {
      fontFamily: 'CircularStd-Black',
      fontWeight: '800',
    };
  }

  return {
    fontWeight: weights[weight] as FontWeightValues,
    fontFamily: 'CircularSpotifyText-Light',
  };
};

/**
 * Formats the default lineHeight prop based on the given font size
 *
 * @param {number} fontSize
 * @returns {object}
 */
const defaultLineHeightProp = (fontSize: any) => {
  if (Platform.OS === 'ios') {
    return {};
  }

  if (fontSize) {
    return { lineHeight: fontSize + 5 };
  }

  return { lineHeight: 22 };
};

const defaultFont = (
  weight: FontWeightProps = 'normal',
  color = Color.black,
) => {
  return {
    // fontFamily: 'Avenir Next',
    ...fontWeightProp(weight),
    color,
  };
};

export default {
  default: defaultFont,
  weights,
  fontWeightProp,
  defaultLineHeightProp,
};
