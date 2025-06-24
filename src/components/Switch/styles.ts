import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  switchContainer: {
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: Color.pink,
    borderRadius: normalize(16),
    paddingHorizontal: normalize(8),
  },
  labelStyle: {
    width: '50%',
    alignItems: 'center',
    borderRadius: normalize(16),
    marginVertical: normalize(8),
    paddingVertical: normalize(15),
  },
  labelTextStyle: {
    fontWeight: '600',
    color: Color.grey,
    fontSize: normalize(16),
    lineHeight: normalize(20),
  },
});
