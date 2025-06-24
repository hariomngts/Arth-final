import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

const styles = StyleSheet.create({
  rootContainer: {
    borderWidth: 1,
    flexDirection: 'row',
    height: normalize(60),
    borderRadius: normalize(16),
    paddingStart: normalize(18),
    backgroundColor: Color.white,
    borderColor: Color.powderGrey,
  },
  leftIconContainer: {
    // marginStart: normalize(10),
  },
  rightIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: '96%',
    color: Color.textBlue,
    fontSize: normalize(16),
  },
  iconStyle: {
    width: normalize(22),
    height: normalize(22),
  },
  leftLabel: {
    color: Color.red,
    marginStart: normalize(5),
  },
  rightLabel: {
    color: Color.midGrey,
    marginStart: normalize(5),
  },
  error: {
    color: Color.red,
    marginTop: normalize(4),
    marginLeft: normalize(12),
    fontSize: normalize(12),
    // fontFamily: '',
  },
});

export default styles;
