import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

export default StyleSheet.create({
  rootContainer: {
    width: 'auto',
    borderWidth: 1,
    flexDirection: 'row',
    height: normalize(70),
    borderRadius: normalize(9),
    paddingStart: normalize(18),
    backgroundColor: Color.grey2,
    borderColor: Color.powderGrey,
    // paddingVertical: normalize(8),
  },
  input: {
    color: Color.textBlue,
    fontSize: normalize(16),
    // fontFamily: '',
  },
  iconContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    borderRadius: normalize(20),
    marginHorizontal: normalize(15),
    paddingHorizontal: normalize(5),
    paddingVertical: normalize(8),
  },
  rightLabel: {
    color: Color.midGrey,
    fontSize: normalize(14),
    lineHeight: normalize(26),
  },
  imageStyle: {
    width: normalize(20),
    height: normalize(20),
  },
  error: {
    color: Color.red,
    marginTop: normalize(4),
    fontSize: normalize(12),
    marginLeft: normalize(12),
  },
});
