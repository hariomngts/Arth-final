import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

export default StyleSheet.create({
  rootContainer: {
    borderWidth: 1,
    flexDirection: 'row',
    height: normalize(60),
    borderRadius: normalize(16),
    paddingStart: normalize(18),
    backgroundColor: Color.white,
    borderColor: Color.powderGrey,
    paddingVertical: normalize(8),
  },
  touchableContainer: {paddingStart: 0},
  switchContainer: {
    paddingVertical: normalize(5),
    borderRadius: normalize(20),
    flexDirection: 'row',
    alignSelf: 'flex-end',
    paddingHorizontal: normalize(5),
    marginHorizontal: normalize(5),
    backgroundColor: Color.pink,
  },
  labelStyle: {
    padding: normalize(5),
    borderRadius: normalize(20),
    paddingHorizontal: normalize(12),
  },
  labelTextStyle: {
    color: Color.grey,
    fontSize: normalize(12),
    lineHeight: normalize(16),
    // fontFamily: fontFamily.CircularStdBold,
  },
});
