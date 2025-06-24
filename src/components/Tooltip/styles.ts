import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  contentStyle: {
    flex: 1,
    borderRadius: normalize(20),
    paddingHorizontal: normalize(20),
    backgroundColor: Color.darkGrey,
  },
});
