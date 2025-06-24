import { StyleSheet } from 'react-native';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

export default StyleSheet.create({
  container: {
    width: '90%',
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: normalize(12),
    paddingHorizontal: normalize(20),
    backgroundColor: Color.tomatoRed,
  },
  successContainer: {
    width: '90%',
    borderRadius: 20,
    alignItems: 'center',
    padding: normalize(20),
    backgroundColor: Color.green,
    paddingVertical: normalize(12),
  },
  errorImage: {
    height: normalize(24),
    width: normalize(24),
  },
  activityImage: {
    height: normalize(40),
    width: normalize(40),
  },
  activityContainer: {
    width: '90%',
    height: normalize(70),
    justifyContent: 'center',
    borderRadius: normalize(20),
    backgroundColor: Color.green,
  },
  activityRightLabel: {
    color: Color.white,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginRight: normalize(26),
  },
  activityLabel: {
    fontWeight: 'bold',
    color: Color.white,
    marginBottom: 5,
  },
  imageContainer: {
    width: '90%',
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: Color.green,
    paddingVertical: normalize(12),
    justifyContent: 'space-between',
    paddingHorizontal: normalize(16),
  },
  imageToast: {
    width: normalize(48),
    height: normalize(48),
    borderRadius: normalize(11),
  },
});
