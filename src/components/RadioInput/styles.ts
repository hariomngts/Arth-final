// import { fontFamily } from 'assets';
import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    borderWidth: normalize(1),
    borderRadius: normalize(16),
    paddingVertical: normalize(16),
    paddingHorizontal: normalize(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,

    elevation: 3,
  },
  radioButtonStyle: {
    width: normalize(24),
    height: normalize(24),
  },
  activeContainer: {
    borderColor: Color.hotPink,
    backgroundColor: Color.white,
  },
  inActiveConatiner: {
    borderColor: Color.borderGrey2,
    backgroundColor: Color.blurGrey,
  },
  childContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  descriptionContainer: {
    width: '80%',
  },
  headertext: {
    color: Color.black,
    fontSize: normalize(16),
    lineHeight: normalize(26),
    // fontFamily: fontFamily.CircularStdMedium,
  },
  subDescription: {
    color: Color.midGrey,
    fontSize: normalize(14),
    lineHeight: normalize(19),
    // fontFamily: fontFamily.CircularStdBook,
  },
});
