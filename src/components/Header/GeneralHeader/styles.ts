import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {isIOS, normalize, vw} from 'themes/metrics';

export default StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: normalize(10),
    paddingHorizontal: normalize(20),
  },
  backIcon: {
    height: normalize(12),
    width: normalize(12),
  },
  icon: {
    width: normalize(45),
    height: normalize(45),
    borderRadius: normalize(16),
  },
  shadowStyle: {
    shadowOpacity: 4,
    shadowColor: isIOS ? '#F5F5F5' : 'grey',
    backgroundColor: Color.white,
    elevation: 20,
    shadowRadius: 12,
    shadowOffset: {height: 4, width: 0},
  },
});
