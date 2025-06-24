import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {SCREEN_WIDTH, normalize} from 'themes/metrics';

export const styles = StyleSheet.create({
  bottomModalView: {
    marginTop: 'auto',
    width: SCREEN_WIDTH,
    padding: normalize(30),
    height: '54.1%',
    backgroundColor: Color.white,
    borderTopLeftRadius: normalize(40),
    borderTopRightRadius: normalize(40),
  },
  renderItemTextStyle: {
    marginLeft: normalize(12),
    fontSize: normalize(15),
    // fontFamily: fonts.MEDIUM,
    color: 'black',
    lineHeight: normalize(19),
  },
  wrapperStyle: {margin: 0, flex: 1, zIndex: 1},
  innerBottomWrapper: {justifyContent: 'space-between'},
  avoidingView: {
    backgroundColor: 'pink',
    zIndex: -1,
    height: '54.1%',
    justifyContent: 'flex-end',
    alignItems: 'baseline',
  },
  pressableStyle: {
    width: '100%',
    flexDirection: 'row',
    height: normalize(48),
    borderWidth: 1,
    borderColor: Color.lightBlue,
    marginBottom: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  chipViewButtonStyle: {
    borderColor: '#DBE4ED',
    borderWidth: 1,
    borderRadius: 5,
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  iconContainer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Color.bgBlue,
    marginLeft: 10,
  },
  crossImage: {tintColor: 'white', width: 8, height: 8},
  textStyle: {marginLeft: 12},
});
