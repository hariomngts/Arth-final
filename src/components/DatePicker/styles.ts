import Color from 'themes/colors';
import { StyleSheet } from 'react-native';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  button: {
    height: normalize(50),
    width: '40%',
    elevation: 2,
    marginTop: normalize(10),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.primaryBlue,
  },
});
