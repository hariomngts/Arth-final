import {StyleSheet} from 'react-native';
import {normalize} from 'themes/metrics';

export default StyleSheet.create({
  containerStyle: {
    width: normalize(20),
    alignItems: 'center',
    height: normalize(20),
    justifyContent: 'center',
  },

  hitslop: {
    top: 15,
    bottom: 15,
    left: 10,
    right: 15,
  },
});
