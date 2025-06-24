import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  containerStyle: {
    // padding: normalize(12),
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(12),
    borderRadius: normalize(20),
    marginTop: normalize(12),
    borderWidth: 1,
  },
  activeConatiner: {
    borderColor: '#DBDBED',
    backgroundColor: Color.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2,

    elevation: 2,
  },
  inactiveContainer: {
    borderWidth: 1,
    borderColor: Color.white,
    backgroundColor: `${Color.white}`,
    shadowColor: `${Color.white}50`,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 2,
  },
  activeText: { color: Color.primaryBlue, bold: true },
  inActiveText: {
    color: Color.textBlue,
    fontSize: normalize(15),
    medium: true,
  },

  activeDescText: { color: '#757D92', medium: true },
  inActiveDescText: { color: '#757D92', light: true },
});
