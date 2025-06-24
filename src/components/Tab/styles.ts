import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: normalize(10),
    paddingHorizontal: normalize(4),
    borderWidth: 0.4,
    borderColor: Color.grey6,
    overflow: 'hidden',
  },
  labelStyle: {
    alignItems: 'center',
    borderRadius: normalize(8),
    marginVertical: normalize(4),
    marginHorizontal: normalize(4),
    paddingVertical: normalize(8),
    paddingHorizontal: normalize(10),
  },
  labelTextStyle: {
    fontWeight: '500',
    color: Color.grey,
    fontSize: normalize(10),
    lineHeight: normalize(20),
  },
});
