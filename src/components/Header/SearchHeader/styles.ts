import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { isIOS, normalize } from 'themes/metrics';

export default StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Color.white,
    shadowOffset: { height: 2, width: 1 },
    paddingVertical: normalize(10),
    paddingHorizontal: normalize(12),
    shadowColor: isIOS ? Color.grey6 : 'grey',
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
  },
  backIcon: {
    height: normalize(12),
    width: normalize(12),
  },
  icon: {
    height: normalize(18),
    width: normalize(18),
  },
  textInput: {
    width: '80%',
    color: Color.black,
    marginHorizontal: 10,
  },
});
