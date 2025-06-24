import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';
// import { fontFamily } from 'assets';

export default StyleSheet.create({
  container: {
    width: '100%',
    height: 100,
  },
  codeInputStyle: {
    borderRadius: 16,
    color: Color.black,
    width: normalize(77),
    fontSize: normalize(18),
    height: normalize(60),
    borderColor: Color.powderGrey,
    // fontFamily: fontFamily.CircularStdMedium,
  },
  highlightInput: {
    borderColor: Color.otpBorder,
  },
});
