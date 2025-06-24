import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  containerStyle: {
    padding: normalize(12),
    marginBottom: normalize(12),
    borderRadius: normalize(20),
    backgroundColor: Color.blurGrey,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
  },
  cardImage: {
    overflow: 'hidden',
    width: normalize(84),
    height: normalize(80),
    borderRadius: normalize(14),
    backgroundColor: Color.shadowGrey,
  },
  image: { height: '100%', width: '100%' },
  contentContainer: {
    width: normalize(210),
    marginTop: normalize(10),
    marginLeft: normalize(20),
  },
  calorieContainer: {
    padding: 5,
    width: normalize(90),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: normalize(17),
    borderRadius: normalize(8),
    backgroundColor: Color.backgroundGreen,
  },
  burnImage: {
    height: normalize(16),
    width: normalize(16),
    marginRight: 4,
  },
  rightIcon: {
    height: normalize(38),
    width: normalize(38),
    alignSelf: 'flex-end',
    marginLeft: normalize(10),
  },
});
