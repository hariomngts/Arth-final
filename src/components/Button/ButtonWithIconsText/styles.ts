import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  containerStyle: {
    borderWidth: 1,
    padding: normalize(20),
    borderRadius: normalize(16),
    borderColor: Color.borderGrey3,
    backgroundColor: Color.blurGrey,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
  imageStyle: {
    height: normalize(47),
    width: normalize(51),
  },
  sampleView: {
    backgroundColor: '#E6EAEB',
    paddingHorizontal: normalize(10),
    position: 'absolute',
    right: normalize(20),
    top: normalize(16),
    borderRadius: 8,
    paddingVertical: 8,
  },
});
