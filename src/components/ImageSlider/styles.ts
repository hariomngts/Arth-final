import Color from 'themes/colors';
import { StyleSheet } from 'react-native';
import { normalize } from 'themes/metrics';

export const styles = StyleSheet.create({
  dotStyle: {
    borderRadius: 5,
    width: normalize(8),
    height: normalize(8),
    backgroundColor: Color.hotPink,
    marginHorizontal: normalize(-10),
  },
  inactiveDot: {
    width: normalize(12),
    height: normalize(12),
    borderRadius: normalize(6),
    backgroundColor: Color.bluishGrey,
  },
  column: {
    width: normalize(35),
    height: normalize(21),
    backgroundColor: Color.black,
  },
  customDotContainer: {
    width: normalize(71),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  customDotStyle: {
    borderRadius: 5,
    width: normalize(6),
    height: normalize(6),
    backgroundColor: Color.bluishGrey,
  },
  valueContainer: {
    width: normalize(35),
    height: normalize(21),
    borderRadius: normalize(56),
    backgroundColor: Color.black,
  },
  valueStyle: {
    color: Color.white,
  },
  textStyle: {
    textAlign: 'center',
    color: Color.midGrey,
    marginTop: normalize(4),
    lineHeight: normalize(27),
    paddingHorizontal: normalize(15),
  },
});
