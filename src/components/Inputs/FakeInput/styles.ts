import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { isIOS, normalize, vh } from 'themes/metrics';

export default StyleSheet.create({
  input: {
    flex: 1,
    color: Color.textBlue,
    fontSize: normalize(16),
    // fontFamily: '',
  },
  labelContainer: {
    position: 'absolute',
    backgroundColor: Color.white,
    paddingHorizontal: normalize(6),
    // top: Platform.OS === 'ios' ? normalize(-13) : normalize(-18),
  },
  label: {
    fontSize: normalize(16),
    top: isIOS ? vh(0) : vh(-5),
  },
  value: {
    color: Color.textBlue,
    paddingTop: isIOS ? normalize(15) : normalize(10),
    paddingStart: normalize(20),
  },
});
