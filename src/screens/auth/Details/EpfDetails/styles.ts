import {StyleSheet} from 'react-native';
import Color from 'themes/colors';
import {normalize, vh, vw} from 'themes/metrics';

export default StyleSheet.create({
  dateView: {
    justifyContent: 'center',
    paddingHorizontal: vw(15),
    height: normalize(35),
    borderRadius: 8,
    flex: 0.6,
    marginTop: vh(5),
    borderWidth: 1,
    borderColor: Color.primaryBlue,
  },

  dotView: {
    height: normalize(12),
    width: normalize(12),
    borderRadius: normalize(50),
    marginRight: 5,
    borderWidth: 1,
  },
});
