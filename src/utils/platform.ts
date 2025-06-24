import { Platform } from 'react-native';

const isIOS = Platform.OS === 'ios';

const isDebug = process.env.NODE_ENV === 'development';

export { isIOS, isDebug };
