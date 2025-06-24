import Color from 'themes/colors';
import { StyleSheet } from 'react-native';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  subContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  childrenContainer: {
    marginHorizontal: normalize(16),
    backgroundColor: Color.blurGrey,
    borderBottomLeftRadius: normalize(20),
    borderBottomRightRadius: normalize(20),
  },
  svgStyle: {
    top: 5,
    left: 4,
    width: 12,
    height: 12,
  },
  textStyle: {
    color: Color.black,
    lineHeight: normalize(28),
    fontSize: normalize(16),
    paddingHorizontal: 20,
    flex: 1,
  },
  answerStyle: {
    color: Color.black,
    lineHeight: normalize(28),
    fontSize: normalize(16),
    paddingHorizontal: 20,
    marginLeft: 10,
  },
});
