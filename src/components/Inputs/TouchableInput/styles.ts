import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  rootContainer: {
    width: 'auto',
    borderWidth: 1,
    flexDirection: 'row',
    height: normalize(60),
    borderRadius: normalize(16),
    backgroundColor: Color.white,
    borderColor: Color.powderGrey,
    paddingVertical: normalize(8),
  },
  iconContainer: {
    width: 'auto',
    flexDirection: 'row',
    alignSelf: 'flex-end',
    borderRadius: normalize(20),
    paddingVertical: normalize(8),
    marginHorizontal: normalize(15),
    paddingHorizontal: normalize(5),
  },
  rightLabel: {
    color: Color.midGrey,
    fontSize: normalize(14),
    lineHeight: normalize(26),
  },
  imageStyle: {
    height: normalize(20),
    width: normalize(20),
  },
  error: {
    marginTop: 4,
    marginLeft: 12,
    fontSize: 12,
    color: Color.red,
    // fontFamily: '',
  },
});
