import Color from 'themes/colors';
import { StyleSheet } from 'react-native';
import { normalize, vh } from 'themes/metrics';
import Fonts from 'primitives/Typography/Fonts';

export default StyleSheet.create({
  pickerStyle: {
    height: vh(82),
  },
  iconContainerStyle: {
    display: 'none',
  },
  dayContainerStyle: {
    justifyContent: 'space-around',
    paddingVertical: vh(8),
    borderColor: Color.bgBlue,
    borderWidth: 1,
    borderRadius: normalize(8),
  },
  dateNameStyle: {
    textTransform: 'capitalize',
    color: Color.grey8,
    fontSize: normalize(12),
    ...Fonts.fontWeightProp('normal'),
  },
  dateNumberStyle: {
    color: Color.black,
  },
  highlightDateContainerStyle: {
    backgroundColor: Color.primaryBlue,
    borderRadius: normalize(8),
    borderWidth: 0,
  },
  highlightDateNameStyle: {
    color: Color.white,
    fontSize: normalize(12),
    textTransform: 'capitalize',
    ...Fonts.fontWeightProp('normal'),
  },
  highlightDateNumberStyle: {
    color: Color.white,
    fontSize: normalize(18),
    ...Fonts.fontWeightProp('bold'),
  },
  disableStyle: { color: Color.textGray },
});
