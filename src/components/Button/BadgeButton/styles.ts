import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  container: {
    width: normalize(48),
    height: normalize(48),
    backgroundColor: Color.lightGrey,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: normalize(16),
  },
  iconStyle: {
    width: normalize(20),
    height: normalize(20),
  },
});
