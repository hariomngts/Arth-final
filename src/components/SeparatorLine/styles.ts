import { StyleSheet } from 'react-native';
import Color from 'themes/colors';

export const DEFAULT_SIZE = 1;
export const HAIRLINE_SIZE = 1;

export default StyleSheet.create({
  base: {
    backgroundColor: Color.separatorLineGrey,
    // flex: 1,
  },
  horizontal: {
    height: DEFAULT_SIZE,
  },
  vertical: {
    width: DEFAULT_SIZE,
  },
  hairlineHorizontal: {
    height: HAIRLINE_SIZE,
  },
  hairlineVertical: {
    height: HAIRLINE_SIZE,
  },
});
