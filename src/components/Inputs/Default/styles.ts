import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {isIOS, normalize, vh, vw} from 'themes/metrics';

export default StyleSheet.create({
  input: {
    flex: 1,
    color: Color.grey,
    height: '100%',
    marginTop: vh(8),
    fontSize: normalize(16),
    // paddingVertical: normalize(15),
    // fontFamily: '',
  },
  labelContainer: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: normalize(16),
    textAlign: 'center',
    fontWeight: '700',
    // top: '-10%',
    color: Color.textBlue,
    // top: isIOS ? vh(6) : vh(2),
    paddingHorizontal: vw(6),
    zIndex: 1,
  },
});
