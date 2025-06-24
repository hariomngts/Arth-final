import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize} from 'themes/metrics';

export const styles = StyleSheet.create({
  mainView: {
    alignItems: 'center',
    zIndex: 1,
  },
  animatedView: {
    overflow: 'hidden',
    backgroundColor: Color.white,
    width: '100%',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    marginTop: -4,
  },
  selectBoxView: {
    flexDirection: 'row',
  },
  itemStyle: {
    paddingVertical: normalize(10),
    height: normalize(36),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemSeparatorStyle: {
    height: 1,
    width: '100%',
    backgroundColor: 'gray',
  },
  arrowView: {height: normalize(18), width: normalize(18)},
  arrowImage: {height: '100%', width: '100%', resizeMode: 'contain'},
  buttonStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(16),
  },
  line: {
    borderColor: Color.red,
    borderWidth: 5,
    marginHorizontal: normalize(16),
  },
  textStyle: {marginRight: normalize(0), lineHeight: 13},
});
